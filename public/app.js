const $=s=>document.querySelector(s)
const all=s=>[...document.querySelectorAll(s)]
const menu=$('#menu')
function setMenu(show){
 $('nav').classList.toggle('open',show)
 menu.setAttribute('aria-expanded',show)
}
menu.onclick=()=>setMenu(menu.getAttribute('aria-expanded')!=='true')
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('nav.open')){setMenu(false);menu.focus()}})
document.addEventListener('click',e=>{if(!e.target.closest('header'))setMenu(false)})
function headerTone(){
 $('header').classList.toggle('compact',scrollY>48)
}
headerTone()
window.addEventListener('scroll',headerTone,{passive:true})
if($('.hero h1')&&'IntersectionObserver' in window){
 const heading=$('.hero h1')
 const words=new IntersectionObserver(([entry])=>{
   if(!entry.isIntersecting)heading.classList.add('out-of-view')
   else if(entry.intersectionRatio>.15)heading.classList.remove('out-of-view')
 },{threshold:[0,.16,.5,1],rootMargin:'-68px 0px 0px 0px'})
 words.observe(heading)
}
all('nav a').find(a=>a.pathname===(location.pathname.replace(/\/$/,'')||'/'))?.setAttribute('aria-current','page')
const calm=matchMedia('(prefers-reduced-motion: reduce)')
if($('#scene')){
 const slides=all('#scene img'),hero=$('.hero'),heading=hero.querySelector('h1')
 const controls=hero.querySelector('.controls'),text=hero.querySelector('.heroText')
 let at=0,touch,timer,hover=false,focused=false,inView=true
 const pad=n=>String(n).padStart(2,'0')
 function schedule(){
  clearTimeout(timer)
  if(!calm.matches&&!hover&&!focused&&inView&&!document.hidden&&slides.length>1)timer=setTimeout(()=>change(1),Number(hero.dataset.autoplay)||5000)
 }
 function change(dir){
  at=(at+dir+slides.length)%slides.length
  slides.forEach((el,i)=>{
   el.classList.toggle('current',i===at)
   el.setAttribute('aria-hidden',String(i!==at))
  })
  const slide=slides[at].dataset
  $('#number').textContent=pad(at+1)+' / '+pad(slides.length)
  $('#caption').textContent=slide.title
  $('#caption').href=slide.href
  $('.position').style.setProperty('--slide',(at*100)+'%')
  text.querySelector('.label').textContent=slide.label
  heading.querySelector('.first span').textContent=slide.lead
  heading.querySelector('.first i').textContent=slide.accent
  heading.querySelector('.second i').textContent=slide.verb
  heading.querySelector('.signature-word').textContent=slide.ending
  text.querySelector('p').textContent=slide.copy
  if(!calm.matches){
   heading.classList.add('out-of-view')
   void heading.offsetWidth
   heading.classList.remove('out-of-view')
   for(const el of [text.querySelector('.label'),text.querySelector('p')])el.animate([{opacity:0,translate:'0 8px'},{opacity:1,translate:'0 0'}],{duration:650,easing:'ease-out'})
  }
  schedule()
 }
 all('.controls [data-slide]').forEach(el=>el.onclick=()=>change(Number(el.dataset.slide)))
 controls.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hover=true;schedule()}})
 controls.addEventListener('pointerleave',()=>{hover=false;schedule()})
 hero.addEventListener('focusin',()=>{focused=!!hero.querySelector(':focus-visible');schedule()})
 hero.addEventListener('focusout',e=>{focused=!!e.relatedTarget&&hero.contains(e.relatedTarget)&&e.relatedTarget.matches(':focus-visible');schedule()})
 document.addEventListener('visibilitychange',schedule)
 calm.addEventListener?.('change',schedule)
 if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;schedule()},{threshold:.15}).observe(hero)
 hero.addEventListener('touchstart',e=>touch=e.touches[0],{passive:true})
 hero.addEventListener('touchend',e=>{
  if(!touch)return
  const dx=e.changedTouches[0].clientX-touch.clientX
  if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-touch.clientY))change(dx<0?1:-1)
  touch=null
 })
 schedule()
}

