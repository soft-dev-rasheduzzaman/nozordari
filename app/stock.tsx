"use client";
import{useState}from"react";
type Item={id:number,name:string,stock:number,price:number,daily:number,lead:number,safety:number};
const point=(i:Item)=>i.daily*i.lead+i.safety,order=(i:Item)=>Math.max(0,i.daily*(i.lead+14)+i.safety-i.stock);
const days=(i:Item)=>i.daily>0?Math.floor(i.stock/i.daily):Infinity;
const state=(i:Item)=>i.stock<=0?"Out of stock":i.stock<=point(i)?"Reorder":"Healthy";
const fields=[["name","Item name"],["stock","In stock"],["price","Selling price"],["daily","Sold per day"],["lead","Delivery days"],["safety","Safety stock"]];
export default function Stock({items,onEdit,onAdd,onRemove,onSell}:{items:Item[],onEdit:(id:number,x:object)=>void,onAdd:(v:object)=>void,onRemove:(id:number)=>void,onSell:(i:Item,qty:number)=>void}){
 const[q,setQ]=useState("");const[filter,setFilter]=useState("All");const[sort,setSort]=useState("Urgent first");
 const[qty,setQty]=useState<Record<number,number>>({});const[adding,setAdding]=useState(false);const[sure,setSure]=useState(0);
 const low=items.filter(i=>state(i)!=="Healthy");
 const list=items.filter(i=>i.name.toLowerCase().includes(q.toLowerCase())&&(filter==="All"||state(i)===filter))
  .sort((a,b)=>sort==="Name"?a.name.localeCompare(b.name):sort==="Stock value"?b.stock*b.price-a.stock*a.price:days(a)-days(b));
 const po="Purchase order:\n"+low.map(i=>`- ${i.name}: ${order(i)} units`).join("\n");
 return <>
  <div className="stats">{[["Items",items.length],["Need reorder",low.length],["Out of stock",items.filter(i=>i.stock<=0).length],["Stock value (selling price)","৳"+items.reduce((s,i)=>s+i.stock*i.price,0).toLocaleString("en-IN")]].map(([l,v])=><div className="stat" key={l}>{l}<b>{v}</b></div>)}</div>
  <div className="acts"><input aria-label="Search items" placeholder="Search items" value={q} onChange={e=>setQ(e.target.value)}/>
   <select aria-label="Filter" value={filter} onChange={e=>setFilter(e.target.value)}>{["All","Reorder","Out of stock","Healthy"].map(o=><option key={o}>{o}</option>)}</select>
   <select aria-label="Sort" value={sort} onChange={e=>setSort(e.target.value)}>{["Urgent first","Name","Stock value"].map(o=><option key={o}>{o}</option>)}</select>
   <button onClick={()=>setAdding(!adding)}>{adding?"Close":"+ New item"}</button>
   {low.length>0&&<a className="btn" target="_blank" rel="noreferrer" href={"https://wa.me/?text="+encodeURIComponent(po)}>Send supplier order ({low.length})</a>}</div>
  {adding&&<form className="card" onSubmit={e=>{e.preventDefault();const d=new FormData(e.currentTarget);onAdd(Object.fromEntries(fields.map(([k])=>[k,k==="name"?String(d.get(k)):Number(d.get(k))])));setAdding(false)}}>
   {fields.map(([k,l])=><label key={k}>{l}<input name={k} type={k==="name"?"text":"number"} min={0} required/></label>)}<button>Save item</button></form>}
  <div className="grid stock">{list.map(i=>{const s=state(i),n=qty[i.id]??1,ok=Number.isInteger(n)&&n>0;return <article className={"card item "+(s==="Healthy"?"ok":s==="Reorder"?"warn":"out")} key={i.id}>
   <header><b>{i.name}</b><span className="chip">{s}</span></header>
   <div className="big">{i.stock}<small> units · {days(i)===Infinity?"no daily sales":`about ${days(i)} days left`}</small></div>
   <div className="track"><em style={{width:Math.min(100,i.stock/Math.max(1,point(i)*3)*100)+"%"}}/></div>
   <small>Reorder at {point(i)} · ৳{i.price} each{s!=="Healthy"&&<> · <b>suggested order {order(i)}</b></>}</small>
   <div className="acts"><input aria-label={"Quantity for "+i.name} type="number" min={1} value={n} onChange={e=>setQty({...qty,[i.id]:Number(e.target.value)})}/>
    <button disabled={!ok} onClick={()=>onEdit(i.id,{stock:i.stock+n})}>Stock in</button>
    <button disabled={!ok||n>i.stock} onClick={()=>onSell(i,n)}>Sell on credit</button>
    <button onClick={()=>sure===i.id?onRemove(i.id):setSure(i.id)}>{sure===i.id?"Confirm delete":"Delete"}</button></div></article>})}</div>
  {!list.length&&<p>No items match.</p>}</>}
