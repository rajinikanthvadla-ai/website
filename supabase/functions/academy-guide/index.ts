// Supabase Edge Function. Keep gateway JWT verification enabled.
// No student text, transcripts or contact fields are accepted.
const roles = ["platform","software","data","lead","beginner","unspecified"];
const bands = ["early","experienced","senior","unspecified"];
const focus: Record<string,number> = {ml:3,gpu:6,rag:5,agents:7,ops:10,architecture:11};
const reviews: Record<string,number[]> = {ml:[0,4],gpu:[1,5],rag:[2,3],agents:[3,2],ops:[4,3],architecture:[5,1]};
const labNames = ["", "Kubernetes and Backstage", "Bedrock and Foundry cloud endpoints", "MLflow classifier deployment", "LLM prompts", "RAG and citations", "GPU scheduling and latency", "Strands agents and MCP", "Release evaluations", "Access control", "AIOps incident response", "Architecture handover"];
const host = "https://api.claudeultra.fun";
const origins = new Set(["https://rajinikanthvadla.com","https://www.rajinikanthvadla.com"]);
type Plan = {modules:number[]; question:number};
const cache = new Map<string,Plan>();

async function reserve() {
  const url = Deno.env.get("SUPABASE_URL");
  const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !key) return false;
  const result = await fetch(url+"/rest/v1/rpc/reserve_academy_guide_call", {
    method:"POST",redirect:"error",signal:AbortSignal.timeout(2200),
    headers:{"Content-Type":"application/json",apikey:key,Authorization:"Bearer "+key},body:"{}"
  });
  return result.ok && (await result.json())===true;
}

async function choose(key:string, model:string, role:string, seniority:string, goal:string): Promise<Plan> {
  const options: Record<string,number[]> = {ml:[1,8,10],gpu:[1,2,11],rag:[4,7,9],agents:[5,9,8],ops:[3,7,8],architecture:[2,6,9]};
  const ids=options[goal];
  const prompt="For a "+seniority+" "+role+" engineer learning "+labNames[focus[goal]]+", pick the most useful companion lab. Answer with just A, B or C. "+ids.map((n,i)=>"ABC"[i]+". "+labNames[n]).join(" ");
  const chat = Deno.env.get("CLAUDEULTRA_FORMAT")==="chat";
  const headers: Record<string,string> = {"Content-Type":"application/json"};
  if(chat) headers.Authorization="Bearer "+key;
  else {headers["x-api-key"]=key;headers["anthropic-version"]="2023-06-01";}
  console.info("planner request",chat?"chat":"messages");
  const r=await fetch(host+(chat?"/v1/chat/completions":"/v1/messages"),{
    method:"POST",headers,redirect:"error",signal:AbortSignal.timeout(8500),
    body:JSON.stringify({model,max_tokens:2048,...(chat?{reasoning_effort:"none"}:{thinking:{type:"disabled"}}),messages:[{role:"user",content:prompt}]})
  });
  console.info("planner upstream status",r.status);
  if(!r.ok || Number(r.headers.get("content-length"))>24000) throw Error();
  const result=await r.json();
  console.info("planner response shape",!!result?.choices,Array.isArray(result?.content),result?.choices?.[0]?.finish_reason==="length");
  const text=chat?result?.choices?.[0]?.message?.content:result?.content?.find((c:{type:string})=>c.type==="text")?.text;
  console.info("planner output type",typeof text,typeof text==="string"?text.length:0);
  if(typeof text!=="string"||!text.trim()||text.length>360) throw Error();
  const match=text.trim().match(/^[*]*([ABC])(?:[*. )]|$)/i);
  if(!match)throw Error();
  const pick="ABC".indexOf(match[1].toUpperCase());
  return {modules:[ids[pick],focus[goal]].sort((a,b)=>a-b),question:reviews[goal][pick===0?0:1]};
}

Deno.serve(async (req: Request) => {
  const origin=req.headers.get("origin") || "";
  if(!origins.has(origin))return new Response(null,{status:403});
  const headers = {"Access-Control-Allow-Origin":origin,"Vary":"Origin","Cache-Control":"no-store",
    "Access-Control-Allow-Methods":"POST,OPTIONS","Access-Control-Allow-Headers":"authorization, apikey, content-type, x-client-info"};
  const respond=(data:object,status=200)=>Response.json(data,{status,headers});
  if(req.method==="OPTIONS")return new Response(null,{status:204,headers});
  if(req.method!=="POST"||!req.headers.get("authorization")||!req.headers.get("content-type")?.startsWith("application/json")) return respond({},400);
  const length=Number(req.headers.get("content-length"));
  if(length>320 || !req.body)return respond({},413);
  try{
    const reader=req.body.getReader();
    const decoder=new TextDecoder();
    let raw="", size=0;
    while(true){
      const {value,done}=await reader.read();
      if(done)break;
      size+=value.byteLength;
      if(size>320){await reader.cancel();return respond({},413);}
      raw+=decoder.decode(value,{stream:true});
    }
    raw+=decoder.decode();
    const body=JSON.parse(raw);
    if(!body||typeof body!=="object"||Array.isArray(body))return respond({},400);
    const {mode,role,seniority,goal}=body;
    const key=Deno.env.get("CLAUDEULTRA_API_KEY")?.trim();
    const model=Deno.env.get("CLAUDEULTRA_MODEL")?.trim();
    const configured=!!key && !!model && /^[a-zA-Z0-9._:/-]{1,120}$/.test(model);
    if(mode==="status" && Object.keys(body).length===1)return respond({ready:configured});
    if(mode!=="plan"||Object.keys(body).length!==4||!roles.includes(role)||!bands.includes(seniority)||
       typeof goal!=="string"||!Object.hasOwn(focus,goal))return respond({},400);
    if(!configured||!key||!model)return respond({ready:false});
    const id=[role,seniority,goal].join("/");
    const saved=cache.get(id);
    if(saved)return respond(saved);
    if(!await reserve())return respond({ready:false},429);
    const plan=await choose(key,model,role,seniority,goal);
    cache.set(id,plan);
    return respond(plan);
  }catch(err){console.warn("planner failure",err instanceof SyntaxError?"parse":err instanceof DOMException?"timeout":err instanceof TypeError?"transport":"validation");return respond({ready:false},503);}
});
