// Responsive vector interpretation of the supplied Reckon identity.
const symbol='<path fill="#087e9d" d="M35 2C49 16 47 22 36 35C25 48 11 57 11 72L2 63C0 47 19 35 29 22C35 14 37 8 35 2Z"/><circle cx="29" cy="53" r="12" fill="#c51d20"/><path fill="#087e9d" d="M49 38C62 51 60 58 49 71C38 84 26 93 27 105L18 97C13 83 29 70 40 57C46 49 50 44 49 38Z"/>'
export const monogram=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 62 108" aria-hidden="true">${symbol}</svg>`
export const favicon=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><rect width="128" height="128" rx="20" fill="#f7f5ee"/><g transform="translate(33 10)">${symbol}</g></svg>`
export const brand=`<a class="logo reckon-brand original-brand" aria-label="Reckon Architecture and Construction — Home" href="/">${monogram}<span class="original-wordmark">RECKON<small>Architecture &amp; Construction</small><svg class="brand-swoosh" viewBox="0 0 250 90" preserveAspectRatio="none" aria-hidden="true"><path fill="#d9aa37" d="M120 3C204 -7 253 17 248 43C243 72 180 91 99 88C45 86 9 70 5 48C18 73 55 80 102 80C172 80 234 62 236 40C239 17 193 2 120 3Z"/></svg></span></a>`
export function profiles(team,esc){
 return `<section class="studio-team">
 <div class="team-intro">
 <div><small class="label">Our team · Mirpur, AJK</small>
 <h1>The People <i>Behind<br>the Projects.</i></h1></div>
 <p>Meet the people who plan your rooms, design the structure, oversee the build and share the story behind each project.</p>
 </div>
 <div class="partners">${team.map((person,i)=>{
  const image=person.image||'studio',alt=person.alt||'Studio design study'
  return `<article class="partner">
   <div class="role-photo"><img ${i>=2?'loading="lazy"':''} src="/images/${encodeURIComponent(image)}.webp" alt="${esc(alt)}">
   <div><small class="label">${esc(person.role)}</small><h2>${esc(person.title)}</h2></div></div>
   <div class="bio"><p>${esc(person.text)}</p></div>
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
 const featured=projects.find(d=>d.image==='grand-arch-villa-angle')||projects[0]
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
    ${projects.some(d=>d.concept)?'<p>AI concepts illustrate design ideas and are not built commissions.</p>':'<p>Reckon project visualizations. Images show the designs; construction status is not represented.</p>'}</div>
    <div class="works">${projects.map((d,i)=>`<a class="work" data-category="${esc(d.category)}" data-status="${esc(d.status)}" href="${path('projects',d)}">
      <div class="work-image"><img src="/images/${encodeURIComponent(d.image)}.webp" alt="" ${i>1?'loading="lazy"':''}><span>View project</span></div>
      <div class="work-copy"><small>${esc(d.category)}</small><h2>${esc(d.title)}</h2></div>
      <div class="work-meta">${esc(d.status)}${d.concept?' · AI concept':''}</div>
    </a>`).join('')}</div>
    <p id="empty" hidden>No matching projects. Try another category.</p>
  </div>
 </section>`
}