if($('.detail')){
 const details=[
  ['Lighting','Layered lighting','kitchen-entrance','A geometric linear pendant sits above the island, with recessed ceiling lights and daylight from the window. The lighting layers help define the work and dining areas.'],
  ['Cabinetry','Clean cabinet fronts','kitchen-storage','The pale, handleless-style cabinet fronts contrast with the dark worktop. The timber-toned door adds a warm note to the restrained palette.'],
  ['Island','Central island','kitchen-worktop','The curved white island surface creates a place to gather beside the kitchen worktop. Its dark base and rounded seating contrast with the linear cabinetry.']
 ]
 const popup=$('.detail')
 let index=0
 function showDetail(n){
   index=(n+details.length)%details.length
   const [category,name,photo,copy]=details[index]
   $('.detail-image img').src='/images/'+photo+'.webp'
   $('.detail-image img').alt=name
   $('.detail-body small').textContent=category+'   /   0'+(index+1)+' of 03'
   $('#roomTitle').textContent=name
   $('.detail-body p').textContent=copy
   if(!popup.open)popup.showModal()
   else if(!calm.matches)for(const el of all('.detail-image img,.detail-body'))el.animate([{opacity:.3,translate:'0 6px'},{opacity:1,translate:'0 0'}],330)
 }
 all('[data-piece]').forEach(el=>el.onclick=()=>showDetail(Number(el.dataset.piece)))
 $('.dismiss').onclick=()=>popup.close()
 all('.pager button').forEach((el,i)=>el.onclick=()=>showDetail(index+(i?1:-1)))
 popup.onkeydown=e=>{
   if(e.key==='ArrowRight')showDetail(index+1)
   if(e.key==='ArrowLeft')showDetail(index-1)
 }
 popup.onclick=e=>{
   const r=popup.getBoundingClientRect()
   if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)popup.close()
 }
}
const panes=all('.pane')
function expandPane(active){
 panes.forEach(panel=>{
  const selected=panel===active
  panel.classList.toggle('featured',selected)
  panel.querySelector('button').setAttribute('aria-expanded',selected)
  panel.querySelector('.pane-info').inert=!selected
 })
}
panes.forEach(panel=>{
 const trigger=panel.querySelector('button')
 trigger.onclick=()=>expandPane(panel)
 trigger.onkeydown=e=>{
  if(['ArrowRight','ArrowLeft','ArrowDown','ArrowUp'].includes(e.key)){
   e.preventDefault()
   const step=['ArrowRight','ArrowDown'].includes(e.key)?1:-1
   const next=panes[(panes.indexOf(panel)+step+panes.length)%panes.length]
   next.querySelector('button').focus()
   expandPane(next)
  }
 }
})
all('.projects .card>div').forEach(el=>el.onpointermove=e=>{
 const box=el.getBoundingClientRect()
 el.style.setProperty('--x',Math.max(75,Math.min(box.width-75,e.clientX-box.left))+'px')
 el.style.setProperty('--y',Math.max(33,Math.min(box.height-33,e.clientY-box.top))+'px')
})
if('IntersectionObserver' in window){
 const reveal=new IntersectionObserver(events=>events.forEach(({isIntersecting,target})=>{
  if(!isIntersecting)return
  target.classList.add('visible')
  reveal.unobserve(target)
 }),{rootMargin:'0px 0px 35px 0px'})
 all('section:not(.cta):not(.portfolio-index):not(.home-about):not(.home-portfolio) h2,.card,.row,.featurePhoto,.panes,.single .gallery,.partner,.next,.workbench,.principles,.cover,.brief').forEach(el=>{
  el.classList.add('reveal')
  reveal.observe(el)
 })
 const timeline=new IntersectionObserver(events=>events.forEach(e=>e.target.classList.toggle('active',e.isIntersecting)),{rootMargin:'-20% 0px -40%'})
 all('.process .row').forEach(el=>timeline.observe(el))
}else $('.cta')?.classList.add('visible')
if($('.gallery')){
  let current=0
  const items=all('.gallery img'),dialog=$('dialog'),large=dialog.querySelector('img'),count=dialog.querySelector('.gallery-count')
  function show(i){
    current=(i+items.length)%items.length
    large.src=items[current].src
    large.alt=items[current].alt
    if(count)count.textContent=(current+1)+' / '+items.length
    if(!dialog.open)dialog.showModal()
    else if(!calm.matches)large.animate([{opacity:.3},{opacity:1}],{duration:280,easing:'ease-out'})
  }
  all('.gallery button').forEach((el,i)=>el.onclick=()=>show(i))
  dialog.querySelectorAll('button').forEach((b,i)=>{
    b.hidden=i>0&&items.length<2
    b.onclick=()=>i?show(current+(i===1?-1:1)):dialog.close()
  })
  dialog.onkeydown=e=>{
    if(e.key==='ArrowRight'){e.preventDefault();show(current+1)}
    if(e.key==='ArrowLeft'){e.preventDefault();show(current-1)}
  }
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()})
}
if($('#inquiry'))$('#inquiry').onsubmit=async e=>{
  e.preventDefault()
  const form=e.target,btn=form.querySelector('button'),feedback=form.querySelector('[role=status]')
  if(form.hasAttribute('data-preview')){
    feedback.textContent='Preview only. No message was sent.'
    return
  }
  if(form.elements.reference?.files[0]?.size>4000000){feedback.textContent='Please choose an attachment under 4 MB.';return}
  btn.disabled=true
  feedback.textContent='Sending…'
  try{
    const r=await fetch(form.getAttribute('action'),{method:'POST',body:new FormData(form)})
    feedback.textContent=await r.text()
    if(r.ok)form.reset()
  }catch{feedback.textContent='Connection failed. Please try again or use WhatsApp.'}
  finally{btn.disabled=false}
}
const ga=document.body.dataset.ga
if(ga){
  const prefs=$('#analytics')
  prefs.hidden=false
  prefs.onclick=()=>{
    const allow=confirm('Allow Google Analytics to measure visits? Cancel turns it off.')
    localStorage.setItem('analytics',allow?'yes':'no')
    location.reload()
  }
  if(localStorage.getItem('analytics')==='yes'){
    window.dataLayer=[]
    function gtag(){window.dataLayer.push(arguments)}
    gtag('js',new Date())
    gtag('config',ga)
    const script=document.createElement('script')
    script.src='https://www.googletagmanager.com/gtag/js?id='+ga
    document.head.append(script)
  }
}

