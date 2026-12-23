// Node 24. Synthetic inputs only. All database calls stay in process.
import assert from "node:assert/strict";
import { createHmac, randomUUID } from "node:crypto";
let receive;
const secret = randomUUID();
const env = {RAZORPAY_WEBHOOK_SECRET:secret,RAZORPAY_ACCOUNT_ID:"demo",SUPABASE_URL:"https://demo.invalid",SUPABASE_SERVICE_ROLE_KEY:"stub"};
globalThis.Deno = {env:{get:k=>env[k]},serve:fn=>{receive=fn;}};
const rows = new Map();
let fail = false;
globalThis.fetch = async (url,init)=>{
  assert.ok(url.endsWith("on_conflict=event_key"));
  assert.match(init.headers.Prefer,/ignore-duplicates/);
  const row = JSON.parse(init.body);
  assert.doesNotMatch(init.body,/email|contact|notes|stub/);
  if (fail) return {ok:false};
  rows.set(row.event_key,row);
  return {ok:true};
};
await import("../supabase/functions/razorpay-events/index.ts");
const captured = {event:"payment.captured",account_id:"demo",created_at:1755555555,payload:{payment:{entity:{
  status:"captured",id:"pay_Test",currency:"USD",amount:59900,email:"stub",notes:"stub",contact:"stub"}}}};
async function submit(event,code,modify=false){
  const body = JSON.stringify(event);
  const sig = createHmac("sha256",secret).update(body).digest("hex");
  const response = await receive(new Request("https://demo.invalid", {method:"POST",body:body+(modify?" ":""),headers:{"X-Razorpay-Signature":sig}}));
  assert.equal(response.status,code);
}
await submit(captured,401,true);
await submit({...captured,account_id:"other"},403);
await submit({...captured,payload:{}},400);
await submit({...captured,event:"payment.authorized"},204);
assert.equal(rows.size,0);
await submit(captured,204);
await submit(captured,204);
assert.equal(rows.size,1);
await submit({...captured,event:"payment.failed",payload:{payment:{entity:{...captured.payload.payment.entity,status:"failed",id:"pay_Failed"}}}},204);
for (const id of ["rfnd_A","rfnd_B"]) {
  await submit({...captured,event:"refund.processed",payload:{refund:{entity:{id,payment_id:"pay_Test",status:"processed",currency:"USD",amount:200}}}},204);
}
assert.equal(rows.size,4);
fail=true;
await submit(captured,503);
console.log("Payment event handler passed signature, account, filtering, replay key, failure, partial refund and database error tests.");
