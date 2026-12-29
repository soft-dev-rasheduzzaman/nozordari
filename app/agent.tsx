"use client";
import{useState}from"react";
export default function Agent({snapshot,open}:{snapshot:object,open:(t:string)=>void}){
 const[log,setLog]=useState<{q:string,a:string,tab?:string,source:string}[]>([]);
 const[q,setQ]=useState("");const[busy,setBusy]=useState(false);
 async function ask(question:string){if(!question.trim()||busy)return;setBusy(true);setQ("");
  try{const r=await fetch("/api/agent",{method:"POST",body:JSON.stringify({question,snapshot})});if(!r.ok)throw 0;
   const d=await r.json();setLog(l=>[...l,{q:question,...d}])}
  catch{setLog(l=>[...l,{q:question,a:"Could not reach the agent. Try again.",source:"error"}])}
  setBusy(false)}
 return <section className="card">
  <p>Ask about your business. The agent reads your current numbers and suggests what to do. It never changes data.</p>
  <div className="acts">{["What should I do today?","Who should I collect money from first?","What should I reorder?","আজ আমার কী করা উচিত?"].map(s=><button key={s} disabled={busy} onClick={()=>ask(s)}>{s}</button>)}</div>
  {log.map((m,n)=><div key={n}><p className="me">{m.q}</p><div className="bot">{m.a}<br/><small>Answered by {m.source}</small> {m.tab&&<button onClick={()=>open(m.tab!)}>Open {m.tab}</button>}</div></div>)}
  {busy&&<p>Thinking…</p>}
  <form onSubmit={e=>{e.preventDefault();ask(q)}}><input aria-label="Question" maxLength={300} value={q} onChange={e=>setQ(e.target.value)} placeholder="Type a question"/><button disabled={busy}>Ask</button></form></section>}
