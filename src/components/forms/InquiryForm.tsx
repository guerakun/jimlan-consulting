import { useEffect,useRef,useState } from 'react';
import { emptyInquiry, queryIntent, services, validateInquiry, type Errors, type Inquiry } from '../../lib/inquiry';
import { Arrow } from '../ui/Arrow';
export function InquiryForm({warning}: {warning:string}) {
  const [values,setValues]=useState<Inquiry>({...emptyInquiry});
  const [errors,setErrors]=useState<Errors>({});
  const [status,setStatus]=useState('');
  const [consultation,setConsultation]=useState(false);
  const [ready,setReady]=useState(false);
  const summary=useRef<HTMLDivElement>(null);
  useEffect(()=>{const intent=queryIntent(window.location.search);setValues(v=>({...v,service:intent.service}));setConsultation(intent.consultation);setReady(true);},[]);
  const workflow=services.find(s=>s.value===values.service)?.workflow;
  const helper=workflow==='business'?'Tell us about your business needs or data analytics project.':workflow==='financial'?'Tell us briefly about your insurance needs. Please do not include account details, health records, or other sensitive personal information.':workflow==='medicare'?'This Medicare inquiry path is shown for private review. No information is submitted.':'Choose the service you’re interested in and tell us briefly how we can help.';
  const update=(key:keyof Inquiry,value:string)=>{setValues(v=>({...v,[key]:value}));setStatus('');};
  const field=(key:keyof Inquiry,label:string,type='text',maxLength=160,required=false,autoComplete?:string)=><div className={`form-field ${key==='message'?'full-width':''}`}><label htmlFor={key}>{label}{required&&<span className="required"> *</span>}</label><input id={key} name={key} type={type} value={values[key]} maxLength={maxLength} required={required} autoComplete={autoComplete} aria-invalid={!!errors[key]} aria-describedby={errors[key]?`${key}-error`:undefined} onChange={e=>update(key,e.target.value)}/>{errors[key]&&<p className="field-error" id={`${key}-error`}>{errors[key]}</p>}</div>;
  return <section className="form-card" id="inquiry-form" aria-labelledby="form-title"><p className="eyebrow">YOUR NEXT STEP</p><h2 id="form-title">Let’s Start a Conversation</h2><div className="preview-notice"><strong>Private review form</strong><p>Use sample details only. This form demonstrates the inquiry experience; no information is saved or sent.</p></div>
    {consultation&&<p className="form-helper">This form requests a consultation. An appointment is confirmed separately.</p>}
    <form noValidate onSubmit={e=>{e.preventDefault();const next=validateInquiry(values);setErrors(next);if(Object.keys(next).length){setStatus('');requestAnimationFrame(()=>summary.current?.focus());}else{setStatus('Your sample inquiry is complete. Nothing has been sent or saved.');}}}>
    {!!Object.keys(errors).length&&<div className="error-summary" ref={summary} tabIndex={-1}><strong>Please check the highlighted fields.</strong><ul>{Object.entries(errors).map(([key,value])=><li key={key}><a href={`#${key}`}>{value}</a></li>)}</ul></div>}
    <div className="form-grid">{field('fullName','Full Name','text',120,true,'name')}{field('organization','Business or Organization (optional)','text',160,false,'organization')}{field('email','Email Address','email',254,true,'email')}{field('phone','Phone Number (optional)','tel',40,false,'tel')}
      <div className="form-field full-width"><label htmlFor="service">Service of Interest<span className="required"> *</span></label><select id="service" value={values.service} required aria-invalid={!!errors.service} aria-describedby={`service-help${errors.service?' service-error':''}`} onChange={e=>update('service',e.target.value)}><option value="">Choose a service</option>{services.map(s=><option value={s.value} key={s.value}>{s.label}</option>)}</select><p className="field-help" id="service-help">{helper}</p>{errors.service&&<p id="service-error" className="field-error">{errors.service}</p>}</div>
      <div className="form-field full-width"><label htmlFor="message">How Can We Help You?<span className="required"> *</span></label><p className="security-warning" id="security-warning">{warning}</p><textarea id="message" value={values.message} maxLength={3000} rows={5} required aria-invalid={!!errors.message} aria-describedby={`security-warning${errors.message?' message-error':''}`} onChange={e=>update('message',e.target.value)}/>{errors.message&&<p id="message-error" className="field-error">{errors.message}</p>}</div>
    </div><div className="form-submit"><button className="button" type="submit" disabled={!ready}>Submit Inquiry<Arrow/></button><span>Preview only · No message will be sent</span></div><p className="form-status" role="status">{status}</p></form></section>;
}
