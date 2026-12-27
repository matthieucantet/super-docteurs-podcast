import {readFileSync,writeFileSync,readdirSync} from 'node:fs'
const root='https://matthieucantet.com', live=process.env.CF_PAGES_BRANCH==='main' && process.env.SITE_PUBLIC==='oui', urls=[]
for(const file of readdirSync('dist').filter(f=>f.endsWith('.html'))){
 const path='dist/'+file, url=root+'/'+(file==='index.html'?'':file.slice(0,-5))
 let html=readFileSync(path,'utf8').replace(/href="index.html"/g,'href="/"').replace(/href="([a-z-]+)\.html"/g,'href="/$1"')
 if(live && (html.includes('à confirmer') || html.includes('Projet à valider avant publication publique')))throw Error('Compléter les mentions légales avant publication')
 if(live)html=html.replace('content="noindex"','content="index,follow"')
 const meta='<link rel="canonical" href="'+url+'"><meta property="og:url" content="'+url+'"><meta property="og:image" content="'+root+'/studio-super-docteurs.webp"><meta name="twitter:card" content="summary_large_image">'
 writeFileSync(path,html.replace('</title>','</title>'+meta))
 urls.push('<url><loc>'+url+'</loc></url>')
}
writeFileSync('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.join('')+'</urlset>')
writeFileSync('dist/robots.txt',live?'User-agent: *\nAllow: /\nSitemap: '+root+'/sitemap.xml\n':'User-agent: *\nDisallow: /\n')
