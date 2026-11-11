import fs from 'node:fs';
import path from 'node:path';
import { pageIds, parseManuscript, sha, validateApproval } from './content-core.mjs';
const mode = process.env.JIMLAN_BUILD_MODE || 'private-review';
if (!['private-review', 'public'].includes(mode)) throw new Error('Unknown build mode');
const source = process.env.JIMLAN_CONTENT_DIR || (fs.existsSync('site-review-source') ? 'site-review-source' : '../jimlan-website-documentation');
const fixture = process.env.JIMLAN_USE_FIXTURE === '1';
if (fixture && mode === 'public') throw new Error('Fixture content cannot be published');
let pages = {}, footer = [], inputs = '';
if (fixture) {
  for (const id of pageIds) pages[id] = { id, route: id==='home'?'/':`/${id}`, title: `Preview ${id}`, description: 'Synthetic test content.', blocks: Array.from({length: id==='about-us'?35:id==='home'?19:id==='contact'?16:8}, (_,i) => ({id:`${id}-${String(i+1).padStart(2,'0')}`, kind:i===0?'h1':i===1?'h2':'paragraph',text:i===0?`Preview ${id}`:`Synthetic paragraph ${i+1}.`})) };
  footer = ['Jimlan Consulting Group', 'Synthetic test footer']; inputs = JSON.stringify(pages);
} else {
  if (!fs.existsSync(path.join(source, 'pages'))) throw new Error('Private manuscripts are not in the public repository. Set JIMLAN_CONTENT_DIR to the documentation package, or use JIMLAN_USE_FIXTURE=1 for synthetic development.');
  const seo = fs.readFileSync(path.join(source,'07-seo.md'),'utf8');
  inputs += seo;
  for (const id of pageIds) {
    const text = fs.readFileSync(path.join(source,'pages',`${id}.md`),'utf8'); inputs += text;
    const page = parseManuscript(text,id);
    // Preserve block positions but remove the designer-only form heading from every payload.
    if (id === 'contact') page.blocks = page.blocks.map(b => b.id === 'contact-08' ? {...b, kind:'paragraph', text:''} : b);
    const row = seo.split('\n').find(line => line.startsWith(`| \`${page.route}\` |`));
    const cells = row?.replace(/\\\|/g,'—').split('|').map(t=>t.trim());
    if (!cells?.[2] || !cells?.[3]) throw new Error(`Missing SEO for ${id}`);
    pages[id] = {...page, title: cells[2], description: cells[3]};
  }
  const rawFooter = fs.readFileSync(path.join(source,'shared','footer.md'),'utf8'); inputs += rawFooter;
  footer = rawFooter.replace(/^---[\s\S]*?\n---/,'').replace(/<!--[\s\S]*?-->/g,'').trim().replace(/\n\s*\n-\s/g,' • ').split(/\n\s*\n/).map(s=>s.replace(/\n/g,' '));
}
const contentHash = sha(inputs);
if (mode === 'public') {
  const approvals = JSON.parse(fs.readFileSync('review/approvals.json','utf8'));
  validateApproval(approvals, contentHash);
  // Public release implementation must be completed deliberately, not by a flag flip.
  throw new Error('Public launch is not enabled: reviewed legal pages, disclosure decisions, form delivery and final release verification are still required. Use the protected private review build.');
}
const origin = process.env.JIMLAN_SITE_ORIGIN || 'https://jimlan-consulting-group.guerakun.chatgpt.site';
if (!/^https:\/\/[a-z0-9.-]+$/.test(origin)) throw new Error('Invalid site origin');
fs.mkdirSync('src/content/generated',{recursive:true});
fs.writeFileSync('src/content/generated/site.json',JSON.stringify({mode,pages,footer,contentHash,origin},null,2));
console.log(`Prepared ${Object.keys(pages).length} pages for protected ${mode}; forms do not send.`);
