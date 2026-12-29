export function Donut({title,data}:{title:string,data:[string,number,string][]}){
 const total=data.reduce((s,d)=>s+d[1],0);let at=0;
 const stops=data.map(([,v,c])=>{const a=at;at+=total?v/total*100:0;return `${c} ${a}% ${at}%`}).join(",");
 return <section className="card"><h3>{title}</h3>
  <div className="donut" aria-hidden="true" style={{background:total?`conic-gradient(${stops})`:"#ddd"}}/>
  {data.map(([l,v,c])=><div key={l}><i style={{background:c}}/>{l}: <b>৳{v.toLocaleString("en-IN")}</b> ({total?Math.round(v/total*100):0}%)</div>)}</section>}
export function Bars({title,data}:{title:string,data:[string,number,boolean][]}){
 const max=Math.max(1,...data.map(d=>d[1]));
 return <section className="card"><h3>{title}</h3>{data.length?data.map(([l,v,bad],n)=><div className="bar" key={n}>
  <span>{l}</span><div><em style={{width:v/max*100+"%",background:bad?"#c9303e":"#067a55"}}/></div><b>{v.toLocaleString("en-IN")}</b></div>):<p>Nothing to show.</p>}</section>}
