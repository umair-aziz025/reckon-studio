const symbols={
 instagram:'<rect x="3" y="3" width="18" height="18" rx="5" stroke-width="1.9"/><circle cx="12" cy="12" r="4.3" stroke-width="1.9"/><circle cx="17.5" cy="6.7" r="1.15" fill="currentColor" stroke="none"/>',
 facebook:'<path fill="currentColor" stroke="none" d="M14 22v-9h3.1l.5-3.6H14V7.1c0-1.1.4-1.9 1.9-1.9H18V2.1a24 24 0 0 0-3-.2C11.9 1.9 10 3.7 10 7v2.4H7V13h3v9z"/>',
 tiktok:'<path fill="currentColor" stroke="none" d="M13.1 2h3.5c.3 2.8 1.8 4.4 4.6 4.7v3.5a9 9 0 0 1-4.6-1.4v6.7a6.6 6.6 0 1 1-7.5-6.6c.6-.1 1.1-.1 1.7 0v3.7a3 3 0 1 0 2.3 3z"/>',
 whatsapp:'<path d="M3 21l1.4-4.7a9 9 0 1 1 3.6 3.6Z"/><path fill="currentColor" stroke="none" d="M9.5 6.9c-.3-.6-1.2-.6-1.7-.2-1.6 1.5-.9 3.8 1.1 6.1 1.5 1.8 4.7 4.1 6.8 3.2 1.1-.5 1.6-2.1 1-2.4l-2.3-1.1q-.4-.2-.7.2l-.9 1a7.6 7.6 0 0 1-3.4-3.1l.9-1.3z"/>',
 pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/>',
 email:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>',
 up:'<path d="M12 20V4M5 11l7-7 7 7"/>'
}
const icon=k=>`<svg viewBox="0 0 24 24" width="21" height="21" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" fill="none" aria-hidden="true">${symbols[k]}</svg>`

export function footer({logo,links,address,contacts,mail,whatsapp}){
 const socials=[['Instagram','https://instagram.com/reckon.ak'],['Facebook','https://facebook.com/Reckon.ak'],['TikTok','https://tiktok.com/@reckon.ak'],['WhatsApp',whatsapp]]
 return `<footer id="end" class="studio-end">
  <div class="directory">
   <div class="identity">${logo}<p>We Build Your Future.</p>
    <div class="networks">${socials.map(([name,href])=>`<a href="${href}" target="_blank" rel="noopener noreferrer" aria-label="${name}" title="${name}">${icon(name.toLowerCase())}</a>`).join('')}</div>
   </div>
   <div class="sitemap"><small>Explore</small>${links}</div>
   <div class="visit"><small>Mirpur studio</small><address>${address}</address>
    <a href="https://www.google.com/maps/search/?api=1&amp;query=Quaid-e-Azam+Stadium+Mirpur+Azad+Kashmir" target="_blank" rel="noopener noreferrer">${icon('pin')} View on map</a>
   </div>
   <div class="reach"><small>Get in touch</small>
    ${[...contacts].map(([name,number])=>`<a href="tel:${number.replaceAll(' ','')}"><span>${name}</span>${number}</a>`).join('')}
    <a href="mailto:${mail}">${icon('email')}${mail}</a>
    <a href="${whatsapp}">${icon('whatsapp')}+92 311 8558168</a>
   </div>
  </div>
  <div class="fineprint">
   <div>© ${new Date().getFullYear()} Reckon Architecture &amp; Construction.<span>Portfolio images are Reckon project visualizations. Some supporting process imagery is illustrative.</span><span>Website designed &amp; developed by <a href="https://www.webpulsestudio.co.uk/" rel="nofollow">WebPulse Studio</a>.</span></div>
   <div class="policies"><a href="/privacy">Privacy policy</a><a href="/terms">Terms of use</a><button id="analytics" hidden>Analytics preferences</button></div>
   <a class="return" href="#top">Back to top ${icon('up')}</a>
  </div>
 </footer>`
}

export function reasons(items,esc){
 return `<section class="reasons" id="why-reckon">
  <div class="reason-heading"><small class="label">Why Reckon</small><h2>One team, <br><i>from sketch to site.</i></h2></div>
  <figure class="workbench">
   ${items.map((d,i)=>`<div class="study-pair ${i?'':'chosen'}" aria-hidden="${!!i}">${d.photos.map(photo=>`<div class="study-image"><img src="/images/${esc(photo.image)}.webp" loading="lazy" decoding="async" alt="${esc(photo.alt)}"><span>${esc(photo.label)}</span></div>`).join('')}</div>`).join('')}
   <figcaption><small>Illustrative process imagery</small><span aria-hidden="true"></span><small class="study-name">${esc(items[0].caption)}</small></figcaption>
  </figure>
  <div class="principles">
  ${items.map((d,i)=>`<article class="principle">
    <h3><button aria-expanded="${!i}" aria-controls="why-${i}">${esc(d.title)}<span aria-hidden="true"></span></button></h3>
    <div class="explanation" id="why-${i}" data-caption="${esc(d.caption)}" aria-hidden="${!!i}"><div><p>${esc(d.text)}</p></div></div>
  </article>`).join('')}
  </div>
 </section>`
}

export function journal(entries,esc,path,index=false){
 const heading=index?'h1':'h2'
 const story=(d,main=false)=>`<a class="${main?'cover':'brief'}" href="${path('insights',d)}">
   <div class="editorial-image"><img loading="lazy" alt="" src="/images/${encodeURIComponent(d.image)}.webp"></div>
   <div class="story-copy"><small>${esc(d.category)}</small>
    <h3>${esc(d.title)}</h3>
    ${main?'<span>Read the feature</span>':d.summary?'<p>'+esc(d.summary)+'</p>':''}
   </div></a>`
 if(!entries.length)return ''
 return `<section class="dispatch" id="journal">
 <div class="dispatch-head"><div><small class="label">Architectural insights</small>
 <${heading}>Knowledge <i>Beyond Design.</i></${heading}></div>
 ${index?'':'<a class="textlink" href="/insights">All insights</a>'}</div>
 <div class="stories">${story(entries[0],true)}
 <div class="reading-list">${entries.slice(1,4).map(d=>story(d)).join('')}</div></div>
 ${index&&entries.length>4?'<div class="archive">'+entries.slice(4).map(d=>story(d)).join('')+'</div>':''}
 </section>`
}

