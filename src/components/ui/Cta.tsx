import { Arrow } from './Arrow';
export const ctas: Record<string,string> = {
  'Schedule a Consultation':'/contact?intent=consultation#inquiry-form',
  'Explore Business Services':'/business-consulting',
  'Explore Financial & Insurance Services':'/financial-insurance',
  'Discuss Your Business Needs':'/contact?service=business-consulting#inquiry-form',
  'Discuss Your Data Analytics Needs':'/contact?service=data-analytics#inquiry-form',
  'Schedule an Insurance Consultation':'/contact?service=financial-insurance&intent=consultation#inquiry-form',
  'Request Medicare Information':'/contact?service=medicare#inquiry-form',
};
export function Cta({label='Schedule a Consultation',secondary=false}: {label?:string;secondary?:boolean}) {
  return <a className={`button ${secondary?'button-secondary':''}`} href={ctas[label] || '/contact'}>{label}<Arrow/></a>;
}
