export default async function handler(req,res){
 const send=(code,message)=>{res.setHeader('Cache-Control','no-store');res.setHeader('Content-Type','text/plain; charset=utf-8');return res.status(code).send(message)}
 if(req.method!=='POST'){res.setHeader('Allow','POST');return send(405,'Method not allowed.')}
 const origin=req.headers.origin
 if(!origin||origin!=='https://'+req.headers.host)return send(403,'Origin mismatch.')
 try{
  const chunks=[];let size=0
  for await(const chunk of req){size+=chunk.length;if(size>4200000)return send(413,'Please choose a smaller attachment.');chunks.push(chunk)}
  const form=await new Response(Buffer.concat(chunks),{headers:{'Content-Type':req.headers['content-type']||''}}).formData()
  const fields=['Request','Full name','Phone / WhatsApp','Email','Project location','Required service','Project type','Description','Plot size','Estimated budget','Expected timeline','Preferred date and time (PKT)']
  const values=Object.fromEntries(fields.map(k=>[k,typeof form.get(k)==='string'?form.get(k).trim():'']))
  if(form.get('website')||fields.slice(0,8).some(k=>!values[k])||!['Consultation','Project inquiry'].includes(values.Request)||!/^\S+@\S+\.\S+$/.test(values.Email)||!/^[-+ ()\d]{7,30}$/.test(values['Phone / WhatsApp'])||fields.some(k=>values[k].length>(k==='Description'?3000:120)))return send(400,'Check the required fields, email and phone.')
  const attachments=[],file=form.get('reference')
  if(file?.size){
   if(file.size>4000000)return send(413,'Attachment must be under 4 MB.')
   const bytes=Buffer.from(await file.arrayBuffer())
   const ext=bytes.subarray(0,3).toString('hex')==='ffd8ff'?'jpg':bytes.subarray(0,8).toString('hex')==='89504e470d0a1a0a'?'png':bytes.subarray(0,5).toString()==='%PDF-'?'pdf':null
   if(!ext)return send(400,'Use a PDF, JPEG or PNG attachment.')
   attachments.push({filename:'reference.'+ext,content:bytes.toString('base64')})
  }
  if(!process.env.RESEND_API_KEY||!process.env.MAIL_FROM)return send(503,'Email delivery is not configured yet. Please contact us on WhatsApp.')
  const response=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+process.env.RESEND_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({from:process.env.MAIL_FROM,to:[process.env.MAIL_TO || 'reckonak11@gmail.com'],reply_to:values.Email,subject:'Reckon website enquiry',text:fields.map(k=>k+': '+values[k]).join('\n'),attachments}),signal:AbortSignal.timeout(15000)})
  return response.ok?send(200,'Thank you. Your request has been sent.'):send(503,'Email delivery is temporarily unavailable. Please contact us on WhatsApp.')
 }catch{return send(400,'Unable to process the request. Please check your details or use WhatsApp.')}
}