const benefits=all('.principle button')
benefits.forEach((button,i)=>{
 button.onclick=()=>{
  if(button.getAttribute('aria-expanded')==='true')return
  benefits.forEach((item,n)=>{
   const active=i===n
   item.setAttribute('aria-expanded',active)
   document.getElementById(item.getAttribute('aria-controls')).setAttribute('aria-hidden',!active)
  })
  all('.workbench .study-pair').forEach((pair,n)=>{
   pair.classList.toggle('chosen',i===n)
   pair.setAttribute('aria-hidden',i!==n)
  })
  const caption=$('.study-name')
  caption.textContent=document.getElementById(button.getAttribute('aria-controls')).dataset.caption
  if(!calm.matches)caption.animate([{opacity:0,translate:'0 5px'},{opacity:1,translate:'none'}],450)
 }
})
if('IntersectionObserver' in window){
 const footerObserver=new IntersectionObserver(([entry])=>{
  $('.wa').hidden=entry.isIntersecting
 })
 footerObserver.observe($('.studio-end'))
}

// Replay the architectural elevation from either scroll direction.
const invitation=$('.cta')
if(invitation&&'IntersectionObserver' in window){
 const drawing=invitation.querySelector('svg')
 const heading=invitation.querySelector('h2')
 const replay=new IntersectionObserver(entries=>{
  for(const entry of entries){
   if(!entry.isIntersecting)entry.target.classList.remove('playing')
   else entry.target.classList.add('playing')
  }
 },{threshold:0,rootMargin:'-70px 0px 0px 0px'})
 invitation.classList.add('motion')
 replay.observe(heading)
 replay.observe(drawing)
}
if($('.works')){
 const works=$('.works'),cards=all('.work')
 const filters=all('[data-filter]'),switches=all('[data-mode]')
 const status=$('#status')
 function render(){
   const category=$('[data-filter][aria-pressed=true]').dataset.filter
   let count=0
   for(const card of cards){
     card.hidden=!!((category&&card.dataset.category!==category)||(status?.value&&card.dataset.status!==status.value))
     if(!card.hidden){
       card.dataset.position=count%4
       if(!calm.matches)card.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:490,delay:Math.min(count,5)*55,fill:'backwards',easing:'ease-out'})
       count++
     }
   }
   works.classList.toggle('single-result',count===1)
   $('#total').textContent=count+(count===1?' project':' projects')
   $('#empty').hidden=!!count
 }
 for(const filter of filters)filter.onclick=()=>{
  filters.forEach(b=>b.setAttribute('aria-pressed',b===filter))
  render()
 }
 for(const switcher of switches)switcher.onclick=()=>{
  switches.forEach(b=>b.setAttribute('aria-pressed',b===switcher))
  works.classList.toggle('as-list',switcher.dataset.mode==='list')
  render()
 }
 if(status)status.onchange=render
 render()
}

