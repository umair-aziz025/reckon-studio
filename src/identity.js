// The arch is a cutout, so the same mark works against photos and solid fills.
const portal='M2 2H32C45 2 54 10 54 21C54 30 49 36 41 39L60 60H31V43A10 10 0 0 0 11 43V60H2ZM21 12V25H33A6.5 6.5 0 0 0 33 12Z'
export const monogram=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 62 62" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="${portal}"/></svg>`
export const favicon=`<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 76 76"><rect width="76" height="76" rx="13" fill="#102c29"/><path transform="translate(7 7)" fill="#f4dfb9" fill-rule="evenodd" d="${portal}"/></svg>`
export const brand=`<a class="logo" aria-label="Reckon Architecture and Construction — Home" href="/">${monogram}<span>RECKON<small>Architecture &amp; Construction</small></span></a>`
const phoneIcon='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M3 4Q3 2 5 2H8L10 8L7 10Q9 15 14 17L16 14L22 16V19Q22 22 19 22C11 22 2 13 3 4Z"/></svg>'
export function profiles(team,phones,esc){
 const visuals=[['sketch','Courtyard elevation sketched on tracing paper'],['structure','Structural frame overlooking the hills of Mirpur']]
 return `<section class="studio-team">
 <div class="team-intro">
 <div><small class="label">Our team · Mirpur, AJK</small>
 <h1>The People <i>Behind<br>the Projects.</i></h1></div>
 <p>From a sketch on tracing paper to a walk through the finished rooms, our architect and engineer work together on the decisions that shape your space.</p>
 </div>
 <div class="partners">${team.map((person,i)=>{
  const [image,alt]=person.image?[person.image,person.title]:visuals[i]||['studio','Studio design study']
  const phone=person.phone||phones[i]
  return `<article class="partner">
   <div class="role-photo"><img src="/images/${encodeURIComponent(image)}.webp" alt="${esc(alt)}">
   <div><small class="label">${esc(person.role)}</small><h2>${esc(person.title)}</h2></div></div>
   <p>${esc(person.text)}</p>
   ${phone?`<a class="line-phone" href="tel:${phone.replace(/[^+0-9]/g,'')}" aria-label="Call ${esc(person.title)}">${phoneIcon}${esc(phone)}</a>`:''}
  </article>`
 }).join('')}</div>
 </section>`
}

const modes=[
 ['gallery','Gallery','<path fill="currentColor" d="M2 2h8v8H2zm12 0h8v8h-8zM2 14h8v8H2zm12 0h8v8h-8z"/>'],
 ['list','List','<path fill="none" stroke="currentColor" stroke-width="2" d="M1 5h22M1 12h22M1 19h22"/>']
]
export function collection(projects,path,esc){
 const categories=[...new Set(projects.map(d=>d.category))]
 const statuses=[...new Set(projects.map(d=>d.status))]
 const featured=projects.find(d=>d.image==='court')||projects[0]
 return `<section class="portfolio-index">
  <div class="portfolio-lead">
    ${featured?`<img src="/images/${encodeURIComponent(featured.image)}.webp" fetchpriority="high" alt="${esc(featured.title)}">`:''}
    <div><small class="label">Project index</small><h1>Selected <i>Works.</i></h1></div>
    ${featured?`<a class="lead-story" href="${path('projects',featured)}"><span><small>${featured.concept?'AI concept':'Featured project'}</small>${esc(featured.title)}</span><span class="lead-plus" aria-hidden="true">+</span></a>`:''}
  </div>
  <div class="collection">
    <div class="browse">
     <div class="genres" role="group" aria-label="Project category">${['All',...categories].map((category,i)=>`<button data-filter="${i?esc(category):''}" aria-pressed="${!i}">${esc(category.replace('Interior Design','Interiors').replace('Exterior & Elevation','Exteriors').replace('Mosque & Religious','Religious'))}</button>`).join('')}</div>
     <div class="views" role="group" aria-label="View style">${modes.map(([id,title,svg],i)=>`<button data-mode="${id}" aria-label="${title} view" title="${title} view" aria-pressed="${!i}"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">${svg}</svg></button>`).join('')}</div>
    </div>
    <div class="index-summary"><small aria-live="polite" id="total">${projects.length} projects</small>
${statuses.length>1?`<select id="status" aria-label="Project status"><option value="">All statuses</option>${statuses.map(s=>'<option>'+esc(s)+'</option>').join('')}</select>`:''}
    ${projects.some(d=>d.concept)?'<p>AI concepts illustrate design ideas and are not built commissions.</p>':''}</div>
    <div class="works">${projects.map((d,i)=>`<a class="work" data-category="${esc(d.category)}" data-status="${esc(d.status)}" href="${path('projects',d)}">
      <div class="work-image"><img src="/images/${encodeURIComponent(d.image)}.webp" alt="" ${i>1?'loading="lazy"':''}><span>View project</span></div>
      <div class="work-copy"><small>${esc(d.category)}</small><h2>${esc(d.title)}</h2></div>
      <div class="work-meta">${esc(d.status)}${d.concept?' · AI concept':''}</div>
    </a>`).join('')}</div>
    <p id="empty" hidden>No matching projects. Try another category.</p>
  </div>
 </section>`
}
