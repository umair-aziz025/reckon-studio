import {test} from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import db from './content.json' with {type:'json'}
import {randomUUID} from 'node:crypto'
test('Reckon pages, content editor and form handling',async t=>{
  const dir=mkdtempSync(tmpdir()+'/reckon-')
  process.env.DATA_DIR=dir
  process.env.ADMIN_PASSWORD=randomUUID()
  delete process.env.RESEND_API_KEY
  const {server}=await import('./server.js')
  const {routes,base}=await import('./src/views.js')
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  t.after(()=>{server.close();rmSync(dir,{recursive:true})})
  const get=(path,options)=>fetch('http://127.0.0.1:'+server.address().port+path,options)
  const paths=routes(db)
  assert.equal(db.services.length,13)
  assert(paths.includes('/services/interior-design'))
  assert(paths.includes('/services/turnkey-solutions'))
  const assets=new Set()
  for(const p of paths){
    const r=await get(p)
    assert.equal(r.status,200,p)
    const html=await r.text()
    assert.match(html,/<title>.+<\/title>/)
    assert.match(html,/href="\/favicon.svg"/)
    assert.match(html,/href="\/identity.css"/)
    assert.doesNotMatch(html,/data-preview/)
    if(p==='/'){
      assert.match(html,/<h3>Finishing &amp; Handover/)
      assert.match(html,/class="detail"/)
      assert.doesNotMatch(html,/ style="/)
    }
    if(p==='/projects'){
      assert.match(html,/data-mode="list"/)
      assert.match(html,/data-filter="Interior Design"/)
    }
    if(p==='/services'){
      const links=[...html.matchAll(/href="(\/services\/[^"]+)"/g)].map(match=>match[1])
      assert.deepEqual(links.sort(),paths.filter(route=>route.startsWith('/services/')).sort())
      assert.match(html,/<details name="discipline" open>[\s\S]*?Interiors/)
    }
    if(p==='/about'){
      assert.match(html,/class="studio-arch"/)
      assert.match(html,/href="\/team">Meet our team/)
    }
    if(p==='/team'){
      const cards=[...html.matchAll(/<article class="partner">([\s\S]*?)<\/article>/g)].map(m=>m[1])
      assert.equal(cards.length,5)
      for(const person of db.team){
        const card=cards.find(c=>c.includes('<h2>'+person.title+'</h2>'))
        assert.ok(card?.includes(person.role),person.title)
        const phone={'Muhammad Zain':'+923430525164','Maqbool Ahmed':'+923116980024'}[person.title]
        assert.equal(card.match(/href="tel:([^"]+)"/)?.[1],phone)
      }
      assert.match(html,/class="partners"/)
      assert.match(html,/class="cta"/)
    }
    if(p==='/services/interior-design')assert.match(html,/Our interior design services/)
    for(const [,link] of html.matchAll(/(?:src|href)="(\/[^"]*)"/g))assets.add(link)
  }
  for(const p of [...assets,'/robots.txt','/sitemap.xml'])assert.equal((await get(p)).status,200,p)
  const styles=await (await get('/design.css')).text()
  const fontPaths=[...styles.matchAll(/url\((\/fonts\/[^)]+)\)/g)].map(m=>m[1])
  assert.ok(fontPaths.length>0)
  for(const [path,type] of [
    ...fontPaths.map(path=>[path,'font/ttf']),
    ['/favicon.svg','image/svg+xml'],['/reckon.svg','image/svg+xml'],
    ['/touch-icon.png','image/png'],['/identity.css','text/css'],
    ['/editorial.css','text/css']
  ]){
    const r=await get(path)
    assert.equal(r.status,200,path)
    assert.equal(r.headers.get('content-type').split(';')[0],type,path)
  }
  assert.equal((await get('/admin')).status,401)
  const headers={origin:base,authorization:'Basic '+Buffer.from('studio:'+process.env.ADMIN_PASSWORD).toString('base64')}
  assert.equal((await get('/admin',{headers})).status,200)
  const post=(path,body,headers)=>get(path,{method:'POST',headers,body})
  assert.equal((await post('/admin/content','{}',{...headers,origin:'https://invalid.example'})).status,403)
  assert.equal((await post('/admin/content',JSON.stringify(db),headers)).status,200)
  const form=new FormData()
  const submit=()=>post('/inquiry',form,{origin:base})
  assert.equal((await submit()).status,400)
  for(const name of ['Request','Full name','Project location','Required service','Project type','Description'])form.set(name,'Example')
  form.set('Phone / WhatsApp','0123456789')
  form.set('Email','test@example.org')
  form.set('reference',new Blob(['bad']),'invalid.pdf')
  assert.equal((await submit()).status,400)
  form.delete('reference')
  assert.equal((await submit()).status,503)
  console.log(paths.length,'pages checked')
})
