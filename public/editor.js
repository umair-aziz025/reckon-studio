const db=await (await fetch('/admin/content')).json()
const templates={
 projects:{title:'',category:'Residential',text:'',image:'',location:'',area:'',scope:'',style:'',materials:'',credit:'Designed by Reckon',status:'Proposed',concept:false,gallery:[],video:''},
 services:{title:'',text:'',image:''},
 team:{title:'',role:'',text:'',image:''},
 insights:{title:'',category:'',text:'',image:'',video:''},
 reviews:{title:'',text:''}
}
const $=s=>document.querySelector(s),menu=$('select'),feedback=$('[role=status]')
for(const key of Object.keys(templates))menu.add(new Option(key,key))
function add(parent,tag,text=''){
 const node=document.createElement(tag)
 node.textContent=text
 parent.append(node)
 return node
}
function render(){
 const root=$('#entries'),items=db[menu.value]
 root.replaceChildren()
 items.forEach((d,i)=>{
   const entry=add(root,'details')
   const summary=add(entry,'summary',d.title||'New entry')
   entry.open=!d.title
   for(const [key,value] of Object.entries({...templates[menu.value],...d})){
     const label=add(entry,'label',key==='title'?'Title / name':key==='concept'?'Illustrative AI concept':key==='gallery'?'Gallery IDs, comma separated':key)
     const input=add(label,key==='text'?'textarea':key==='status'?'select':'input')
     if(key==='status')for(const x of ['Proposed','Under construction','Completed'])input.add(new Option(x,x))
     if(key==='text')input.rows=6
     if(key==='concept'){input.type='checkbox';input.checked=value}
     else input.value=value
     input.oninput=()=>{
       d[key]=key==='gallery'?input.value.split(',').map(x=>x.trim()).filter(Boolean):key==='concept'?input.checked:input.value
       if(key==='title')summary.textContent=input.value
       feedback.textContent='Unsaved changes'
     }
     if(['gallery','image'].includes(key)){
       const upload=add(entry,'input')
       upload.type='file'
       upload.accept='image/jpeg,image/png,image/webp'
       upload.onchange=async()=>{
         if(!upload.files.length)return
         feedback.textContent='Uploading…'
         const r=await fetch('/admin/media',{method:'POST',body:upload.files[0]})
         if(!r.ok){feedback.textContent=await r.text();return}
         input.value=(key==='gallery'&&input.value?input.value+',':'')+await r.text()
         input.oninput()
       }
     }
   }
   add(entry,'button','Remove entry').onclick=()=>{if(confirm('Remove from draft?')){items.splice(i,1);render()}}
 })
}
menu.onchange=render
$('#add').onclick=()=>{db[menu.value].unshift(structuredClone(templates[menu.value]));render()}
$('#save').onclick=async()=>{
 try{
 const r=await fetch('/admin/content',{method:'POST',body:JSON.stringify(db)})
 feedback.textContent=r.ok?'Published':await r.text()
 }catch{feedback.textContent='Save failed. Check connection.'}
}
render()
