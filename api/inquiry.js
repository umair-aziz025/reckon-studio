const escapeHtml=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function enquiryHtml(v,hasAttachment){
 const e=escapeHtml
 const row=(key)=>v[key]?'<tr><td style="padding:12px 0;border-bottom:1px solid #e4e0d5;color:#53645b;font-size:12px;width:40%;vertical-align:top">'+e(key)+'</td><td style="padding:12px 0 12px 12px;border-bottom:1px solid #e4e0d5;color:#202124;font-size:15px;overflow-wrap:anywhere">'+e(v[key])+'</td></tr>':''
 const group=(title,keys)=>'<h2 style="font:normal 23px Georgia,serif;color:#202124;margin:28px 0 8px">'+title+'</h2><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse">'+keys.map(row).join('')+'</table>'
 const kind=v.Request==='Consultation'?'New consultation request':'New project enquiry'
 return `<!doctype html><html lang="en"><body style="margin:0;background:#eeeae1;font-family:Arial,sans-serif;color:#202124"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#eeeae1"><tr><td align="center" style="padding:24px 10px"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;background:#faf8f1;border:1px solid #ded9cc"><tr><td style="background:#202124;padding:30px;color:#f7f2e7;border-bottom:3px solid #c5a36a"><div style="font-size:26px;letter-spacing:5px;font-weight:bold;color:#e5d0a8">RECKON</div><div style="font-size:10px;letter-spacing:2px;margin-top:7px">ARCHITECTURE &amp; CONSTRUCTION</div><div style="font-size:10px;letter-spacing:2px;color:#e5d0a8;margin-top:35px">STUDIO / WEBSITE ENQUIRIES</div><h1 style="font:normal 34px Georgia,serif;margin:12px 0 0">${kind}.</h1></td></tr><tr><td style="padding:26px"><p style="font-size:15px;line-height:1.6;margin:0">A new request has been submitted by <strong>${e(v['Full name'])}</strong> through the Reckon website.</p>${group('01 / Client details',['Full name','Email','Phone / WhatsApp'])}${group('02 / Project details',['Required service','Project type','Project location','Plot size','Estimated budget','Expected timeline','Preferred date and time (PKT)'])}<h2 style="font:normal 23px Georgia,serif;margin:28px 0 12px">03 / Project brief</h2><div style="background:#eee9dd;border-left:3px solid #b99a64;padding:18px;font-size:15px;line-height:1.65;overflow-wrap:anywhere">${e(v.Description).replace(/\r?\n/g,'<br>')}</div>${hasAttachment?'<p style="font-size:13px;color:#53645b;margin:20px 0">A reference file is attached to this email.</p>':''}<table role="presentation" cellspacing="0" cellpadding="0" style="margin-top:28px"><tr><td style="background:#0a5154;border-radius:5px"><a href="mailto:${e(encodeURIComponent(v.Email))}" style="display:inline-block;padding:14px 24px;color:#ffffff;text-decoration:none;font-size:14px">Reply to client &rarr;</a></td></tr></table></td></tr><tr><td style="background:#202124;color:#d7dfd8;padding:22px 26px;font-size:12px;line-height:1.7"><strong style="color:#e5d0a8">RECKON / MIRPUR STUDIO</strong><br>Automated notification from the Reckon website.<br>Reply directly to contact the client.</td></tr></table></td></tr></table></body></html>`
}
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
  const response=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+process.env.RESEND_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({from:process.env.MAIL_FROM,to:[process.env.MAIL_TO || 'reckonak11@gmail.com'],reply_to:values.Email,subject:values.Request==='Consultation'?'Reckon | New consultation request':'Reckon | New project enquiry',html:enquiryHtml(values,attachments.length>0),text:fields.filter(k=>values[k]).map(k=>k+': '+values[k]).join('\n'),attachments}),signal:AbortSignal.timeout(15000)})
  return response.ok?send(200,'Thank you. Your request has been sent.'):send(503,'Email delivery is temporarily unavailable. Please contact us on WhatsApp.')
 }catch{return send(400,'Unable to process the request. Please check your details or use WhatsApp.')}
}
