export const signature=`<span class="signature"><span class="signature-word">Excellence.</span><svg aria-hidden="true" viewBox="0 0 430 36"><path pathLength="1" d="M6 29 Q140 -2 415 10 Q298 8 192 24" stroke="currentColor" stroke-width="1.9" fill="none" stroke-linecap="round"/></svg></span>`
export function hero(projects,path,esc){
 const featured=[projects[1],projects[0],projects[2],projects[4]].filter(Boolean)
 if(!featured.length)return ''
 const count=String(featured.length).padStart(2,'0')
 const messages=[
 ['Architecture / Interiors / Construction','Designing','Spaces.','Building','Excellence.','From house design and interiors to structural engineering and construction, our Mirpur, AJK studio shapes spaces around your vision.'],
 ['Interior design','Thoughtful','Interiors.','Everyday','Comfort.','Discover considered layouts, refined materials and lighting that make everyday living feel effortless.'],
 ['Contemporary architecture','Modern','Forms.','Timeless','Character.','Thoughtful residential architecture brings proportion, material and light together to create a distinctive home.'],
 ['Classical architecture','Classical','Lines.','Lasting','Elegance.','Balanced proportions and enduring details give each residential design its own unmistakable character.']
 ]
 return `<div class="hero" aria-label="Featured Reckon projects" data-autoplay="5000">
<div id="scene">
${featured.map((d,i)=>{
 const [label,lead,accent,verb,ending,copy]=messages[i]
 return `<img class="${i?'':'current'}" src="/images/${encodeURIComponent(d.image)}.webp" alt="${esc(d.title)} – Reckon design visualization" data-title="${esc(d.title)}" data-href="${path('projects',d)}" data-label="${esc(label)}" data-lead="${esc(lead)}" data-accent="${esc(accent)}" data-verb="${esc(verb)}" data-ending="${esc(ending)}" data-copy="${esc(copy)}" aria-hidden="${!!i}" ${i?'decoding="async"':'fetchpriority="high"'}>`
}).join('')}
</div>
<div class="heroText"><small class="label">Architecture / Interiors / Construction</small>
<h1><span class="first"><span>Designing</span> <i>Spaces.</i></span> <span class="second"><i>Building</i> ${signature}</span></h1>
<p>From house design and interiors to structural engineering and construction, our Mirpur, AJK studio shapes spaces around your vision.</p>
<div class="actions"><a class="btn" href="#work">Explore Our Projects</a><a href="/consultation">Book a Consultation</a></div></div>
<div class="controls" aria-label="Featured project controls">
<button data-slide="-1" aria-label="Previous image">←</button><button data-slide="1" aria-label="Next image">→</button>
<small id="number">01 / ${count}</small><span class="position"></span>
<a id="caption" href="${path('projects',featured[0])}">${esc(featured[0].title)}</a></div></div>`
}

export const interiors=`<section class="interiors"><div>
<small class="label">Interior design</small><h2>A room, <i>in detail.</i></h2>
<p>Explore a Reckon kitchen design. Select a detail to see how lighting, cabinetry and the central island shape the space.</p>
<div class="choices">${['Lighting','Cabinetry','Island'].map((title,i)=>`<button aria-haspopup="dialog" data-piece="${i}"><img loading="lazy" alt="" src="/images/${['kitchen-entrance','kitchen-storage','kitchen-worktop'][i]}.webp">${title}</button>`).join('')}</div>
<a class="textlink" href="/services/interior-design">Explore interior design</a></div>
<div class="featurePhoto"><img loading="lazy" src="/images/kitchen-island.webp" alt="Reckon White Kitchen with integrated ceiling lighting and central island">
${['Linear ceiling lighting','Full-height cabinetry','Sculptural island'].map((name,i)=>`<button aria-haspopup="dialog" data-piece="${i}" aria-label="${name}"></button>`).join('')}
<small>White Kitchen · Reckon project</small></div>
<dialog class="detail" aria-labelledby="roomTitle">
<button class="dismiss" aria-label="Close detail" autofocus>×</button>
<div class="detail-image"><img alt=""></div>
<div class="detail-body" aria-live="polite"><small></small><h3 id="roomTitle"></h3><p></p></div>
<div class="pager"><button aria-label="Previous detail">←</button><a href="/projects/white-kitchen">View White Kitchen</a><button aria-label="Next detail">→</button></div>
</dialog></section>`

export function expertise(services,link,escape){
 const panels=[
 [4,'kitchen-island','Interiors','From the furniture plan to the colour of the evening light, we shape each room around your routines.'],
 [0,'grand-arch-villa-angle','Architecture','We study the sun, the street and the views to find a plan that feels right on your plot.'],
 [7,'geometric-residence-angle','3D Visualisation','Walk through a proposed space and compare layouts and finishes before work begins.'],
 [6,'build','Engineering','We coordinate the structural frame with the openings and spans that give a room its character.'],
 [8,'structure','Construction','Our site team coordinates trades, materials and finishing work through to handover.'],
 [9,'site','Supervision','We check work against the drawings and discuss decisions with you as the build progresses.']
 ]
 return `<section class="expertise">
 <div class="expert-head"><div><small class="label">Our expertise</small><h2>Inside <i>and out.</i></h2></div><a class="textlink" href="/services">Explore all services</a></div>
 <div class="panes">${panels.map(([key,image,name,description],i)=>{
 const d=services[key]
 if(!d)return ''
 return `<article class="pane${i===0?' featured':''}"><img loading="lazy" alt="" src="/images/${image}.webp">
 <button aria-expanded="${i===0}" aria-controls="service-${i}" aria-label="${name}"><span>${name}</span><i aria-hidden="true"></i></button>
 <div class="pane-info" id="service-${i}" ${i?'inert':''}><h3>${name}</h3><p>${description}</p><a href="${link('services',d)}">Explore ${escape(d.title)}</a></div></article>`
 }).join('')}</div></section>`
}

export const outline=`<svg class="gold-elevation" viewBox="0 0 640 260" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true"><defs><linearGradient id="elevation-gold" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#8b6528"/><stop offset=".48" stop-color="#c49a4e"/><stop offset="1" stop-color="#96702f"/></linearGradient></defs>
<path pathLength="1" d="M0 234H630M35 240V115H231V44H510V234M210 37H530V48H210ZM400 48V234M410 234V130a43 43 0 0 1 86 0v104M453 87V60M233 110h163V58H233M38 120h358v13H38ZM57 234v-64a28 28 0 0 1 56 0v64M132 234v-64a28 28 0 0 1 56 0v64M206 234v-64a28 28 0 0 1 56 0v64M280 234v-64a28 28 0 0 1 56 0v64M350 133v101M510 140h80v94M530 234v-80h48v80"/>
<path stroke-dasharray="3 5" d="M12 85H620M22 199H608M308 5V256M455 9V259M205 26V253"/>
${Array.from({length:24},(_,i)=>'<path pathLength="1" class="gold-slat" d="M'+(240+i*6.4)+' 58v52"/>').join('')}</svg>`

