const $=s=>document.querySelector(s)
const all=s=>[...document.querySelectorAll(s)]
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'))
all('nav a').find(a=>a.pathname===location.pathname)?.setAttribute('aria-current','page')
if($('#scene')){
  const slides=[['court','Olive Court'],['room','The Garden Room'],['brick','Brick Crescent']]
  let index=0
  all('.controls button').forEach((b,i)=>b.onclick=()=>{
    index=(index+(i?1:2))%3
    const [id,name]=slides[index]
    $('#scene').src='/images/'+id+'.webp'
    $('#scene').alt=name
    $('#caption').textContent=name+'　 /　 AI concept'
    $('#number').textContent='0'+(index+1)+'　 /　 03'
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches)$('#scene').animate([{opacity:.55},{opacity:1}],450)
  })
}
all('.filters select').forEach(el=>el.onchange=()=>{
  for(const card of all('.card'))card.hidden=all('.filters select').some(s=>s.value&&card.dataset[s.id]!==s.value)
  $('#empty').hidden=!!$('.card:not([hidden])')
})
if($('dialog')){
  let current=0
  const items=all('.gallery img')
  function show(i){
    current=(i+items.length)%items.length
    $('dialog img').src=items[current].src
    $('dialog').showModal()
  }
  all('.gallery button').forEach((el,i)=>el.onclick=()=>show(i))
  all('dialog button').forEach((b,i)=>{
    b.hidden=i>0&&items.length<2
    b.onclick=()=>i?show(current+(i===1?-1:1)):$('dialog').close()
  })
  $('dialog').onkeydown=e=>{
    if(e.key==='ArrowRight')show(current+1)
    if(e.key==='ArrowLeft')show(current-1)
  }
}
if($('#inquiry'))$('#inquiry').onsubmit=async e=>{
  e.preventDefault()
  const form=e.target,btn=$('form button'),feedback=$('[role=status]')
  btn.disabled=true
  feedback.textContent='Sending…'
  try{
    const r=await fetch('/inquiry',{method:'POST',body:new FormData(form)})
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
