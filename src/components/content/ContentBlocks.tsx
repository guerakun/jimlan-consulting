import type { Block } from '../../content/types';
import { Cta } from '../ui/Cta';
export function anchor(text:string) { return text.toLowerCase().replace(/&/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''); }
export function ContentBlocks({blocks}: {blocks:Block[]}) {
  const nodes:React.ReactNode[]=[];
  for(let i=0;i<blocks.length;i++) {
    const b=blocks[i];
    if (!b.text.trim()) continue;
    if(b.kind==='list'||b.kind==='step') {
      const list:Block[]=[b]; while(blocks[i+1]?.kind===b.kind && blocks[i+1].text.trim()) list.push(blocks[++i]);
      nodes.push(b.kind==='list'?<ul className="service-list" key={b.id}>{list.map(x=><li key={x.id}>{x.text}</li>)}</ul>:<ol className="approach-steps" key={b.id}>{list.map((x,j)=><li key={x.id}><span className="step-number">0{j+1}</span><span><strong>{x.text.split(' ')[0]}</strong>{x.text.substring(x.text.indexOf(' '))}</span></li>)}</ol>); continue;
    }
    if(b.kind==='cta') {nodes.push(<div className="cta-row" key={b.id}>{[...b.text.matchAll(/\[([^\]]+)\]/g)].map(([,label])=><Cta key={label} label={label}/>)}</div>); continue;}
    if(b.kind==='h1') continue;
    if(b.kind==='h2') {nodes.push(<h2 id={anchor(b.text)} key={b.id}>{b.text}</h2>);continue;}
    if(b.kind==='h3') {nodes.push(<h3 id={anchor(b.text)} key={b.id}>{b.text}</h3>);continue;}
    if(b.kind==='emphasis') {nodes.push(<p className="brand-line" key={b.id}>{b.text}</p>);continue;}
    const disclosure=b.text.startsWith('Insurance products are offered')||b.text.startsWith('Medicare guidance and enrollment');
    nodes.push(<p className={disclosure?'disclosure':undefined} key={b.id}>{b.text}</p>);
  }
  return <>{nodes}</>;
}
