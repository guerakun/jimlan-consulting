import { showInsurance } from '../content/site-features.json';
const allServices = [
  {value:'business-consulting',label:'Business Consulting',workflow:'business'},
  {value:'data-analytics',label:'Data Analytics',workflow:'business'},
  {value:'insurance',label:'Insurance Services',workflow:'financial'},
  {value:'medicare',label:'Medicare',workflow:'medicare'},
  {value:'other',label:'Other',workflow:'general'},
] as const;
export const services = allServices.filter(service => showInsurance || (service.workflow !== 'financial' && service.workflow !== 'medicare'));
export type Inquiry = { fullName:string; organization:string; email:string; phone:string; service:string; message:string };
export type Errors = Partial<Record<keyof Inquiry,string>>;
export const emptyInquiry:Inquiry = {fullName:'',organization:'',email:'',phone:'',service:'',message:''};
export function queryIntent(search:string) {
  const p=new URLSearchParams(search), values=p.getAll('service');
  const selected=values[0]==='financial-insurance'?'insurance':values[0];
  return {service:values.length===1&&services.some(s=>s.value===selected)?selected:'',consultation:p.getAll('intent').length===1&&p.get('intent')==='consultation'};
}
export function validateInquiry(v:Inquiry):Errors {
  const errors:Errors={};
  if(!v.fullName.trim()||v.fullName.trim().length>120) errors.fullName='Enter your full name (up to 120 characters).';
  if(v.organization.length>160) errors.organization='Use 160 characters or fewer.';
  if(v.email.length>254||!/^\S+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) errors.email='Enter a valid email address.';
  if(v.phone.length>40) errors.phone='Use 40 characters or fewer.';
  if(!services.some(s=>s.value===v.service)) errors.service='Choose a service.';
  if(!v.message.trim()||v.message.trim().length>3000) errors.message='Tell us briefly how we can help (up to 3,000 characters).';
  return errors;
}
