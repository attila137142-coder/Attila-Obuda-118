// FIX42 – fixed official MÁV-csoport MÁVINFORM page proxy; no arbitrary URL forwarding.
module.exports=async function handler(req,res){
  res.setHeader("Cache-Control","no-store, max-age=0");
  res.setHeader("X-Content-Type-Options","nosniff");
  if(req.method!=="GET"){res.setHeader("Allow","GET");return res.status(405).json({error:"Method not allowed"});}
  try{
    const upstream=await fetch("https://www.mavcsoport.hu/mavinform",{headers:{Accept:"text/html,application/xhtml+xml","User-Agent":"Attila-Kozlekedes-FIX42/1.0"}});
    const html=await upstream.text();
    if(!upstream.ok)return res.status(502).json({ok:false,error:"A hivatalos MÁVINFORM oldal HTTP hibát adott.",upstreamStatus:upstream.status});
    return res.status(200).json({ok:true,source:"https://www.mavcsoport.hu/mavinform",checkedAt:new Date().toISOString(),html});
  }catch(e){return res.status(502).json({ok:false,error:"MÁVINFORM lekérés nem sikerült: "+String(e?.message||e).slice(0,200)});}
};