// Match the service URLs, so editing the collection order keeps each group intact.
const disciplines=[
 {name:'Interiors',image:'kitchen-island',alt:'Reckon kitchen with an island and modern ceiling lights',credit:'Reckon project visualization',
  note:'We plan the room around your furniture, then choose the light, materials and finishes that bring it together.',
  links:['interior-design','renovation-remodeling']},
 {name:'Architecture',image:'grand-arch-villa-angle',alt:'Reckon villa with an arched entrance',credit:'Reckon project visualization',
  note:'We study your plot, the afternoon sun and the views from each room before drawing a plan.',
  links:['architectural-design','residential-architecture','commercial-architecture','religious-architecture','exterior-elevation-design']},
 {name:'Engineering & 3D',image:'geometric-residence-angle',alt:'Reckon contemporary residential elevation',credit:'Reckon project visualization',
  note:'Explore proportions in three dimensions and see how the structural frame fits the design.',
  links:['structural-design-engineering','3d-architectural-visualization']},
 {name:'Construction',image:'structure',alt:'Concrete frame of a building overlooking the hills',
  note:'From scheduling the trades to checking finishes, we coordinate work on site through to handover.',
  links:['construction-services','site-supervision','project-management','turnkey-solutions']}
]
const arrow='<span aria-hidden="true"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19 19 5M6 5h13v13"/></svg></span>'

export function serviceIndex(services,path,esc){
 const bySlug=new Map(services.map(s=>[path('services',s).split('/').pop(),s]))
 const groups=disciplines.map(d=>{
  const items=d.links.map(key=>bySlug.get(key)).filter(Boolean)
  d.links.forEach(key=>bySlug.delete(key))
  return {...d,items}
 }).filter(d=>d.items.length)
 if(bySlug.size)groups.push({name:'More services',note:'Explore further ways to work with our team.',image:'studio',alt:'A design review at the studio',items:[...bySlug.values()]})
 return `<section class="practice">
 <div class="practice-intro">
  <div><small class="label">Services</small><h1>Our <i>Expertise.</i></h1></div>
  <p>Planning a house, commercial building or renovation in Mirpur, AJK? Our studio coordinates architectural design, interiors, structural engineering and construction from early plans to site work.</p>
 </div>
 <div class="scope">
 <div class="scope-photo">${groups.map((d,i)=>`<figure class="${i?'':'shown'}" aria-hidden="${!!i}">
 <img src="/images/${d.image}.webp" alt="${d.alt}" ${i?'loading="lazy"':'fetchpriority="high"'}>
 <figcaption><small>0${i+1}　 /　 ${d.name}</small><small>${d.credit||'Illustrative image'}</small></figcaption>
 </figure>`).join('')}</div>
 <div class="scope-topics">
 ${groups.map((d,i)=>`<details name="discipline" ${i?'':'open'}>
  <summary><small>0${i+1}</small>${d.name}<span class="fold" aria-hidden="true"></span></summary>
  <div class="specialties"><p>${d.note}</p>${d.items.map(service=>`<a href="${path('services',service)}">${esc(service.title)}${arrow}</a>`).join('')}</div>
 </details>`).join('')}
 </div>
 </div>
 </section>`
}

export function studioStory(studio,esc){
 return `<section class="studio-opening">
 <div class="studio-copy">
  <small class="label">About Reckon</small>
  <h1>We Build<br><i>Your Future.</i></h1>
  <p>Reckon is an architecture, interior design and construction studio in Mirpur, AJK. We start by asking how you want to live, then work with you from the first floor plan to the last fitting.</p>
  <a class="textlink" href="/team">Meet our team ${arrow}</a>
 </div>
 <div class="studio-arch">
  <div><img src="/images/stone-accent-residence-angle.webp" alt="Reckon residential architectural visualization" fetchpriority="high"></div>
  <svg aria-hidden="true" viewBox="0 0 500 500" fill="none" stroke="currentColor" stroke-width=".8">
   <path d="M-28 253H528M250 -22V523M-15 500H515" stroke-dasharray="4 8" opacity=".6"/>
   <path d="M-12 510V250a262 262 0 0 1 524 0V510M-25 253H1M499 253H525M250 -26V0M-24 500H0M500 500H524"/>
  </svg>
 </div>
 </section>
 <section class="studio-beliefs">
  <div class="belief-copy">
   <small class="label">Our studio</small>
   <h2>Our <i>vision.</i></h2><p>${esc(studio.vision)}</p>
   <h2>Our <i>mission.</i></h2><p>${esc(studio.mission)}</p>
  </div>
  <div class="beliefs"><h2>Our <i>values.</i></h2>
   <ol>${studio.values.map((v,i)=>`<li><small>0${i+1}</small>${esc(v)}</li>`).join('')}</ol>
  </div>
 </section>`
}

