import type { Page } from '../content/types';
import { ContentBlocks, anchor } from '../components/content/ContentBlocks';
import { PageHero } from '../components/content/PageHero';
import { routes } from '../app/routes';
import { Arrow } from '../components/ui/Arrow';
export function ServicePage({page}: {page:Page}) {
  const headings=page.blocks.slice(2).filter(b=>b.kind==='h2');
  const division=routes.find(r=>r.id===page.id)!.division;
  const related=routes.filter(r=>r.division===division&&r.id!==page.id&&r.division!=='brand');
  return <><PageHero page={page}/><div className="container article-layout"><aside className="article-aside"><p className="eyebrow">On this page</p><nav aria-label="Page sections">{headings.map(b=><a key={b.id} href={`#${anchor(b.text)}`}>{b.text}</a>)}</nav><span className="aside-rule"/><p className="aside-note">Experience that connects.<br/>Solutions that fit.</p></aside><article className="article-copy"><ContentBlocks blocks={page.blocks.slice(2)}/></article></div>
  {!!related.length&&<section className="related-section"><div className="container"><p className="eyebrow">Explore the division</p><div className="related-links">{related.map(r=><a key={r.id} href={r.path}>{r.label}<Arrow diagonal/></a>)}</div></div></section>}</>;
}
