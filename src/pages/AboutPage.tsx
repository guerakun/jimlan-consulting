import type { Page } from '../content/types';
import { PageHero } from '../components/content/PageHero';
import { ContentBlocks } from '../components/content/ContentBlocks';
import { Cta } from '../components/ui/Cta';
export function AboutPage({page}: {page:Page}) {
  return <><PageHero page={page}/><div className="container about-intro"><div className="about-description"><ContentBlocks blocks={page.blocks.slice(2,5)}/></div><div className="mission-grid"><section><ContentBlocks blocks={page.blocks.slice(5,7)}/></section><section><ContentBlocks blocks={page.blocks.slice(7,9)}/></section></div></div>
  <section className="founders-section"><div className="container"><p className="eyebrow">THE PEOPLE BEHIND JIMLAN</p><h2>{page.blocks[9]?.text}</h2><div className="founders-grid"><article className="founder" id="james-bessing"><img className="founder-portrait" src="/images/james-bessing-original.png" width="1206" height="1304" loading="lazy" decoding="async" alt="James (Jim) Bessing, Founder of Jimlan Consulting Group."/><ContentBlocks blocks={page.blocks.slice(10,21)}/></article><article className="founder" id="lailani-bessing"><img className="founder-portrait" src="/images/lailani-bessing-original.jpeg" width="1060" height="1600" loading="lazy" decoding="async" alt="Lailani Bessing, Co-Founder of Jimlan Consulting Group."/><ContentBlocks blocks={page.blocks.slice(21,33)}/></article></div></div></section>
  <section className="network-section"><div className="container narrow"><ContentBlocks blocks={page.blocks.slice(33)}/><Cta/></div></section></>;
}
