import test from 'node:test';
import assert from 'node:assert/strict';
import { showInsurance } from '../src/content/site-features.json';
import { queryIntent, validateInquiry, emptyInquiry } from '../src/lib/inquiry';
test('service prefill rejects unknown, repeated, and injected query values',()=>{
  assert.equal(queryIntent('?service=medicare').service,showInsurance?'medicare':'');
  assert.equal(queryIntent('?service=insurance').service,showInsurance?'insurance':'');
  assert.equal(queryIntent('?service=financial-insurance').service,showInsurance?'insurance':'');
  assert.equal(queryIntent('?service=financial-insurance&service=insurance').service,'');
  for(const query of ['?service=medicare&service=other','?service=%3Cscript%3E','?service=bogus'])assert.equal(queryIntent(query).service,'');
  assert.equal(queryIntent('?intent=consultation&intent=other').consultation,false);
});
test('required fields and length limits cannot be bypassed',()=>{
  assert.deepEqual(Object.keys(validateInquiry({...emptyInquiry})),['fullName','email','service','message']);
  const valid={fullName:'José 李',organization:'',email:'person@example.com',phone:'+1 (716) 555-0100',service:'data-analytics',message:'A synthetic inquiry.'};
  assert.deepEqual(validateInquiry(valid),{});
  assert.ok(validateInquiry({...valid,service:'custom-recipient'}).service);
  assert.ok(validateInquiry({...valid,message:'x'.repeat(3001)}).message);
  assert.ok(validateInquiry({...valid,email:'bad\r\nBcc:other@example.com'}).email);
});
