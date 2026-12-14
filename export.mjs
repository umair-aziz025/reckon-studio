import {page,routes} from './src/views.js'
import data from './content.json' with {type:'json'}
import {mkdirSync,writeFileSync} from 'node:fs'
for(const p of routes(data)){
 const dir='dist'+p
 mkdirSync(dir,{recursive:true})
 writeFileSync(dir+'/index.html',page(data,p).replace('<form id="inquiry"','<form data-preview id="inquiry"'))
}
import {cpSync} from 'node:fs'
cpSync('public','dist',{recursive:true,filter:path=>path!=='public/editor.js'})
import {favicon,monogram} from './src/identity.js'
writeFileSync('dist/favicon.svg',favicon)
writeFileSync('dist/reckon.svg',monogram.replace('currentColor','#102c29'))
