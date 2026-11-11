import test from 'node:test';
import assert from 'node:assert/strict';
// @ts-expect-error Build utilities deliberately run as plain Node ESM.
import { validateApproval, parseManuscript, sha } from '../scripts/content-core.mjs';
test('publication guard rejects missing, stale, and expired approvals',()=>{
  const now=new Date('2026-11-11T12:00:00Z'), hash=sha('reviewed copy');
  const approval={decision:'approved',contentHash:hash,reviewer:'Reviewer',evidenceRef:'private-reference',reviewedAt:'2026-11-10T12:00:00Z',validThrough:'2026-12-01T00:00:00Z'};
  assert.doesNotThrow(()=>validateApproval(approval,hash,now));
  for(const a of [null,{...approval,decision:'pending'},{...approval,contentHash:'changed'},{...approval,validThrough:'2026-11-01'},{...approval,evidenceRef:''}])assert.throws(()=>validateApproval(a,hash,now));
});
test('manuscript parser excludes metadata/comments and preserves qualifications',()=>{
  const p=parseManuscript('---\nroute: /test\n---\n<!-- private note -->\n<!-- block: test-01 -->\n# Heading\n\n<!-- block: test-02 -->\nSubject to authorization.','test');
  assert.equal(p.blocks.length,2);assert.equal(p.blocks[1].text,'Subject to authorization.');assert.equal(p.route,'/test');
});
