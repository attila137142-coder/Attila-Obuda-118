// FIX42 – Official KTI public static GTFS proxy for VOLÁN/MÁV Személyszállítás.
const { Readable } = require("node:stream");
const SOURCE = "https://gtfs.kti.hu/public-gtfs/volanbusz_gtfs.zip";
module.exports = async function handler(req,res){
  res.setHeader("Cache-Control","no-store, max-age=0");
  res.setHeader("X-Content-Type-Options","nosniff");
  if(req.method!=="GET"){res.setHeader("Allow","GET");return res.status(405).json({error:"Method not allowed"});}
  try{
    const upstream=await fetch(SOURCE,{headers:{Accept:"application/zip,application/octet-stream"}});
    if(!upstream.ok||!upstream.body)return res.status(502).json({error:"A KTI nyilvános GTFS forrás nem elérhető.",upstreamStatus:upstream.status});
    res.statusCode=200;
    res.setHeader("Content-Type","application/zip");
    res.setHeader("Content-Disposition",'attachment; filename="VOLAN_KTI_GTFS.zip"');
    const size=upstream.headers.get("content-length");if(size)res.setHeader("Content-Length",size);
    Readable.fromWeb(upstream.body).pipe(res);
  }catch(e){return res.status(502).json({error:"KTI GTFS letöltési hiba: "+String(e?.message||e).slice(0,200)});}
};