import fs from 'node:fs';
import path from 'node:path';
const {pages} = JSON.parse(fs.readFileSync('src/content/generated/site.json','utf8'));
const walk=dir=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(f=>f.isDirectory()?walk(path.join(dir,f.name)):[path.join(dir,f.name)]);
for (const file of walk('dist')) {
  if (/\.(md|pdf|zip|map)$/i.test(file)||/internal|source-transcript|approvals\.json/.test(file)) throw new Error(`Private file in output: ${file}`);
  if (!/\.(html|js|json|txt|css)$/.test(file)) continue;
  const text=fs.readFileSync(file,'utf8');
  for(const forbidden of ['Pre-publication checklist for the designer','Required plan-specific and third-party marketing disclosures must be added following compliance review','Suggested Website Contact Form','INTERNAL ONLY','evidenceRef']) if(text.includes(forbidden)) throw new Error(`Internal text in output: ${file}: ${forbidden}`);
}
for(const {id,route} of Object.values(pages)) {
  const html=fs.readFileSync(path.join('dist',route,'index.html'),'utf8');
  if((html.match(/<h1(?: |>|\n)/g)||[]).length!==1) throw new Error(`H1 problem: ${id}`);
  if(!html.includes('noindex, nofollow')||!html.includes('PRIVATE WEBSITE REVIEW')) throw new Error(`Missing private review indicators: ${id}`);
}
console.log('Output verified: all enabled pages prerendered, no internal checklist/docs/source maps.');
