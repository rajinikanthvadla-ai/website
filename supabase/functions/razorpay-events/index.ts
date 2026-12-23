// Deploy only this function with --no-verify-jwt. Verify Razorpay over the unchanged bytes.
const encoder = new TextEncoder();
const reply = (status: number) => new Response(null, {status});
Deno.serve(async (request: Request) => {
  if (request.method !== "POST") return reply(405);
  const secret = Deno.env.get("RAZORPAY_WEBHOOK_SECRET");
  const account = Deno.env.get("RAZORPAY_ACCOUNT_ID");
  const url = Deno.env.get("SUPABASE_URL");
  const role = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!secret || !account || !url || !role) return reply(503);
  const sig = request.headers.get("X-Razorpay-Signature") ?? "";
  if (!/^[a-f0-9]{64}$/i.test(sig)) return reply(401);
  const signature = Uint8Array.from(sig.match(/../g)!, pair => parseInt(pair,16));
  const max = 256 * 1024;
  if (Number(request.headers.get("content-length")) > max) return reply(413);
  const reader = request.body?.getReader();
  if (!reader) return reply(400);
  const buffer = new Uint8Array(max);
  let size = 0;
  for (;;) {
    const {done,value} = await reader.read();
    if (done) break;
    if (size + value.length > max) { await reader.cancel(); return reply(413); }
    buffer.set(value,size);
    size += value.length;
  }
  const body = buffer.subarray(0,size);
  const key = await crypto.subtle.importKey("raw",encoder.encode(secret),{name:"HMAC",hash:"SHA-256"},false,["verify"]);
  if (!await crypto.subtle.verify("HMAC",key,signature,body)) return reply(401);
  let event;
  try { event = JSON.parse(new TextDecoder().decode(body)); } catch { return reply(400); }
  if (event?.account_id !== account) return reply(403);
  const kind = event.event;
  if (!["payment.captured","payment.failed","refund.processed"].includes(kind)) return reply(204);
  const refund = kind === "refund.processed";
  const entity = event.payload?.[refund ? "refund" : "payment"]?.entity;
  const payment = refund ? entity?.payment_id : entity?.id;
  if (!entity || typeof payment !== "string" || !/^pay_[a-zA-Z0-9]{1,64}$/.test(payment)
    || (refund && (typeof entity.id !== "string" || !/^rfnd_[a-zA-Z0-9]{1,64}$/.test(entity.id)))
    || entity.status !== kind.split(".")[1] || typeof entity.currency !== "string" || !/^[A-Z]{3}$/.test(entity.currency)
    || !Number.isSafeInteger(entity.amount) || entity.amount < 1 || !Number.isSafeInteger(event.created_at)
    || event.created_at <= 0 || event.created_at > Date.now()/1000 + 300) return reply(400);

  // Provider event IDs arrive as unsigned headers. Deduplicate on signed entity + state.
  // Refunds use their own entity IDs, preserving distinct partial refunds.
  const row = {
    event_key: kind + ":" + entity.id, kind, payment_id: payment,
    currency: entity.currency, amount_minor: entity.amount,
    happened_at: new Date(event.created_at * 1000).toISOString()
  };
  try {
    const result = await fetch(url + "/rest/v1/academy_payment_events?on_conflict=event_key",{
      method:"POST", signal: AbortSignal.timeout(6000),
      headers:{apikey:role, Authorization:"Bearer " + role, "Content-Type":"application/json",
        Prefer:"resolution=ignore-duplicates,return=minimal"},
      body:JSON.stringify(row)
    });
    return reply(result.ok ? 204 : 503);
  } catch { return reply(503); }
});
