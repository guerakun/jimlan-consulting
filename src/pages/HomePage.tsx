import { showInsurance } from '../content/site-features.json';
import { useEffect, useRef } from 'react';
import type { Page } from '../content/types';
import { HomeTestimonials } from '../components/content/HomeTestimonials';
import { Cta } from '../components/ui/Cta';
import { Arrow } from '../components/ui/Arrow';

const businessServices = [
  { title: 'Sales, operations & business growth', description: 'Practical support for sales development, supply chain, procurement, and operational improvement.' },
  { title: 'Data analytics & business intelligence', description: 'Turn business data into meaningful insight to support planning and informed decisions.' },
  { title: 'Specialized industry experience', description: 'Explore experience in pharmaceutical and healthcare industries, industrial operations, and AI data-center cooling.' },
];
const financialServices = [
  { title: 'Insurance education & protection', description: 'Understand insurance needs, coverage options, policy terms, and family protection.' },
  { title: 'Annuities & retirement protection', description: 'Understand protection needs and insurance-based retirement options through appropriately licensed and authorized professionals.' },
  { title: 'Medicare education & guidance', description: 'Explore Medicare education and coverage guidance, subject to applicable certification, carrier appointment, and authorization requirements.' },
];
function ServiceCards({services}: {services: typeof businessServices}) {
  return <div className="service-tiles">{services.map(service=><article className="service-tile" key={service.title}><h3>{service.title}</h3><p>{service.description}</p></article>)}</div>;
}

