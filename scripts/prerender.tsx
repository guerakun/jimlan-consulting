import fs from 'node:fs';
import path from 'node:path';
import { renderToString } from 'react-dom/server';
import { App, content } from '../src/app/App';
import { showInsurance } from '../src/content/site-features.json';
import { routes } from '../src/app/routes';
const template=fs.readFileSync('dist/index.html','utf8');
const escape=(s:string)=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));
for (const route of [...routes,{id:'not-found',path:'/404',label:'Page not found'}]) {
  const page=content.pages[route.id as keyof typeof content.pages];
  const title=page?.title||'Page Not Found — Jimlan Consulting Group';
  const description=page?.description||'Find your way back to Jimlan Consulting Group.';
  const canonical=`${content.origin}${route.path}`;
  const meta=`<meta name="description" content="${escape(description)}"/><link rel="canonical" href="${canonical}"/><meta property="og:type" content="website"/><meta property="og:site_name" content="Jimlan Consulting Group"/><meta property="og:title" content="${escape(title)}"/><meta property="og:description" content="${escape(description)}"/><meta property="og:url" content="${canonical}"/><meta name="twitter:card" content="summary"/>`;
  const html=template.replace(/<title>.*?<\/title>/,`<title>${escape(title)}</title>`).replace('</head>',meta+'</head>').replace('<div id="root"></div>',`<div id="root">${renderToString(<App path={route.path}/>)}</div>`);
  const output=route.path==='/404'?'dist/404.html':path.join('dist',route.path,'index.html');
  fs.mkdirSync(path.dirname(output),{recursive:true});fs.writeFileSync(output,html);
}
fs.writeFileSync('dist/robots.txt','User-agent: *\nDisallow: /\n');
// Old bookmarks retain the reviewed insurance page; canonical and navigation use the new URL.
if (showInsurance) {
  fs.mkdirSync('dist/financial-insurance',{recursive:true});
  fs.copyFileSync('dist/insurance-services/index.html','dist/financial-insurance/index.html');
}
fs.writeFileSync('dist/_headers','/*\n  X-Robots-Tag: noindex, nofollow\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n');
console.log(`Prerendered ${routes.length} pages and 404. Private review is unindexed.`);
