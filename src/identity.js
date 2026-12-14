// Vector adaptation of the approved architectural R logo.
const portal='M108 101L88 99H67V31L59 38 57 37 44 51 48 53V67 53L55 46 56 47V99L46 100V63L36 58 23 72V104L4 109 23 106 56 102 79 101Z M34 68V102L27 103V75Z M39 2V48C48 28 65 15 83 15H90C102 15 108 25 108 38S98 55 93 55L74 56 110 101 140 104 106 67C121 61 129 49 129 34S117 2 97 2Z'
export const monogram=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 144 112" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="${portal}"/></svg>`
export const favicon=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160"><rect width="160" height="160" rx="20" fill="#102c29"/><path transform="translate(8 24)" fill="#e9d1a5" fill-rule="evenodd" d="${portal}"/></svg>`
export const brand=`<a class="logo reckon-brand" aria-label="Reckon Architecture and Construction — Home" href="/">${monogram}<span>RECKON<small>Architecture &amp; Construction</small></span></a>`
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