export function HomePage({page}: {page:Page}) {
  const root = useRef<HTMLDivElement>(null);
  const text=(n:number)=>page.blocks[n-1]?.text||'';
  useEffect(() => {
    const element = root.current;
    if (!element || !('IntersectionObserver' in window)) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let observer: IntersectionObserver | undefined;
    const configure = () => {
      observer?.disconnect();
      element.querySelectorAll('.reveal-pending').forEach(node=>node.classList.remove('reveal-pending'));
      if (reduced.matches) return;
      observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('reveal-pending');
            observer?.unobserve(entry.target);
          }
        });
      }, {threshold: 0.08});
      element.querySelectorAll<HTMLElement>('[data-reveal]').forEach(node => {
        // Never hide content already on screen, including direct anchor landings.
        if (node.getBoundingClientRect().top > window.innerHeight) {
          node.classList.add('reveal-pending');
          observer?.observe(node);
        }
      });
    };
    configure();
    reduced.addEventListener('change',configure);
    return () => {observer?.disconnect();reduced.removeEventListener('change',configure);};
  },[]);
  return <div className="landing-page" ref={root}>
    <section className="photo-hero" aria-labelledby="home-title">
      <div className="hero-photo-frame"><img className="photo-hero-image" src="/images/jimlan-founders-buffalo-banner-v1.png" width="1672" height="941" fetchPriority="high" alt="AI-generated portrait of founders James Bessing and Lailani Bessing in Buffalo Bills attire at the Buffalo waterfront, based on their photographs."/></div>
      <div className="photo-hero-shade"/>
      <div className="container photo-hero-content">
        <p className="eyebrow">JIMLAN CONSULTING GROUP · BUFFALO, NEW YORK</p>
        <h1 id="home-title">Experienced<br/>Professionals.<br/><span>Tailored Solutions.</span><br/>Lasting Results.</h1>
        <p className="photo-hero-subtitle">{text(3)}</p>
        <Cta/>
      </div>
      <a className="hero-scroll" href="#our-divisions"><span>Explore our expertise</span><span aria-hidden="true">↓</span></a>
      <p className="photo-credit">AI-generated portrait · Jimlan founders</p>
    </section>

    {showInsurance && <nav className="division-bridge container" aria-label="Our two service divisions">
      <a href="#business"><span><small>FOR YOUR BUSINESS</small><strong>Business Consulting</strong></span><Arrow diagonal/></a>
      <a href="#insurance"><span><small>FOR YOUR LIFE & FUTURE</small><strong>Insurance Services</strong></span><Arrow diagonal/></a>
    </nav>}

    <section className="landing-introduction container" data-reveal>
      <p className="eyebrow">ONE GROUP. DIVERSE EXPERTISE.</p>
      <h2 className="statement-heading">Our greatest strength is connecting <span>the right expertise</span> with your unique needs.</h2>
      <div className="introduction-detail"><p>{text(4)}</p><a className="text-link" href="/about-us">Get to know Jimlan <Arrow/></a></div>
    </section>

    <section className="business-section" id="our-divisions" aria-labelledby="division-title">
      <div className="container">
        <div className="division-heading" data-reveal><p className="eyebrow">EXPERTISE THAT FITS YOUR NEEDS</p><h2 id="division-title">{text(8)}</h2></div>
        <div className="editorial-row" id="business">
          <div className="business-collage" data-reveal>
            <figure className="editorial-photo business-photo"><img className="parallax-image" src="/images/jimlan-founders-business-consulting-v1.png" width="1448" height="1086" loading="lazy" decoding="async" alt="AI-generated scene of founders James and Lailani Bessing reviewing operations plans in an industrial workspace, based on their photographs."/></figure>
            <figure className="editorial-photo industry-photo"><img className="parallax-image" src="/images/industry-editorial-v1.webp" width="1122" height="1402" loading="lazy" decoding="async" alt="Illustrative data center cooling infrastructure."/><figcaption>Industry perspective.</figcaption></figure>
          </div>
          <div className="editorial-copy" data-reveal><p className="eyebrow">BUSINESS CONSULTING</p><h2>Business growth.<br/>Operational excellence.</h2><p>{text(10)}</p><p className="division-note">From business development to the details of daily operations.</p></div>
        </div>
        <ServiceCards services={businessServices}/>
      </div>
    </section>

    {showInsurance && <section className="financial-section" id="insurance" aria-labelledby="financial-title"><span id="financial" aria-hidden="true"/><div className="container">
      <div className="editorial-row financial-row">
        <div className="editorial-copy" data-reveal><p className="eyebrow">INSURANCE SERVICES</p><h2 id="financial-title">Your life.<br/>Your priorities.<br/><span>Your next chapter.</span></h2><p>{text(12)}</p></div>
        <figure className="editorial-photo family-photo" data-reveal><img className="parallax-image" src="/images/jimlan-founders-financial-insurance-v1.png" width="1122" height="1402" loading="lazy" decoding="async" alt="AI-generated scene of founders James and Lailani Bessing sharing a relaxed conversation over tea at home, based on their photographs."/><figcaption>Personal attention, at every stage.</figcaption></figure>
      </div>
      <ServiceCards services={financialServices}/>
    </div></section>}

    <section className="landing-people container">
      <div className="people-heading" data-reveal><p className="eyebrow">THE PEOPLE BEHIND THE PERSPECTIVE</p><h2>Personal attention.<br/>Professional depth.</h2><div className="founder-signature"><p>James Bessing <span>Founder</span></p><p>Lailani Bessing <span>Co-Founder</span></p></div><a className="text-link" href="/about-us">Meet the people behind Jimlan <Arrow/></a></div>
      <div className="people-copy" data-reveal><p>{text(5)}</p><p>{text(7)}</p></div>
    </section>

    <section className="landing-difference container" data-reveal><p className="eyebrow">OUR COMMITMENT TO YOU</p><h2>{text(13)}</h2><div className="landing-principles">{[14,15,16,17].map(n=><p key={n}><span aria-hidden="true">✦</span>{text(n)}</p>)}</div></section>

    <HomeTestimonials/>

    <section className="landing-close" aria-labelledby="closing-title">
      <div className="closing-image"><img className="parallax-image" src="/images/waterfront-editorial-v1.webp" width="1672" height="941" loading="lazy" decoding="async" alt="Illustrative Buffalo waterfront skyline at blue hour."/></div>
      <div className="container closing-content" data-reveal><p className="eyebrow">LET’S START WITH YOUR GOALS</p><h2 id="closing-title">Your Goals.<br/>Our Expertise.<br/><span>Shared Success.</span></h2><Cta/></div>
      <p className="closing-location">BUFFALO, NEW YORK</p>
    </section>
    <p className="imagery-note">{showInsurance ? 'The banner and both service division images' : 'The banner and Business Consulting image'} are AI-generated scenes based on photographs of Jimlan founders James and Lailani Bessing. Other images illustrate our service themes.</p>
  </div>;
}
