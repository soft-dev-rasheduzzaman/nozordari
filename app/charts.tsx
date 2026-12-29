"use client";
import{useState}from"react";
const pct=(v:number,t:number)=>t?Math.round(v/t*100):0;
export function Donut({title,data}:{title:string,data:[string,number,string][]}){
 const[on,setOn]=useState<number|null>(null);const total=data.reduce((s,d)=>s+d[1],0);let at=0;
 const sel=on===null?null:data[on];
 const pick=(n:number)=>({onMouseEnter:()=>setOn(n),onMouseLeave:()=>setOn(null),onFocus:()=>setOn(n),onClick:()=>setOn(n),tabIndex:0});
 return <section className="card"><h3>{title}</h3>
  <svg viewBox="0 0 42 42" className="pie">{data.map(([l,v,c],n)=>{const p=total?v/total*100:0,start=at;at+=p;
   return p>0&&<circle key={l} {...pick(n)} aria-label={`${l} ${pct(v,total)}%`} cx="21" cy="21" r="15.915" fill="none" stroke={c} strokeWidth={on===n?8:5.5} pathLength={100} strokeDasharray={`${p} ${100-p}`} strokeDashoffset={25-start}/>})}
   <text x="21" y="21" textAnchor="middle" fontSize="6" fontWeight="700">{sel?pct(sel[1],total)+"%":"৳"+total.toLocaleString("en-IN")}</text>
   <text x="21" y="26" textAnchor="middle" fontSize="2.8">{sel?sel[0]:"Total"}</text></svg>
  {data.map(([l,v,c],n)=><div className={"legend"+(on===n?" hot":"")} key={l} {...pick(n)}><i style={{background:c}}/>{l}: <b>৳{v.toLocaleString("en-IN")}</b> ({pct(v,total)}%)</div>)}</section>}
export function Bars({title,data}:{title:string,data:[string,number,boolean][]}){
 const[on,setOn]=useState<number|null>(null);const max=Math.max(1,...data.map(d=>d[1])),total=data.reduce((s,d)=>s+d[1],0);
 return <section className="card"><h3>{title}</h3>{data.length?data.map(([l,v,bad],n)=><div className={"bar"+(on===n?" hot":"")} key={n} tabIndex={0} onMouseEnter={()=>setOn(n)} onMouseLeave={()=>setOn(null)} onFocus={()=>setOn(n)} onClick={()=>setOn(n)}>
  <span>{l}</span><div><em style={{width:v/max*100+"%",background:bad?"#c9303e":"#067a55"}}/></div><b>{v.toLocaleString("en-IN")}</b>
  {on===n&&<output className="tip">{l}: {v.toLocaleString("en-IN")} ({pct(v,total)}% of total)</output>}</div>):<p>Nothing to show.</p>}</section>}
