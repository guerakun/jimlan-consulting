import type { Page } from '../content/types';
import { PageHero } from '../components/content/PageHero';
import { InquiryForm } from '../components/forms/InquiryForm';
import { Arrow } from '../components/ui/Arrow';
export function ContactPage({page}: {page:Page}) {
  const text=(n:number)=>page.blocks[n-1]?.text||'';
  return <><PageHero page={page}/><div className="container contact-layout"><InquiryForm warning={text(16)}/><aside className="contact-intro"><p className="contact-lead">{text(3)}</p><div className="contact-details"><h2>{text(4)}</h2><p>{text(5)}</p><a className="email-link" href="mailto:jimlanconsultant@outlook.com">jimlanconsultant@outlook.com<Arrow diagonal/></a><p>{text(7)}</p></div><div className="contact-decoration" aria-hidden="true"><span>J</span><i/></div></aside></div></>;
}
