// Offline tests. No keys, network or customer data required.
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import ts from "typescript";
function compile(path) {
  const result = ts.transpileModule(readFileSync(path,"utf8"),{reportDiagnostics:true, compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS}});
  assert.equal(result.diagnostics.length,0);
  return result.outputText;
}
const guide={};
Function("exports",compile("src/lib/academy-guide.ts"))(guide);
const cases = [
 ["12 years in DevOps. Will AI architecture suit me?", "plan","architecture"],
 ["When do classes start in the UK?","schedule"],["How much are recordings?","fees"],
 ["fee entha","fees"],["GPU lab","plan","gpu"],["ML deployment","plan","ml"],["Who teaches Kubernetes?","trainers"],
 ["I want a refund","support"],["I already paid","support"],["Placement guarantee?","support"],
 ["Please contact me 1234567890","sensitive"],["student@example.invalid","sensitive"],
 ["FDE price","fde"],["mentorship fee","mentorship"],["Which course?","compare"],
 ["How do I deploy a Strands agent?","plan","agents"],["Bedrock knowledge bases","plan","rag"],
 ["12 years in SRE","goal"],["call me","contact"],["Where is the moon?","other"],
];
for(const [q,want,goal] of cases){
 const result=guide.advise(q);
 assert.equal(result.replies[0],want,q);
 if(goal)assert.equal(result.profile.goal,goal);
}
const profile=guide.advise("GPU",guide.advise("12 years in SRE").profile).profile;
assert.deepEqual(profile,{role:"platform",goal:"gpu",seniority:"senior"});
assert.deepEqual(guide.advise("How much?",profile).profile,profile);
assert(!JSON.stringify(profile).includes("12"));
let fn;
const env={SUPABASE_URL:"https://test.invalid",SUPABASE_SERVICE_ROLE_KEY:"dbTest"};
let calls=0, allow=true, answer={modules:[6,11],question:1}, withChat=false;
const fetchMock=async(url,options)=>{
  if(url==="https://test.invalid/rest/v1/rpc/reserve_academy_guide_call") return Response.json(allow);
  assert.equal(url,"https://api.claudeultra.fun/v1/"+(withChat?"chat/completions":"messages"));
  assert.equal(options.redirect,"error");
  assert.equal(JSON.parse(options.body).max_tokens,96);
  assert.equal(options.headers[withChat?"Authorization":"x-api-key"],withChat?"Bearer providerTest":"providerTest");
  assert(!JSON.stringify(options.headers).includes("dbTest"));
  calls++;
  return Response.json(withChat?{choices:[{message:{content:JSON.stringify(answer)}}]}:{content:[{type:"text",text:JSON.stringify(answer)}]});
};
Function("Deno","fetch",compile("supabase/functions/academy-guide/index.ts"))({env:{get:k=>env[k]},serve:h=>fn=h},fetchMock);
const post=(body,origin="https://rajinikanthvadla.com")=>fn(new Request("https://test.invalid",{method:"POST",headers:{origin,authorization:"Bearer local","Content-Type":"application/json"},body:JSON.stringify(body)}));
const body={mode:"plan",...profile};
assert.equal((await (await post({mode:"status"})).json()).ready,false);
assert.equal((await (await post(body)).json()).ready,false);
env.CLAUDEULTRA_MODEL="test-sonnet";
env.CLAUDEULTRA_API_KEY="providerTest";
assert.equal((await (await post({mode:"status"})).json()).ready,true);
assert.equal((await post(body,"https://external.invalid")).status,403);
assert.equal((await post({...body,text:"name"})).status,400);
assert.equal((await post({...body,role:"bad"})).status,400);
assert.equal((await post({...body,goal:"constructor"})).status,400);
assert.equal((await post({...body,goal:"x".repeat(500)})).status,413);
allow=false;
assert.equal((await post(body)).status,429);
assert.equal(calls,0);
allow=true;
assert.deepEqual(await (await post(body)).json(),answer);
assert.deepEqual(await (await post(body)).json(),answer);
assert.equal(calls,1);
answer={modules:[11,21],question:4};
assert.equal((await post({...body,role:"data"})).status,503);
withChat=true;env.CLAUDEULTRA_FORMAT="chat";answer={modules:[7,9],question:3};
assert.deepEqual(await (await post({...body,goal:"agents"})).json(),answer);
console.log("PASS",cases.length,"guide questions, follow-ups, both mocked API formats, cost cap, strict inputs, caching and safe fallback");
