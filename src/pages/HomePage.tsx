import { useEffect, useRef } from 'react';
import { showInsurance } from '../content/site-features.json';
import type { Page } from '../content/types';
import { HomeTestimonials } from '../components/content/HomeTestimonials';
import { Cta } from '../components/ui/Cta';
import { Arrow } from '../components/ui/Arrow';

const businessServices = [
  { title: 'Sales, operations & business growth', description: 'Practical support for sales development, supply chain, procurement, and operational improvement.' },
  { title: 'Data analytics & business intelligence', description: 'Turn business data into meaningful insight to support planning and informed decisions.' },
  { title: 'Specialized industry experience', description: 'Explore experience in pharmaceuticals, healthcare, industrial operations, and cooling for AI data centers.' },
];
const insuranceServices = [
  { title: 'Insurance education & protection', description: 'Understand insurance needs, coverage options, policy terms, and family protection.' },
  { title: 'Annuities & retirement protection', description: 'Understand protection needs and retirement options through appropriately licensed and authorized insurance professionals.' },
  { title: 'Medicare education & guidance', description: 'Explore Medicare education and coverage guidance, subject to applicable certification, carrier appointment, and authorization requirements.' },
];
function ServiceCards({services}: {services: typeof businessServices}) {
  return <div className="service-tiles">{services.map(service=><article className="service-tile" key={service.title}><h3>{service.title}</h3><p>{service.description}</p></article>)}</div>;
}

