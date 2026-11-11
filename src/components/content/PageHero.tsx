import type { Page } from '../../content/types';
import { routes } from '../../app/routes';
export function PageHero({page}: {page:Page}) {
  const r=routes.find(r=>r.id===page.id)!;
  const parent=['industry-experience','data-analytics'].includes(page.id)?routes[2]:page.id==='medicare'?routes[5]:null;
  return <section className="page-hero"><div className="container"><nav className="breadcrumbs" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li>{parent&&<li><a href={parent.path}>{parent.label}</a></li>}<li aria-current="page">{r.label}</li></ol></nav>
  <p className="eyebrow">{r.division==='business'?'Business Consulting Division':r.division==='financial'?'Financial & Insurance Division':'Jimlan Consulting Group'}</p>
  <h1>{page.blocks[0].text}</h1><p className="hero-subtitle">{page.blocks[1]?.text}</p><span className="hero-rule"/></div></section>;
}
