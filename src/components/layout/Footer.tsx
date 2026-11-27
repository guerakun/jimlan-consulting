import { showInsurance } from '../../content/site-features.json';
import { routes } from '../../app/routes';
import { Wordmark } from './Header';
export function Footer({lines}: {lines:string[]}) {
  return <footer className="site-footer"><div className="container"><div className="footer-grid"><div className="footer-brand"><Wordmark/><p>Experienced Professionals.<br/>Tailored Solutions. Lasting Results.</p><a href="mailto:jimlanconsultant@outlook.com">jimlanconsultant@outlook.com</a><p className="small">Buffalo, New York</p></div>
  <nav aria-label="Business division footer"><h2>Business Consulting</h2>{routes.filter(r=>r.division==='business').map(r=><a key={r.id} href={r.path}>{r.label}</a>)}</nav>
  {showInsurance && <nav aria-label="Insurance division footer"><h2>Insurance Services</h2>{routes.filter(r=>r.division==='financial').map(r=><a key={r.id} href={r.path}>{r.label}</a>)}</nav>}
  <nav aria-label="Company footer"><h2>Our Company</h2>{routes.filter(r=>['about-us','why-jimlan','contact'].includes(r.id)).map(r=><a key={r.id} href={r.path}>{r.label}</a>)}</nav></div>
  <div className="footer-manuscript">{lines.map((line,i)=><p key={i}>{line}</p>)}</div>
  <div className="footer-bottom"><span>Private review edition</span><span>{showInsurance ? 'One brand. Two specialized divisions.' : 'Business consulting and data analytics.'}</span></div></div></footer>;
}
