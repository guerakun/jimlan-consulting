import { Arrow } from './Arrow';
export const ctas: Record<string,string> = {
  'Schedule a Consultation':'/contact?intent=consultation#inquiry-form',
  'Explore Business Services':'/business-consulting',
  'Explore Insurance Services':'/insurance-services',
  'Discuss Your Business Needs':'/contact?service=business-consulting#inquiry-form',
  'Discuss Your Data Analytics Needs':'/contact?service=data-analytics#inquiry-form',
  'Schedule an Insurance Consultation':'/contact?service=insurance&intent=consultation#inquiry-form',
  'Request Medicare Information':'/contact?service=medicare#inquiry-form',
};
const consultationLabels: Record<string, string> = {
  'Schedule a Consultation': 'Request a consultation',
  'Schedule an Insurance Consultation': 'Request an insurance consultation',
};
export function Cta({label='Schedule a Consultation',secondary=false}: {label?:string;secondary?:boolean}) {
  return <a className={`button ${secondary?'button-secondary':''}`} href={ctas[label] || '/contact'}>{consultationLabels[label] ?? label}<Arrow/></a>;
}
