import {serviceIndex,studioStory} from './practice.js'
import {brand,profiles,collection} from './identity.js'
import {reasons,journal,footer} from './editorial.js'
import {hero,interiors,expertise,outline} from './features.js'
import studio from './studio.json' with {type:'json'}
export const base=process.env.ORIGIN||'http://localhost:3000'
export const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const slug=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
const path=(k,d)=>'/'+k+'/'+(k==='projects'&&d.slug?slug(d.slug):slug(d.title))
const nav={'/':'Home','/services':'Services','/projects':'Projects','/team':'Our Team','/insights':'Insights','/contact':'Contact Us','/about':'About Us'}
export const routes=db=>[...Object.keys(nav),'/consultation','/privacy','/terms',...['services','projects','insights'].flatMap(k=>db[k].map(d=>path(k,d)))]
const url=id=>'/images/'+encodeURIComponent(id)+'.webp'
const img=(id,title)=>id?`<img loading="lazy" src="${url(id)}" alt="${esc(title)}">`:''
const button=(href,label)=>`<a class="btn" href="${href}">${label}</a>`
const book=button('/consultation','Book a Consultation')
const whatsapp='https://wa.me/923118558168'
const mail='reckonak11@gmail.com'
const address='Office #47–48, Quaid-e-Azam Stadium, Mirpur, Azad Jammu & Kashmir, Pakistan'
const contacts=new Map([['Muhammad Zain','+92 343 0525164'],['Maqbool Ahmed','+92 311 6980024']])
const contact=`<p>${address}</p>${[...contacts].map(([name,p])=>`<a href="tel:${p.replaceAll(' ','')}">${name} · ${p}</a>`).join('<br>')}<br><a href="mailto:${mail}">${mail}</a><br><a href="${whatsapp}">WhatsApp · +92 311 8558168</a>`
const links=Object.entries(nav).map(([u,n])=>`<a href="${u}">${n}</a>`).join('')
const logo=brand
const label=t=>`<small class="label">${esc(t)}</small>`
const title=(t,l)=>label(l)+'<h1>'+esc(t)+'</h1>'
const copy=t=>`<p class="copy">${esc(t)}</p>`
const rows=items=>items.map(({title,text},i)=>`<div class="row"><small>0${i+1}</small><div><h3>${esc(title)}</h3>${copy(text)}</div></div>`).join('')
const approach=`<section class="split process"><div class="sticky">${label('Our process')}<h2>Every detail<br><i>matters.</i></h2>${img('finishes','Stone and timber samples on plans')}</div><div>${rows(studio.steps)}</div></section>
${reasons(studio.why,esc)}`
const concept='AI concept · Illustrative only'
function cards(k,list,cols=3){
return '<div class="grid cols'+cols+' '+k+'">'+list.map(d=>`<a class="card" data-category="${esc(d.category)}" data-status="${esc(d.status)}" href="${path(k,d)}"><div>${img(d.image,d.title)}</div><small>${esc([d.category,d.status,d.concept?'AI concept':''].filter(Boolean).join(' / '))}</small><h3>${esc(d.title)}</h3></a>`).join('')+'</div>'
}
const options=arr=>arr.map(x=>'<option>'+esc(x)+'</option>').join('')
function inquiry(db,consult){
return `<section class="contact-experience"><div class="contact-opening"><div class="contact-intro">${label('Mirpur · Azad Jammu & Kashmir')}<h1>${consult?'Let’s make<br><i>time to talk.</i>':'Every great space<br><i>starts here.</i>'}</h1><p>${consult?'Tell us what you have in mind and suggest a time. Our team will confirm availability with you.':'From your first idea to the finishing touches, tell us what you imagine. Our architects, designers and engineers are ready to explore it with you.'}</p><a class="contact-jump" href="#enquiry-panel">Start your enquiry <span aria-hidden="true">↓</span></a></div><div class="contact-visual"><img src="/images/classical-estate-front.webp" alt="Reckon classical estate architecture design" fetchpriority="high"><span>RECKON / PROJECT VISUALIZATION</span></div></div><div class="contact-main" id="enquiry-panel"><div class="contact-directory" data-case-reveal>${label('02 / Connect with us')}<h2>Meet us <i>in Mirpur.</i></h2><div class="contact-channel"><small>Visit the studio</small><p>${address}</p><a href="https://www.google.com/maps/search/?api=1&amp;query=Quaid-e-Azam+Stadium+Mirpur+Azad+Kashmir">Get directions ↗</a></div><div class="contact-channel"><small>Call the team</small>${[...contacts].map(([name,p])=>`<a href="tel:${p.replaceAll(' ','')}"><span>${esc(name)}</span> ${esc(p)}</a>`).join('')}</div><div class="contact-channel"><small>Email us</small><a href="mailto:${mail}">${mail}</a></div><div class="contact-channel"><small>WhatsApp</small><a href="${whatsapp}">+92 311 8558168 ↗</a></div></div><div class="enquiry-panel" data-case-reveal><form id="inquiry" method="post" enctype="multipart/form-data" action="/inquiry">
<div class="wide enquiry-heading"><small class="label">01 / Your enquiry</small><h2>${consult?'Request a time.':'Tell us your vision.'}</h2><p>Fields marked * are required.</p></div><input type="hidden" name="Request" value="${consult?'Consultation':'Project inquiry'}">
<input name="website" hidden tabindex="-1" autocomplete="off">
${['Full name','Phone / WhatsApp','Email','Project location','Required service','Project type','Plot size','Estimated budget','Expected timeline',...(consult?['Preferred date and time (PKT)']:[])].map((n,i)=>`<label>${n}${i<6?' *':''}${[4,5].includes(i)?`<select name="${n}" required><option value="">Select</option>${options(i===4?db.services.map(d=>d.title):['Residential','Commercial','Religious','Other'])}</select>`:`<input name="${n}" maxlength="120" type="${i===2?'email':i===1?'tel':i===9?'datetime-local':'text'}" ${i<6?'required':''}>`}</label>`).join('')}
<label class="wide">Project description *<textarea required maxlength="3000" name="Description" rows="5"></textarea></label>
<label class="wide">Drawing or reference · PDF, JPG or PNG up to 4 MB<input type="file" name="reference" accept=".jpg,.jpeg,.png,.pdf"></label>
<div class="wide"><p>We use these details to respond to your request. <a href="/privacy"><u>Privacy policy</u></a></p><button class="btn">Send request <span aria-hidden="true">↗</span></button><p role="status"></p></div></form></div></div><div class="contact-location"><div>${label('03 / Find our studio')}<h2>Rooted in <i>Mirpur.</i></h2><p>${address}</p></div><iframe title="Office area at Quaid-e-Azam Stadium" loading="lazy" src="https://maps.google.com/maps?q=Quaid-e-Azam+Stadium+Mirpur+Azad+Kashmir&amp;output=embed"></iframe></div></section>`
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
let dSEO=null;let heading=nav[p],desc='Reckon Architecture & Construction offers architectural design, interior design, engineering, construction and site supervision services in Mirpur, Azad Jammu & Kashmir.',photo='grand-arch-villa-angle',html=''
const {projects,services,team,reviews,insights}=db
const about=`<section class="split about home-about" aria-labelledby="home-about-title"><div class="duo about-imagery"><div class="about-primary" data-home-reveal data-motion="image">${img('kitchen-island','Reckon kitchen design with an island and linear lighting')}</div><div class="about-detail" data-home-reveal data-motion="image" data-motion-delay="2">${img('geometric-residence-angle','Contemporary Reckon residential design')}</div><span class="about-image-index" aria-hidden="true">01 / THE ART OF LIVING</span></div><div class="about-story">${label('About Reckon')}<h2 id="home-about-title"><span class="about-title-line" data-home-reveal>Designed around</span> <i class="about-title-line" data-home-reveal data-motion-delay="1">your day.</i></h2><p data-home-reveal data-motion-delay="2">At Reckon Architecture & Construction, our architects, interior designers and engineers work together in Mirpur. We plan a room around the people who use it, from where morning light falls to how the joinery meets the floor.</p><div class="about-story-action" data-home-reveal data-motion-delay="3">${button('/about','Discover Our Story')}<span aria-hidden="true" class="about-story-mark">R / 01</span></div></div></section>`
if(p==='/'){
heading='Reckon Architecture & Construction | Architects in Mirpur AJK'
html=`${hero(projects,path,esc)}
${about}
<section class="dark home-portfolio" id="work" aria-labelledby="home-work-title"><div class="home-work-intro"><div><div data-home-reveal>${label('Portfolio · A curated selection')}</div><h2 id="home-work-title"><span data-home-reveal>Selected</span> <i data-home-reveal data-motion-delay="1">Works.</i></h2></div><div class="home-work-aside" data-home-reveal data-motion-delay="2"><p>Spaces shaped by thoughtful design, light and material. Explore real Reckon architecture and interior design projects through our design visualizations.</p><a class="textlink" href="/projects">Explore All Projects <span aria-hidden="true">↗</span></a></div></div><div class="home-work-gallery">${projects.slice(0,4).map((d,i)=>`<a class="home-work-card home-work-card--${i+1}" href="${path('projects',d)}" data-home-reveal data-motion="card" data-motion-delay="${i%3}"><div class="home-work-media">${img(d.image,d.title)}<span class="home-work-image-caption">0${i+1} / ${esc(d.category)}</span><span class="home-work-explore" aria-hidden="true">↗</span></div><div class="home-work-description"><div><small>${esc(d.category)} · ${d.concept?'AI concept':esc(d.status||'Project')}</small><h3>${esc(d.title)}</h3></div><span class="home-work-index" aria-hidden="true">0${i+1}</span></div></a>`).join('')}</div><div class="home-work-footer" data-home-reveal><span>RECKON / ARCHITECTURE & CONSTRUCTION</span><a href="/projects">Discover the portfolio <span aria-hidden="true">↗</span></a></div></section>
${interiors}
${expertise(services,path,esc)}
${approach}
${reviews.length?'<section><h2>Client reflections</h2>'+reviews.map(d=>copy(d.text)+label(d.title)).join('')+'</section>':''}
${journal(insights,esc,path)}`
}else if(p==='/about')html=studioStory(studio,esc)+approach
else if(p==='/team')html=profiles(team,esc)
else if(p==='/projects')html=collection(projects,path,esc)
else if(p==='/insights')html=journal(insights,esc,path,true)
else if(p==='/services')html=serviceIndex(services,path,esc)
else if(['/contact','/consultation'].includes(p)){heading=nav[p]||'Book a Consultation';html=inquiry(db,p==='/consultation')}
else if(['/privacy','/terms'].includes(p)){
heading=p==='/privacy'?'Privacy Policy':'Terms of Use'
html='<section>'+title(heading,'Reckon')+copy(p==='/privacy'?'We use your contact details, project information and optional file to answer your enquiry. Our email provider Resend and our Gmail inbox process this information. Please omit sensitive documents. Optional Google Analytics measures visits if you enable it in the footer. The server temporarily counts requests by network address to limit spam. Maps and embedded videos can share browser information with Google or the social platform. To request access or deletion, contact '+mail+'.':'Project renders illustrate architectural designs; they do not establish construction or completion status. Costs, timelines and deliverables depend on site review and a written agreement. Consultation requests require confirmation. Only send files you have permission to share. Please obtain permission before republishing studio materials.')+'</section>'
}else{
const k=p.split('/')[1]
if(!['services','projects','insights'].includes(k))return
const d=db[k].find(d=>path(k,d)===p)
if(!d)return
dSEO=d;heading=d.title;desc=d.text.slice(0,160);photo=d.image
if(k==='projects'){
const nextProject=projects[(projects.indexOf(d)+1)%projects.length]
const photos=[...new Set([d.image,...(d.gallery||[])].filter(Boolean))]
html=`<section class="project-case" aria-labelledby="project-title"><div class="case-hero"><img src="${url(d.image)}" alt="${esc(d.title)}" fetchpriority="high"><a class="case-back" href="/projects">← All projects</a><div class="case-hero-copy">${label(d.category||'Architecture')}<h1 id="project-title">${esc(d.title)}</h1><div class="case-hero-meta"><span>${esc(d.location||d.credit||'Reckon')}</span><span>${esc(d.concept?'AI concept · Illustrative only':d.status||'Project')}</span></div></div><span class="case-scroll" aria-hidden="true">↓ &nbsp; EXPLORE THE PROJECT</span></div><div class="case-story"><div data-case-reveal>${label('01 / Project overview')}<h2>Behind the <i>design.</i></h2></div><div data-case-reveal>${copy(d.text)}${d.concept?'<p class="case-disclosure">'+concept+' · No Reckon commission</p>':''}<dl class="case-specs">${['status','location','area','credit','scope','style','materials'].map(n=>d[n]?'<div><dt>'+esc(n)+'</dt><dd>'+esc(d[n])+'</dd></div>':'').join('')}</dl>${book}</div></div><div class="case-visuals"><div class="case-gallery-head" data-case-reveal><div>${label('02 / Project gallery')}<h2>Space in <i>focus.</i></h2></div><small>Select an image to enlarge</small></div><div class="gallery case-gallery">${photos.map((id,i)=>`<button data-case-reveal aria-label="Enlarge image ${i+1}"><span class="case-photo">${img(id,d.title+' – view '+(i+1))}<span aria-hidden="true">↗</span></span><small>0${i+1} / ${esc(d.title)}</small></button>`).join('')}</div></div>${video(d.video)}<a class="case-next" href="${path('projects',nextProject)}"><img loading="lazy" src="${url(nextProject.image)}" alt=""><div>${label('03 / Next project')}<h2>${esc(nextProject.title)}</h2><span>Explore project ↗</span></div></a></section><dialog class="case-lightbox" aria-label="Project image gallery"><button aria-label="Close">×</button><img alt="Enlarged project view"><p class="gallery-count" aria-live="polite"></p><button aria-label="Previous">←</button><button aria-label="Next">→</button></dialog>`
 }else if(k==='insights'){
const nextArticle=insights[(insights.indexOf(d)+1)%insights.length]
const paragraphs=d.text.split(/\n\s*\n/).filter(t=>t.trim())
html=`<section class="insight-article" aria-labelledby="article-title"><div class="article-opening"><div class="article-masthead"><a class="article-back" href="/insights">← All insights</a><div class="article-heading">${label(d.category||'Architectural insights')}<h1 id="article-title">${esc(d.title)}</h1><div class="article-byline"><span>RECKON / STUDIO JOURNAL</span><span>${Math.max(1,Math.ceil(d.text.trim().split(/\s+/).length/200))} MIN READ</span></div>${d.summary?`<p class="article-deck">${esc(d.summary)}</p>`:''}<a class="article-read" href="#article-body">Read the story <span aria-hidden="true">↓</span></a></div></div><figure class="article-cover"><img src="${url(d.image)}" alt="${esc(d.title)}" fetchpriority="high"><figcaption>RECKON / DESIGN JOURNAL</figcaption></figure></div><div class="article-reading" id="article-body"><aside data-case-reveal>${label('Studio journal')}<p>Architecture, interiors and the details that shape everyday life.</p><a class="textlink" href="/insights">Explore all insights</a></aside><article class="article-prose">${paragraphs.map((p,i)=>`<p class="${i===0?'article-lead':''}" data-case-reveal>${esc(p)}</p>`).join('')}${d.concept?'<p class="case-disclosure">'+concept+'</p>':''}${video(d.video)}<div class="article-consult" data-case-reveal><h2>Bring your ideas <i>to life.</i></h2>${book}</div></article></div><a class="article-next" href="${path('insights',nextArticle)}"><img loading="lazy" src="${url(nextArticle.image)}" alt=""><div>${label('Next in the journal')}<h2>${esc(nextArticle.title)}</h2><span>Read article ↗</span></div></a></section>`
}else html=`<section class="single"><a class="textlink" href="/${k}">← All ${k}</a>${title(d.title,d.category||'Service')}<div class="split"><div>${copy(d.text)}${d.concept?'<strong>'+concept+' · No Reckon commission</strong>':''}${['status','location','area','credit','scope','style','materials'].map(n=>d[n]?'<p><b>'+n.toUpperCase()+'</b>　'+esc(d[n])+'</p>':'').join('')}${book}</div><div class="gallery">${[d.image,...(d.gallery||[])].map(id=>'<button aria-label="Enlarge image">'+img(id,d.title)+'</button>').join('')}${['shop','build','site','finishes'].includes(d.image)?'<small>Illustrative service imagery</small>':''}</div></div>${video(d.video)}<a class="next" href="${path(k,db[k][(db[k].indexOf(d)+1)%db[k].length])}"><small>Next ${k==='insights'?'article':k==='projects'?'project':'service'}</small>${esc(db[k][(db[k].indexOf(d)+1)%db[k].length].title)}</a></section><dialog><button aria-label="Close">×</button><img alt="Enlarged view"><button aria-label="Previous">←</button><button aria-label="Next">→</button></dialog>`
}
if(p!=='/'&&desc.startsWith('Reckon Architecture'))desc=heading+' — Reckon Architecture & Construction in Mirpur, AJK. '+desc
// Route-specific SEO metadata. Visible headings and page structure remain unchanged.
const primaryMeta={"/":["Architects & Construction Company in Mirpur AJK | Reckon","Reckon Architecture & Construction in Mirpur, AJK offers house plans, architectural design, interiors, structural engineering, construction and site supervision."],"/services":["Architecture, Interior Design & Construction Services | Reckon","Explore Reckon's architectural design, interior design, structural engineering, construction, 3D visualization and site supervision services in Mirpur, AJK."],"/about":["About Reckon | Architecture & Construction Studio in Mirpur","Meet Reckon's Mirpur-based architecture, interior design and construction studio. Learn how our team approaches planning, materials, engineering and on-site work."],"/projects":["Architecture & Interior Design Projects | Reckon Mirpur","Explore Reckon's residential architecture, interior design, elevation and mosque projects through original project visualizations."],"/team":["Meet Our Architects, Designers & Engineers | Reckon","Meet the Reckon team in Mirpur, AJK, including architects, interior designers, structural engineers and site professionals."],"/insights":["Architecture & Interior Design Insights | Reckon","Explore Reckon's practical architecture and interior design articles on space planning, finishes, lighting and building details."],"/contact":["Contact Reckon Architects & Construction in Mirpur AJK","Contact Reckon Architecture & Construction in Mirpur, AJK to discuss architectural design, interiors, structural engineering or construction requirements."],"/consultation":["Book an Architecture & Construction Consultation | Reckon","Request a consultation with Reckon's Mirpur team about house design, interiors, structural engineering, construction planning or site supervision."]}
const serviceTitles={"Architectural Design":"Architectural Design in Mirpur AJK","Residential Architecture":"House & Residential Architecture in Mirpur AJK","Commercial Architecture":"Commercial Building Design in Mirpur AJK","Religious Architecture":"Mosque & Religious Architecture in Mirpur AJK","Interior Design":"Interior Design Services in Mirpur AJK","Exterior & Elevation Design":"House Elevation & Exterior Design in Mirpur AJK","Structural Design & Engineering":"Structural Engineering & Design in Mirpur AJK","3D Architectural Visualization":"3D Architectural Visualization in Mirpur AJK","Construction Services":"Construction Services in Mirpur AJK","Site Supervision":"Construction Site Supervision in Mirpur AJK","Project Management":"Construction Project Management in Mirpur AJK","Renovation & Remodeling":"Home & Commercial Renovation in Mirpur AJK","Turnkey Solutions":"Turnkey Design & Construction in Mirpur AJK"}
if(primaryMeta[p]){heading=primaryMeta[p][0];desc=primaryMeta[p][1]}
else if(p.startsWith('/services/')&&dSEO){
 heading=(serviceTitles[dSEO.title]||dSEO.title)+' | Reckon'
 const shortDescription=dSEO.text.replace(/\s+/g,' ').trim().slice(0,114).replace(/\s+\S*$/,'').replace(/[.,;:]+$/,'')
 desc=shortDescription+'. Reckon Architecture & Construction, Mirpur AJK.'
}
const full=esc(heading+(p==='/'||primaryMeta[p]||p.startsWith('/services/')?'':' | Reckon Mirpur'))
return `<!doctype html><html lang="en"><head><meta charset="utf-8"><link rel="icon" type="image/svg+xml" href="/favicon.svg"><link rel="apple-touch-icon" href="/favicon.svg"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${full}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${base+p}"><meta property="og:title" content="${full}"><meta property="og:image" content="${base+url(photo)}"><meta property="og:description" content="${esc(desc)}">
${process.env.SEARCH_VERIFICATION?'<meta name="google-site-verification" content="'+esc(process.env.SEARCH_VERIFICATION)+'">':''}
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'LocalBusiness',name:'Reckon Architecture & Construction',address,telephone:[...contacts.values()],email:mail,url:base})}</script>
<link rel="preload" href="/fonts/CormorantGaramond_400Regular.ttf" as="font" crossorigin><link rel="stylesheet" href="/style.css"><link rel="stylesheet" href="/design.css"><link rel="stylesheet" href="/editorial.css"><link rel="stylesheet" href="/identity.css"><link rel="stylesheet" href="/home-motion.css"><script defer src="/app.js"></script></head><body id="top" class="${p==='/'?'home':'inner'}" data-ga="${/^G-[A-Z0-9]+$/.test(process.env.GA_ID)?process.env.GA_ID:''}">
<header>${logo}<nav id="primary">${links}</nav><a class="booking" href="/consultation">Book a consultation</a><button id="menu" aria-controls="primary" aria-expanded="false" aria-label="Menu"><span></span><span></span></button></header><main>${html}</main>
${['/contact','/consultation'].includes(p)?'':`<section class="cta"><div>${label('Mirpur · Azad Jammu & Kashmir')}<h2><span>Let’s build</span> <span>something</span> <i>exceptional.</i></h2>${book}　<a href="${whatsapp}">WhatsApp</a></div>${outline}</section>`}
${footer({logo,links,address,contacts,mail,whatsapp})}
<a class="wa" aria-label="Chat on WhatsApp" href="${whatsapp}"><svg viewBox="0 0 32 32" width="28" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 28l2-7a12 12 0 1 1 5 5Z"/><path stroke-width="3.6" d="M11 9q-3 7 9 12l2-2M10 10l3 3m5 5 4 2"/></svg></a></body></html>`
}

