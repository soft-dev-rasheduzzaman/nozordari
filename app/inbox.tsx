"use client";
import{useEffect,useState}from"react";
type M={id:number,text:string,type:string,reply:string,complaint:boolean,source:string,done:boolean,sent?:boolean,auto?:boolean};
const samples=["My parcel is damaged, very bad service.","Ami 3 din age order korechi, ekhono paini.","What time do you close?","Great service, thank you!"];
const urgent=(m:M)=>m.complaint&&!m.done&&/refund|broken|damaged|angry|bad|paini|ferot|নষ্ট|ফেরত/i.test(m.text);
async function ai(message:string){const r=await fetch("/api/complaint",{method:"POST",body:JSON.stringify({message})});if(!r.ok)throw 0;return r.json()}
export default function Inbox({messages,onAdd,onEdit,visible}:{visible:boolean,messages:M[],onAdd:(m:object)=>void,onEdit:(id:number,x:object)=>void}){
 const[auto,setAuto]=useState<boolean|null>(null);const[count,setCount]=useState(0);const[filter,setFilter]=useState("All");const[sel,setSel]=useState<number|null>(null);
 const[busy,setBusy]=useState("");const[err,setErr]=useState("");
 useEffect(()=>{try{setAuto(localStorage.getItem("nozordari-auto")!=="0")}catch{}},[]);
 const toggle=()=>{setAuto(!auto);try{localStorage.setItem("nozordari-auto",auto?"0":"1")}catch{}};
 useEffect(()=>{if(auto)messages.filter(m=>!m.sent&&!m.done).forEach(m=>onEdit(m.id,{sent:true,auto:true,done:!m.complaint}))},[auto,messages]);
 useEffect(()=>{if(!auto||count>=samples.length)return;let live=true;const t=setTimeout(async()=>{
   try{const d=await ai(samples[count]);if(!live)return;onAdd({...d,text:samples[count],auto:true,sent:true,done:!d.complaint})}catch{if(live)setErr("A message could not be processed.")}
   if(live)setCount(count+1)},15000);return()=>{live=false;clearTimeout(t)}},[auto,count]);
 const list=[...messages].sort((a,b)=>b.id-a.id).filter(m=>filter==="All"||(filter==="Open complaints"?m.complaint&&!m.done:filter==="Resolved"?m.done:urgent(m)));
 const cur=list.find(m=>m.id===sel)??list[0];
 async function redo(m:M){setBusy("Writing a new draft…");setErr("");
  try{const d=await ai(m.text);onEdit(m.id,{reply:d.reply,type:d.type,complaint:d.complaint,source:d.source})}catch{setErr("Could not write a new draft.")}setBusy("")}
 return <div hidden={!visible}>
  <div className="card inbox-top"><label className="switch"><input type="checkbox" role="switch" checked={!!auto} onChange={toggle}/><b>AI auto-reply {auto?"on":"off"}</b></label>
   <small>Demo mode: sample customers message you automatically. Replies are not delivered to real people.</small>
   <span role="status">{auto?(count<samples.length?"● Listening for messages…":"● All demo messages handled"):"Paused"}</span></div>
  <div className="acts">{["All","Open complaints","Urgent","Resolved"].map(f=><button key={f} aria-pressed={f===filter} onClick={()=>setFilter(f)}>{f}</button>)}</div>
  <div className="inbox">
   <ul>{list.map(m=><li key={m.id}><button className={cur?.id===m.id?"sel":""} onClick={()=>setSel(m.id)}><span>{m.text}</span>
     <small><em className={"tag "+m.type}>{m.type}</em>{urgent(m)&&<em className="tag complaint">urgent</em>}{m.done&&<em className="tag praise">resolved</em>}</small></button></li>)}</ul>
   <section className="thread">{cur?<>
     <div className="bubble in">{cur.text}</div>
     {cur.sent?<div className="bubble out">{cur.reply}<small>{cur.auto?"Auto-replied":"Sent"} (demo) · {cur.source}</small></div>:
      <label>Draft reply ({cur.source})<textarea rows={4} value={cur.reply} onChange={e=>onEdit(cur.id,{reply:e.target.value})}/></label>}
     <div className="acts">{!cur.sent&&<><button onClick={()=>onEdit(cur.id,{sent:true,auto:false})}>Send (demo)</button><button disabled={!!busy} onClick={()=>redo(cur)}>Rewrite with AI</button></>}
      <a className="btn" target="_blank" rel="noreferrer" href={"https://wa.me/?text="+encodeURIComponent(cur.reply)}>WhatsApp</a>
      <button onClick={()=>onEdit(cur.id,{done:!cur.done})}>{cur.done?"Reopen":"Mark resolved"}</button></div></>:<p>No messages in this view.</p>}
     <p role="status">{busy||err}</p>
   </section></div></div>}