// Keep the service illustration in step with the open discipline.
const illustrations=all('.scope-photo figure')
const topics=all('.scope-topics details')
topics.forEach((topic,index)=>{
  topic.addEventListener('toggle',()=>{
    if(!topic.open)return
    topics.forEach(other=>{if(other!==topic)other.open=false})
    illustrations.forEach((image,i)=>{
      image.classList.toggle('shown',i===index)
      image.setAttribute('aria-hidden',i!==index)
    })
  })
})


// Home editorial sequences: replay when sections return into view.
// Animate children individually so imagery, heading lines and copy can be timed.
const homeScenes=all('.home-about,.home-portfolio')
if(homeScenes.length){
 const motionNodes=all('[data-home-reveal]')
 const playScene=scene=>{
   scene.classList.add('home-motion-ready')
   scene.classList.add('home-in-view')
 }
 if(calm.matches||!('IntersectionObserver' in window)){
   homeScenes.forEach(playScene)
 }else{
   homeScenes.forEach(scene=>scene.classList.add('home-motion-ready'))
   const homeMotion=new IntersectionObserver(entries=>{
     entries.forEach(entry=>{
       const scene=entry.target
       if(entry.isIntersecting){
         scene.classList.add('home-in-view')
       }else{
         scene.classList.remove('home-in-view')
       }
     })
   },{rootMargin:'0px 0px -8% 0px',threshold:0.02})
   homeScenes.forEach(scene=>homeMotion.observe(scene))
 }
 // If reduced-motion preferences are changed while the page is open, keep content readable.
 calm.addEventListener?.('change',()=>homeScenes.forEach(scene=>scene.classList.toggle('home-in-view',calm.matches)))
}

if('IntersectionObserver' in window&&!calm.matches){
 const caseReveal=new IntersectionObserver(entries=>entries.forEach(e=>{
  if(e.isIntersecting)e.target.classList.add('case-visible')
  else e.target.classList.remove('case-visible')
 }),{threshold:0,rootMargin:'-65px 0px 0px 0px'})
 all('[data-case-reveal]').forEach(el=>{el.classList.add('case-motion');caseReveal.observe(el)})
}