export function HomePage({page}: {page:Page}) {
  const root = useRef<HTMLDivElement>(null);
  const text=(n:number)=>page.blocks[n-1]?.text||'';
  const emphasizedPhrase = 'the right expertise';
  const statement = text(6).split(` ${emphasizedPhrase} `);
  const statementParts = statement.length === 2 ? [statement[0], emphasizedPhrase, statement[1]] : statement;
  useEffect(() => {
    const element = root.current;
    if (!element || !('IntersectionObserver' in window)) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let observer: IntersectionObserver | undefined;
    const wordAnimations: Animation[] = [];
    const configure = () => {
      observer?.disconnect();
      wordAnimations.splice(0).forEach(animation => animation.cancel());
      if (reduced.matches) return;
      observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          const section = entry.target;
          section.classList.add('reveal-visible');
          section.querySelectorAll('.statement-word').forEach((word, index) => {
            wordAnimations.push(word.animate(
              [{ opacity: 0.86, transform: 'translateY(4px)' }, { opacity: 1, transform: 'none' }],
              { delay: index * 28, duration: 500, easing: 'cubic-bezier(.22,1,.36,1)' },
            ));
          });
          observer?.unobserve(section);
        });
      }, { rootMargin: '0px 0px -8% 0px' });
      element.querySelectorAll<HTMLElement>('[data-reveal]:not(.reveal-visible)').forEach(node => {
        if (node.getBoundingClientRect().top > window.innerHeight) {
          observer?.observe(node);
        }
      });
    };
    configure();
    reduced.addEventListener('change',configure);
    return () => {
      observer?.disconnect();
      wordAnimations.forEach(animation => animation.cancel());
      reduced.removeEventListener('change', configure);
    };
  },[]);
  return <div className="landing-page" ref={root}>
    <section className="photo-hero" aria-labelledby="home-title">
      <div className="container photo-hero-content">
        <p className="eyebrow">Jimlan Consulting Group · Buffalo, New York</p>
        <h1 id="home-title">Business growth and <span>{showInsurance ? 'insurance protection' : 'operational excellence'}</span></h1>
        <p className="photo-hero-subtitle">{showInsurance ? 'Get practical help improving operations or making informed decisions about insurance coverage for yourself and your family.' : 'Get practical help improving operations, developing your business, and turning data into useful insights.'}</p>
        <Cta/>
      </div>
      <figure className="hero-photo-frame">
        <img className="photo-hero-image" src="/images/jimlan-founders-buffalo-banner-v1.png" width="1672" height="941" fetchPriority="high" alt="Jimlan founders James and Lailani Bessing in Buffalo Bills attire at the Buffalo waterfront."/>
      </figure>
      <div className="photo-hero-shade" aria-hidden="true"/>
    </section>

    {showInsurance && <nav className="division-bridge container" aria-label="Our two service divisions">
      <a href="#business"><span><small>For businesses</small><strong>Business Consulting</strong></span><Arrow diagonal/></a>
      <a href="#insurance"><span><small>For individuals and families</small><strong>Insurance Services</strong></span><Arrow diagonal/></a>
    </nav>}

    <section className="business-section" id="our-divisions" aria-labelledby="division-title">
      <div className="container">
        <div className="editorial-row" id="business">
          <div className="editorial-copy" data-reveal><p className="eyebrow">Business Consulting</p><h2 id="division-title">Grow your business. Improve your operations.</h2><p>{text(10)}</p><a className="text-link" href="/business-consulting">Explore business consulting <Arrow/></a></div>
          <div className="business-collage" data-reveal>
            <figure className="editorial-photo business-photo"><img className="parallax-image" src="/images/jimlan-founders-business-consulting-v1.png" width="1448" height="1086" loading="lazy" decoding="async" alt="AI-generated scene of founders James and Lailani Bessing reviewing operations plans in an industrial workspace, based on their photographs."/></figure>
            <figure className="editorial-photo industry-photo"><img className="parallax-image" src="/images/industry-editorial-v1.webp" width="1122" height="1402" loading="lazy" decoding="async" alt="Illustrative data center cooling infrastructure."/><figcaption>Industry perspective.</figcaption></figure>
          </div>
        </div>
        <ServiceCards services={businessServices}/>
      </div>
    </section>

    {showInsurance && <section className="financial-section" id="insurance" aria-labelledby="financial-title"><span id="financial" aria-hidden="true"/><div className="container">
      <div className="editorial-row financial-row">
        <div className="editorial-copy" data-reveal><p className="eyebrow">Insurance Services</p><h2 id="financial-title">Choose coverage that fits your priorities</h2><p>{text(12)}</p><a className="text-link" href="/insurance-services">Explore insurance services <Arrow/></a></div>
        <figure className="editorial-photo family-photo" data-reveal><img className="parallax-image" src="/images/jimlan-founders-financial-insurance-v1.png" width="1122" height="1402" loading="lazy" decoding="async" alt="AI-generated scene of founders James and Lailani Bessing sharing a relaxed conversation over tea at home, based on their photographs."/><figcaption>Personal attention, at every stage.</figcaption></figure>
      </div>
      <ServiceCards services={insuranceServices}/>
    </div></section>}

    <section className="landing-introduction container" data-reveal aria-labelledby="statement-title">
      <h2 className="statement-heading" id="statement-title">{statementParts.map(part => <span className={part === emphasizedPhrase ? 'statement-accent' : undefined} key={part}>{part.split(' ').map((word, index) => <span key={index}><span className="statement-word">{word}</span>{' '}</span>)}</span>)}</h2>
      <p className="introduction-detail">{text(4)}</p>
    </section>

    <section className="landing-people container">
      <div className="people-heading" data-reveal><h2>Personal attention. Professional depth.</h2><div className="founder-signature"><p>James Bessing <span>Founder</span></p><p>Lailani Bessing <span>Co-Founder</span></p></div><a className="text-link" href="/about-us">Meet the people behind Jimlan <Arrow/></a></div>
      <div className="people-copy" data-reveal><p>{text(5)}</p><p>{text(7)}</p></div>
    </section>

    <section className="landing-difference container" data-reveal><h2>Why clients choose Jimlan</h2><ul className="landing-principles">{[14,15,16,17].map(n=><li key={n}>{text(n)}</li>)}</ul></section>

    <HomeTestimonials/>

    <section className="landing-close" aria-labelledby="closing-title">
      <div className="closing-image"><img className="parallax-image" src="/images/waterfront-editorial-v1.webp" width="1672" height="941" loading="lazy" decoding="async" alt="Illustrative Buffalo waterfront skyline at blue hour."/></div>
      <div className="container closing-content" data-reveal><h2 id="closing-title">Let’s start with <span>your goals.</span></h2><p>Tell us what you’d like help with and which service you’re interested in. An appointment is confirmed separately.</p><Cta/></div>
    </section>
    <p className="imagery-note">{showInsurance ? 'The banner and both service division images' : 'The banner and Business Consulting image'} are AI-generated scenes based on photographs of Jimlan founders James and Lailani Bessing. Other images illustrate our service themes.</p>
  </div>;
}
