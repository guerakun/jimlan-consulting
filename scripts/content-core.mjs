import { createHash } from 'node:crypto';
export const pageIds = ['home','about-us','business-consulting','industry-experience','data-analytics','financial-insurance','medicare','why-jimlan','contact'];
export const sha = text => createHash('sha256').update(text).digest('hex');
export function parseManuscript(text, id) {
  const route = text.match(/^route: (.+)$/m)?.[1];
  if (!route) throw new Error(`Missing route in ${id}`);
  const blocks = [...text.matchAll(/<!-- block: ([\w-]+) -->\s*([\s\S]*?)(?=<!-- block:|$)/g)].map(([,blockId,raw]) => {
    let value = raw.trim();
    let kind = value.startsWith('### ') ? 'h3' : value.startsWith('## ') ? 'h2' : value.startsWith('# ') ? 'h1' : value.startsWith('- ') ? 'list' : /^\d\. /.test(value) ? 'step' : value.startsWith('[') ? 'cta' : value.startsWith('**') ? 'emphasis' : 'paragraph';
    value = value.replace(/^#{1,3} /,'').replace(/^- /,'').replace(/^\d\. /,'').replace(/^\*\*|\*\*$/g,'');
    return { id: blockId, kind, text: value };
  });
  if (!blocks.length || blocks.filter(b => b.kind === 'h1').length !== 1) throw new Error(`Invalid manuscript ${id}`);
  return { id, route, blocks };
}
export function validateApproval(approval, hash, now = new Date()) {
  if (!approval || approval.decision !== 'approved' || approval.contentHash !== hash || !approval.reviewer || !approval.evidenceRef || !approval.reviewedAt) throw new Error('Public build blocked: reviewed content approval is missing or stale.');
  if (Number.isNaN(Date.parse(approval.reviewedAt)) || new Date(approval.reviewedAt) > now) throw new Error('Invalid approval date.');
  if (!approval.validThrough || Number.isNaN(Date.parse(approval.validThrough)) || new Date(approval.validThrough) <= now) throw new Error('Public build blocked: review validity must be current.');
}
