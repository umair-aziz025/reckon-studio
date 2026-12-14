import http from 'node:http'
import {readFileSync as read,existsSync,mkdirSync,writeFileSync,renameSync} from 'node:fs'
import {timingSafeEqual,createHash,randomUUID} from 'node:crypto'
import {base,page,routes} from './src/views.js'
import {favicon,monogram} from './src/identity.js'
const env=process.env
const dir=env.DATA_DIR||'data'
mkdirSync(dir,{recursive:true})
const file=dir+'/content.json'
let db=JSON.parse(read(existsSync(file)?file:'content.json'))
const limits=new Map()
setInterval(()=>limits.clear(),900000).unref()
function limited(key,max){
  limits.set(key,1+(limits.get(key)||0))
  return limits.get(key)>max
}
const hash=x=>createHash('sha256').update(x).digest()
async function body(req,max){
  let size=0,chunks=[]
  for await(const chunk of req){
    size+=chunk.length
    if(size>max)throw Error('size')
    chunks.push(chunk)
  }
  return Buffer.concat(chunks)
}
function format(buf){
  if(buf.subarray(0,3).toString('hex')==='ffd8ff')return 'jpg'
  if(buf.subarray(0,8).toString('hex')==='89504e470d0a1a0a')return 'png'
  if(buf.subarray(0,5).toString()==='%PDF-')return 'pdf'
  if(buf.subarray(0,4).toString()==='RIFF'&&buf.subarray(8,12).toString()==='WEBP')return 'webp'
}
async function inquiry(req,send){
  const data=await new Response(await body(req,5300000),{headers:{'Content-Type':req.headers['content-type']}}).formData()
  const fields=['Request','Full name','Phone / WhatsApp','Email','Project location','Required service','Project type','Description','Plot size','Estimated budget','Expected timeline','Preferred date and time (PKT)']
  if(data.get('website')||fields.slice(0,8).some(k=>!String(data.get(k)||'').trim())||!/^\S+@\S+\.\S+$/.test(data.get('Email'))||!/^[-+ ()\d]{7,30}$/.test(data.get('Phone / WhatsApp')))return send(400,'Check required fields, email and phone.')
  const text=fields.map(k=>k+': '+(data.get(k)||'')).join('\n')
  if(text.length>6000)return send(400,'Please shorten the description.')
  const attachments=[],f=data.get('reference')
  if(f?.size){
    const buf=Buffer.from(await f.arrayBuffer()),ext=format(buf)
    if(!['jpg','png','pdf'].includes(ext)||buf.length>5000000)return send(400,'Please choose a PDF, PNG or JPEG under 5 MB.')
    attachments.push({filename:'reference.'+ext,content:buf.toString('base64')})
  }
  const fail=()=>send(503,'Email delivery is unavailable. Please contact us via WhatsApp or reckonak11@gmail.com.')
  if(!env.RESEND_API_KEY||!env.MAIL_FROM)return fail()
  try{
    const r=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+env.RESEND_API_KEY,'Content-Type':'application/json'},signal:AbortSignal.timeout(15000),body:JSON.stringify({from:env.MAIL_FROM,to:['reckonak11@gmail.com'],reply_to:data.get('Email'),subject:'Reckon website enquiry',text,attachments})})
    return r.ok?send(200,'Thank you. Your request has been sent.'):fail()
  }catch{return fail()}
}
export const server=http.createServer(async(req,res)=>{
  function send(code,msg,type='text/plain'){
    res.writeHead(code,{'Content-Type':type+(type.startsWith('text/')?'; charset=utf-8':'')})
    res.end(msg)
  }
  res.setHeader('X-Content-Type-Options','nosniff')
  res.setHeader('Content-Security-Policy',"default-src 'self'; script-src 'self' https://www.googletagmanager.com; connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com; frame-src https://maps.google.com https://www.google.com https://*.instagram.com https://instagram.com https://www.facebook.com https://www.tiktok.com; object-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'")
  try{
    const p=new URL(req.url,base).pathname
    const ip=(env.TRUST_PROXY==='1'&&req.headers['x-real-ip'])||req.socket.remoteAddress
    const post=req.method==='POST'
    if(post&&req.headers.origin!==base)return send(403,'Origin mismatch')
    if(p.startsWith('/admin')){
      res.setHeader('Cache-Control','no-store')
      if(!(env.ADMIN_PASSWORD?.length>=20))return send(404,'Admin disabled')
      if(!timingSafeEqual(hash(req.headers.authorization||''),hash('Basic '+Buffer.from('studio:'+env.ADMIN_PASSWORD).toString('base64')))){
        if(limited('admin'+ip,12))return send(429,'Please wait')
        res.setHeader('WWW-Authenticate','Basic realm="Reckon"')
        return send(401,'Sign in')
      }
      if(p==='/admin/media'&&post){
        const buf=await body(req,5000000)
        if(!['jpg','png','webp'].includes(format(buf)))return send(400,'Use a JPEG, PNG or WebP.')
        const id=randomUUID()
        writeFileSync(dir+'/'+id,buf)
        return send(200,id)
      }
      if(p==='/admin/content'){
        if(post){
          const next=JSON.parse(await body(req,2000000))
          for(const k of Object.keys(db)){
            if(!Array.isArray(next[k])||next[k].some(d=>!d.title?.trim()||!d.text?.trim()||Object.entries(d).some(([key,v])=>key==='gallery'?!(Array.isArray(v)&&v.every(x=>typeof x==='string')):key==='concept'?typeof v!=='boolean':typeof v!=='string')))return send(400,'Every entry needs a name and description.')
          }
          const paths=routes(next)
          if(paths.some(x=>x.endsWith('/')&&x!=='/')||new Set(paths).size!==paths.length)return send(400,'Use distinct titles with Latin letters.')
          writeFileSync(file+'.tmp',JSON.stringify(next,null,2))
          renameSync(file+'.tmp',file)
          db=next
        }
        return send(200,JSON.stringify(db),'application/json')
      }
      if(p==='/admin')return send(200,read('src/admin.html'),'text/html')
    }
    if(post&&p==='/inquiry'){
      if(limited('form'+ip,6))return send(429,'Too many requests. Please try again in 15 minutes.')
      return await inquiry(req,send)
    }
    if(p==='/favicon.svg')return send(200,favicon,'image/svg+xml')
    if(p==='/reckon.svg')return send(200,monogram.replace('currentColor','#102c29'),'image/svg+xml')
    if(p==='/touch-icon.png')return send(200,read('public'+p),'image/png')
    if(/^\/fonts\/[a-zA-Z0-9_-]+\.ttf$/.test(p)&&existsSync('public'+p)){
      res.setHeader('Cache-Control','public, max-age=86400')
      return send(200,read('public'+p),'font/ttf')
    }
    if(['/style.css','/design.css','/editorial.css','/identity.css','/home-motion.css','/app.js','/editor.js'].includes(p))return send(200,read('public'+p),p.endsWith('css')?'text/css':'text/javascript')
    const id=p.match(/^\/images\/([a-z0-9-]+)\.webp$/)?.[1]
    if(id){
      const src=id.length===36?dir+'/'+id:'public'+p
      if(!existsSync(src))return send(404,'Missing image')
      const bytes=read(src)
      res.setHeader('Cache-Control','public, max-age=86400')
      return send(200,bytes,'image/'+({jpg:'jpeg',png:'png',webp:'webp'}[format(bytes)]||'webp'))
    }
    if(p==='/robots.txt')return send(200,'User-agent: *\nDisallow: /admin\nSitemap: '+base+'/sitemap.xml')
    if(p==='/sitemap.xml')return send(200,'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+routes(db).map(x=>'<url><loc>'+base+x+'</loc></url>').join('')+'</urlset>','application/xml')
    const out=page(db,p)
    return out?send(200,out,'text/html'):send(404,'Page not found')
  }catch(err){if(!res.headersSent)send(err.message==='size'?413:400,'Unable to process request. Check fields and file size.')}
})
if(import.meta.main)server.listen(Number(env.PORT||3000),env.HOST||'127.0.0.1')

