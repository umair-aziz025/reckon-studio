import studio from './studio.json' with {type:'json'}
export const base=process.env.ORIGIN||'http://localhost:3000'
export const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const slug=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
const path=(k,d)=>'/'+k+'/'+slug(d.title)
const nav={'/':'Home','/about':'About Us','/services':'Services','/projects':'Projects','/team':'Our Team','/insights':'Insights','/contact':'Contact Us'}
export const routes=db=>[...Object.keys(nav),'/consultation','/privacy','/terms',...['services','projects','insights'].flatMap(k=>db[k].map(d=>path(k,d)))]
const url=id=>'/images/'+encodeURIComponent(id)+'.webp'
const img=(id,title)=>id?`<img loading="lazy" src="${url(id)}" alt="${esc(title)}">`:''
const button=(href,label)=>`<a class="btn" href="${href}">${label} <span>↗</span></a>`
const book=button('/consultation','Book a Consultation')
const whatsapp='https://wa.me/923118558168'
const mail='reckonak11@gmail.com'
const address='Office #47–48, Quaid-e-Azam Stadium, Mirpur, Azad Jammu & Kashmir, Pakistan'
const phones=['+92 343 0525164','+92 311 6980024']
const contact=`<p>${address}</p>${phones.map((p,i)=>`<a href="tel:${p.replaceAll(' ','')}">${['Muhammad Zain','Engr. Maqbool Ahmad'][i]} · ${p}</a>`).join('<br>')}<br><a href="mailto:${mail}">${mail}</a><br><a href="${whatsapp}">WhatsApp · +92 311 8558168</a>`
const links=Object.entries(nav).map(([u,n])=>`<a href="${u}">${n}</a>`).join('')
const logo=`<a class="logo" href="/">RECKON<small>Architecture & Construction</small></a>`
const label=t=>`<small class="label">${esc(t)}</small>`
const title=(t,l)=>label(l)+'<h1>'+esc(t)+'</h1>'
const copy=t=>`<p class="copy">${esc(t)}</p>`
const rows=items=>items.map(({title,text},i)=>`<div class="row"><small>0${i+1}</small><div><h3>${esc(title)}</h3>${copy(text)}</div></div>`).join('')
const approach=`<section class="split"><div class="sticky">${label('Our process')}<h2>Every detail<br><i>matters.</i></h2>${img('finishes','Stone and timber samples on plans')}</div><div>${rows(studio.steps)}</div></section>
<section>${label('Why Reckon')}<h2>One team, from sketch to site.</h2><div class="grid">${rows(studio.why)}</div></section>`
const concept='AI concept · Illustrative only'
function cards(k,list,cols=3){
return '<div class="grid cols'+cols+'">'+list.map(d=>`<a class="card" data-category="${esc(d.category)}" data-status="${esc(d.status)}" href="${path(k,d)}"><div>${img(d.image,d.title)}</div><small>${esc([d.category,d.status,d.concept?'AI concept':''].filter(Boolean).join(' / '))}</small><h3>${esc(d.title)} <span>↗</span></h3></a>`).join('')+'</div>'
}
const options=arr=>arr.map(x=>'<option>'+esc(x)+'</option>').join('')
function inquiry(db,consult){
return `<section class="split"><div>${title(consult?'Book a Consultation':'Let’s Discuss Your Project','Mirpur · AJK')}<p>${consult?'Tell us what you have in mind and suggest a time. Our team will confirm availability with you.':'Connect with our architects, interior designers and engineers.'}</p>${contact}<p>${button(whatsapp,'Contact us on WhatsApp')}</p></div>
<form id="inquiry" method="post" enctype="multipart/form-data" action="/inquiry">
<input type="hidden" name="Request" value="${consult?'Consultation':'Project inquiry'}">
<input name="website" hidden tabindex="-1" autocomplete="off">
${['Full name','Phone / WhatsApp','Email','Project location','Required service','Project type','Plot size','Estimated budget','Expected timeline',...(consult?['Preferred date and time (PKT)']:[])].map((n,i)=>`<label>${n}${i<6?' *':''}${[4,5].includes(i)?`<select name="${n}" required><option value="">Select</option>${options(i===4?db.services.map(d=>d.title):['Residential','Commercial','Religious','Other'])}</select>`:`<input name="${n}" maxlength="120" type="${i===2?'email':i===1?'tel':i===9?'datetime-local':'text'}" ${i<6?'required':''}>`}</label>`).join('')}
<label class="wide">Project description *<textarea required maxlength="3000" name="Description" rows="5"></textarea></label>
<label class="wide">Drawing or reference · PDF, JPG or PNG up to 5 MB<input type="file" name="reference" accept=".jpg,.jpeg,.png,.pdf"></label>
<div class="wide"><p>We use these details to respond to your request. <a href="/privacy"><u>Privacy policy</u></a></p><button class="btn">Send request ↗</button><p role="status"></p></div></form></section>
<iframe title="Office area at Quaid-e-Azam Stadium" loading="lazy" src="https://maps.google.com/maps?q=Quaid-e-Azam+Stadium+Mirpur+Azad+Kashmir&amp;output=embed"></iframe>`
}
function video(v){
if(!v)return ''
try{
const u=new URL(v)
if(u.protocol!=='https:')return ''
let src
if(/^(www\.)?instagram\.com$/.test(u.hostname)&&/^\/(reel|p)\/[\w-]+\/?$/.test(u.pathname))src=u.origin+u.pathname.replace(/\/$/,'')+'/embed/'
if(/^(www\.)?facebook\.com$/.test(u.hostname))src='https://www.facebook.com/plugins/video.php?href='+encodeURIComponent(v)
if(/^(www\.)?tiktok\.com$/.test(u.hostname)&&/\/video\/\d+/.test(u.pathname))src='https://www.tiktok.com/player/v1/'+u.pathname.split('/video/')[1].split('/')[0]
if(src)return `<iframe loading="lazy" allowfullscreen title="Studio video" src="${esc(src)}"></iframe>`
}catch{}
return ''
}
export function page(db,p){
let heading=nav[p],desc='Reckon Architecture & Construction offers architectural design, interior design, engineering, construction and site supervision services in Mirpur, Azad Jammu & Kashmir.',photo='court',html=''
const {projects,services,team,reviews,insights}=db
const about=`<section class="split about">${img('room','Sunlight across a walnut and linen sitting room')}<div>${label('About Reckon')}<h2>Architecture with purpose. <i>Construction with precision.</i></h2><p>At Reckon Architecture & Construction, our architects, interior designers and engineers work together in Mirpur. We plan a room around the people who use it, from where morning light falls to how the joinery meets the floor.</p>${button('/about','Discover Our Story')}</div></section>`
if(p==='/'){
heading='Reckon Architecture & Construction | Architects in Mirpur AJK'
html=`<div class="hero">
<img id="scene" src="/images/court.webp" fetchpriority="high" alt="A shaded living room opening onto a limestone courtyard">
<div class="heroText">${label('Architecture   /   Interiors   /   Construction')}<h1>Designing Spaces.<br><i>Building Excellence.</i></h1>
<p>Thoughtful architecture, refined interiors and professional construction solutions designed around your vision.</p>
<div class="actions">${button('/projects','Explore Our Projects')}<a href="/consultation">Book a Consultation ↗</a></div></div>
<div class="controls"><button aria-label="Previous image">←</button><button aria-label="Next image">→</button><small aria-live="polite" id="number">01　 /　 03</small><small id="caption">Olive Court　 /　 AI concept</small></div></div>
${about}
<section>${label('Our expertise')}<h2>Inside and out.</h2>${cards('services',[0,4,6,8,7,9].map(i=>services[i]).filter(Boolean))}${button('/services','Explore All Services')}</section>
<section class="dark">${label('Portfolio')}<h2>Selected Works</h2>${cards('projects',projects.slice(0,4),2)}${button('/projects','View All Projects')}</section>
${approach}
${reviews.length?'<section><h2>Client reflections</h2>'+reviews.map(d=>copy(d.text)+label(d.title)).join('')+'</section>':''}
<section>${label('Architectural insights')}<h2>Knowledge Beyond Design</h2>${cards('insights',insights.slice(0,3))}${button('/insights','All Insights')}</section>`
}else if(p==='/about')html=`<section>${title('We Build Your Future','About Reckon')}<div class="split"><div><h3>Our vision</h3>${copy(studio.vision)}<h3>Our mission</h3>${copy(studio.mission)}<h3>Our values</h3>${copy(studio.values.join(' · '))}</div>${img('brick','Courtyard stair')}</div></section>${approach}`
else if(p==='/team')html=`<section>${title('The People Behind the Projects','Our team')}<div class="grid cols2">${team.map((d,i)=>`<article>${img(d.image,d.title)}${label(d.role)}<h3>${esc(d.title)}</h3>${copy(d.text)}${phones[i]?'<a href="tel:'+phones[i].replaceAll(' ','')+'">'+phones[i]+'</a>':''}</article>`).join('')}</div></section>`
else if(p==='/projects')html=`<section>${title('Selected Works','Project index')}<p>AI concepts illustrate design possibilities. They are not commissioned or built Reckon projects.</p><div class="filters">${['category','status'].map(k=>`<select aria-label="Filter by ${k}" id="${k}"><option value="">All ${k==='category'?'categories':'statuses'}</option>${options([...new Set(projects.map(d=>d[k]))])}</select>`).join('')}</div>${cards('projects',projects,2)}<p id="empty" hidden>No matching projects. Try another filter.</p></section>`
else if(['/services','/insights'].includes(p))html='<section>'+title(p==='/services'?'Our Expertise':'Knowledge Beyond Design',heading)+cards(p.slice(1),db[p.slice(1)])+'</section>'
else if(['/contact','/consultation'].includes(p)){heading=nav[p]||'Book a Consultation';html=inquiry(db,p==='/consultation')}
else if(['/privacy','/terms'].includes(p)){
heading=p==='/privacy'?'Privacy Policy':'Terms of Use'
html='<section>'+title(heading,'Reckon')+copy(p==='/privacy'?'We use your contact details, project information and optional file to answer your enquiry. Our email provider Resend and our Gmail inbox process this information. Please omit sensitive documents. Optional Google Analytics measures visits if you enable it in the footer. The server temporarily counts requests by network address to limit spam. Maps and embedded videos can share browser information with Google or the social platform. To request access or deletion, contact '+mail+'.':'Concept imagery illustrates design ideas. Costs, timelines and deliverables depend on site review and a written agreement. Consultation requests require confirmation. Only send files you have permission to share. Please obtain permission before republishing studio materials.')+'</section>'
}else{
const k=p.split('/')[1]
if(!['services','projects','insights'].includes(k))return
const d=db[k].find(d=>path(k,d)===p)
if(!d)return
heading=d.title;desc=d.text.slice(0,160);photo=d.image
html=`<section><a href="/${k}">← All ${k}</a>${title(d.title,d.category||'Service')}<div class="split"><div>${copy(d.text)}${d.concept?'<strong>'+concept+' · No Reckon commission</strong>':''}${['status','location','area','credit','scope','style','materials'].map(n=>d[n]?'<p><b>'+n.toUpperCase()+'</b>　'+esc(d[n])+'</p>':'').join('')}${book}</div><div class="gallery">${[d.image,...(d.gallery||[])].map(id=>'<button aria-label="Enlarge image">'+img(id,d.title)+'</button>').join('')}</div></div>${video(d.video)}</section><dialog><button aria-label="Close">×</button><img alt="Enlarged view"><button aria-label="Previous">←</button><button aria-label="Next">→</button></dialog>`
}
if(p!=='/'&&desc.startsWith('Reckon Architecture'))desc=heading+' — Reckon Architecture & Construction in Mirpur, AJK. '+desc
const full=esc(heading+(p==='/'?'':' | Reckon Mirpur'))
return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${full}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${base+p}"><meta property="og:title" content="${full}"><meta property="og:image" content="${base+url(photo)}"><meta property="og:description" content="${esc(desc)}">
${process.env.SEARCH_VERIFICATION?'<meta name="google-site-verification" content="'+esc(process.env.SEARCH_VERIFICATION)+'">':''}
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'LocalBusiness',name:'Reckon Architecture & Construction',address,telephone:phones,email:mail,url:base})}</script>
<link rel="stylesheet" href="/style.css"><script defer src="/app.js"></script></head><body data-ga="${/^G-[A-Z0-9]+$/.test(process.env.GA_ID)?process.env.GA_ID:''}">
<header>${logo}<nav>${links}</nav>${book}<button id="menu" aria-expanded="false" aria-label="Menu">☰</button></header><main>${html}</main>
${['/contact','/consultation'].includes(p)?'':`<section class="cta">${label('Mirpur · Azad Jammu & Kashmir')}<h2>Let’s build something <i>exceptional.</i></h2>${book}　<a href="${whatsapp}">WhatsApp ↗</a></section>`}
<footer><div class="grid"><div>${logo}<p>We Build Your Future.</p><p>Architecture, interiors, engineering and construction in Mirpur, AJK.</p></div><div class="links">${links}</div><div>${contact}</div></div>
<p><a href="https://instagram.com/reckon.ak">Instagram</a>　<a href="https://facebook.com/Reckon.ak">Facebook</a>　<a href="https://tiktok.com/@reckon.ak">TikTok</a></p><hr>
<button id="analytics" hidden>Analytics preferences</button>　© Reckon Architecture & Construction. All rights reserved.　<a href="/privacy">Privacy</a>　<a href="/terms">Terms</a><br>Illustrative studio imagery includes AI-generated concepts.</footer>
<a class="wa" aria-label="Chat on WhatsApp" href="${whatsapp}"><svg viewBox="0 0 32 32" width="28" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 28l2-7a12 12 0 1 1 5 5Z"/><path stroke-width="3.6" d="M11 9q-3 7 9 12l2-2M10 10l3 3m5 5 4 2"/></svg></a></body></html>`
}
