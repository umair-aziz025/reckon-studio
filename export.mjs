// Canonical production origin for all statically exported pages and SEO files.
// Explicitly set this to prevent a stale Vercel ORIGIN override from generating incorrect URLs.
process.env.ORIGIN = 'https://www.reckonak.com'
const {page,routes}=await import('./src/views.js')
import data from './content.json' with {type:'json'}
import {mkdirSync,writeFileSync} from 'node:fs'
for(const p of routes(data)){
 const dir='dist'+p
 mkdirSync(dir,{recursive:true})
 writeFileSync(dir+'/index.html',page(data,p).replace('action="/inquiry"','action="/api/inquiry"'))
}
import {cpSync} from 'node:fs'
cpSync('public','dist',{recursive:true,filter:path=>path!=='public/editor.js'})
import {favicon,monogram} from './src/identity.js'
writeFileSync('dist/favicon.svg',favicon)
writeFileSync('dist/reckon.svg',monogram.replace('currentColor','#102c29'))

// Publish crawlable URLs for Search Console. Keep canonical URLs and sitemap in sync.
const origin=new URL(process.env.ORIGIN).origin;
const xmlEscape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const allRoutes=routes(data);
const sitemap='<?xml version="1.0" encoding="UTF-8"?>\n'+
 '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+
 allRoutes.map(p=>'  <url><loc>'+xmlEscape(origin+(p==='/'?'/':p))+'</loc></url>').join('\n')+
 '\n</urlset>\n';
writeFileSync('dist/sitemap.xml',sitemap);
writeFileSync('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n');
