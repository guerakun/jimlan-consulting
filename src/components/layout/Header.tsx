import { showInsurance } from '../../content/site-features.json';
import { useRef } from 'react';
import { routes } from '../../app/routes';
import { Arrow } from '../ui/Arrow';
function MenuChevron() {
  return <svg className="menu-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>;
}
export function Wordmark() {
  return (
    <a href="/" className="wordmark" aria-label="Jimlan Consulting Group, Home">
      <img src="/images/jimlan-logo.jpeg" width="1206" height="362" alt="" />
    </a>
  );
}
export function Header({path}: {path:string}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const closeMenus = (e: React.KeyboardEvent<HTMLElement>) => {
    if(e.key==='Escape') { const detail=(e.target as HTMLElement).closest('details'); if(detail) {detail.open=false; detail.querySelector('summary')?.focus();} }
  };
  const link=(id:string)=>{const r=routes.find(r=>r.id===id)!;return <a href={r.path} aria-current={path===r.path?'page':undefined}>{r.label}</a>;};
  return <><div className="review-strip"><div className="container"><span><span className="status-dot"/>PRIVATE WEBSITE REVIEW</span><span>Content under review · Inquiry delivery not enabled</span></div></div>
  <header className="site-header"><div className="container header-inner"><Wordmark/>
    <nav className="desktop-nav" aria-label="Main navigation" onKeyDown={closeMenus}>
      {link('home')}{link('about-us')}
      <div className="nav-group" data-current-section={['/industry-experience', '/data-analytics'].includes(path) || undefined}>{link('business-consulting')}<details><summary aria-label="More Business Consulting pages"><MenuChevron/></summary><div className="nav-dropdown">{link('industry-experience')}{link('data-analytics')}</div></details></div>
      {showInsurance && <div className="nav-group" data-current-section={path === '/medicare' || undefined}>{link('financial-insurance')}<details><summary aria-label="More Insurance pages"><MenuChevron/></summary><div className="nav-dropdown">{link('medicare')}</div></details></div>}
      {link('why-jimlan')}<a href="/contact" className="header-contact" aria-current={path==='/contact'?'page':undefined}>Contact Us <Arrow diagonal/></a>
    </nav>
    <button className="menu-toggle" onClick={()=>dialog.current?.showModal()} aria-haspopup="dialog" aria-controls="mobile-navigation" aria-label="Open navigation menu"><span/> <span/></button>
  </div></header>
  <dialog id="mobile-navigation" ref={dialog} className="mobile-dialog" aria-label="Navigation menu"><div className="mobile-menu-head"><Wordmark/><button className="close-menu" onClick={()=>dialog.current?.close()} aria-label="Close navigation menu" autoFocus>×</button></div>
  <nav aria-label="Mobile navigation">{routes.map(r=><a key={r.id} href={r.path} className={['industry-experience','data-analytics','medicare'].includes(r.id)?'nested-link':''} aria-current={path===r.path?'page':undefined}>{r.label}<Arrow/></a>)}</nav>
  <p className="small">{showInsurance ? 'One group. Two specialized divisions.' : 'Business consulting and data analytics.'}</p></dialog></>;
}
