const crypto=require("crypto");
const json=(res,status,data)=>{res.status(status).setHeader("Content-Type","application/json").setHeader("Cache-Control","no-store").end(JSON.stringify(data));};
const env=k=>{if(!process.env[k])throw Error("Missing server environment variable: "+k);return process.env[k];};
async function backend(action,payload){
 const timestamp=Date.now(), secret=env("SOURCEHUB_SHARED_SECRET");
 const unsigned=JSON.stringify({action,payload,timestamp});
 const signature=crypto.createHmac("sha256",secret).update(unsigned).digest("hex");
 const r=await fetch(env("APPS_SCRIPT_URL"),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action,payload,timestamp,signature})});
 const t=await r.text();let d;try{d=JSON.parse(t)}catch{throw Error("Apps Script returned invalid JSON")}
 if(!r.ok||!d.ok)throw Error(d.error||"Backend request failed");return d;
}
module.exports={json,env,backend};
