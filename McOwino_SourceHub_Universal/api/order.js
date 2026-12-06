const {json,backend,env}=require("./_shared");
module.exports=async(req,res)=>{
 if(req.method!=="POST")return json(res,405,{ok:false,error:"Method not allowed"});
 try{
  const b=req.body||{},projectId=String(b.projectId||""),name=String(b.name||"").trim(),email=String(b.email||"").trim().toLowerCase(),phone=String(b.phone||"").trim();
  if(!/^[\w-]{2,80}$/.test(projectId)||!name||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||!phone)return json(res,400,{ok:false,error:"Enter a valid name, email and phone number."});
  const pd=await backend("getPublicProject",{projectId}),p=pd.project;if(!p||!p.active)throw Error("Project unavailable");
  const od=await backend("createOrder",{projectId,name,email,phone,siteUrl:String(b.siteUrl||"").slice(0,500),pageUrl:String(b.pageUrl||"").slice(0,1000),pageTitle:String(b.pageTitle||"").slice(0,200),userAgent:String(req.headers["user-agent"]||"").slice(0,500)});
  const base=(process.env.INTASEND_BASE_URL||"https://api.intasend.com/api/v1").replace(/\/$/,"");
  const r=await fetch(base+"/checkout/",{method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+env("INTASEND_SECRET_KEY")},body:JSON.stringify({public_key:env("INTASEND_PUBLIC_KEY"),amount:Number(p.price),currency:p.currency||"KES",email,first_name:name.split(/\s+/)[0],last_name:name.split(/\s+/).slice(1).join(" ")||name.split(/\s+/)[0],phone_number:phone,api_ref:od.order.apiRef,redirect_url:env("PUBLIC_BASE_URL")+"/success.html?ref="+encodeURIComponent(od.order.apiRef)})});
  const raw=await r.text();let c;try{c=JSON.parse(raw)}catch{throw Error("Invalid IntaSend response")}
  const url=c.url||c.checkout_url||c.invoice?.url,invoiceId=c.invoice?.invoice_id||c.invoice_id||c.id;
  if(!r.ok||!url||!invoiceId)throw Error(c.detail||c.message||"IntaSend checkout could not be created");
  await backend("attachCheckout",{apiRef:od.order.apiRef,invoiceId,checkoutUrl:url});
  return json(res,200,{ok:true,checkoutUrl:url});
 }catch(e){return json(res,500,{ok:false,error:e.message||"Unable to create checkout"})}
};
