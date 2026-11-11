import raw from '../content/generated/site.json';
import type { Content } from '../content/types';
import { routeFor } from './routes';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { HomePage } from '../pages/HomePage';
import { AboutPage } from '../pages/AboutPage';
import { ContactPage } from '../pages/ContactPage';
import { ServicePage } from '../pages/ServicePage';
import { Cta } from '../components/ui/Cta';
export const content=raw as Content;
export function App({path}: {path:string}) {
  const route=routeFor(path), page=route?content.pages[route.id]:undefined;
  return <><a className="skip-link" href="#main-content">Skip to main content</a><Header path={route?.path||path}/><main id="main-content" tabIndex={-1}>{page?(page.id==='home'?<HomePage page={page}/>:page.id==='about-us'?<AboutPage page={page}/>:page.id==='contact'?<ContactPage page={page}/>:<ServicePage page={page}/>):<section className="container not-found"><p className="eyebrow">404 / PAGE NOT FOUND</p><h1>Let’s find your way.</h1><p>The page you’re looking for isn’t here.</p><div className="cta-row"><a className="button button-secondary" href="/">Return Home</a><Cta/></div></section>}</main><Footer lines={content.footer}/></>;
}
