"use client";
import{useEffect,useRef,useState}from"react";
type Msg={q:string,a?:string,tab?:string,draft?:string,source?:string};
export default function Agent({snapshot,open}:{snapshot:object,open:(t:string)=>void}){
 const[log,setLog]=useState<Msg[]>([]);const[q,setQ]=useState("");const[show,setShow]=useState(false);const[busy,setBusy]=useState(false);
 const end=useRef<HTMLDivElement>(null);
 useEffect(()=>{end.current?.scrollIntoView({block:"nearest"})},[log,show]);
 async function send(){const question=q.trim();if(!question||busy)return;setBusy(true);setQ("");
  const history=log.slice(-4).map(m=>[m.q,m.a]);setLog(l=>[...l,{q:question}]);
  let d:{a:string,tab?:string,draft?:string,source?:string}={a:"I could not connect. Please send that again."};
  try{const r=await fetch("/api/agent",{method:"POST",body:JSON.stringify({question,snapshot,history})});if(r.ok)d=await r.json()}catch{}
  setLog(l=>[...l.slice(0,-1),{q:question,...d}]);setBusy(false)}
 return <div className="dock">{show&&<section className="chat" aria-label="Nozordari assistant">
  <div className="chat-head"><b>Nozordari Assistant</b><small>Reads your numbers, never changes them</small></div>
  <div className="chat-body" aria-live="polite">
   <div className="bot">Hi! Ask me about payments, stock, pricing, leads or complaints. বাংলাতেও লিখতে পারেন।</div>
   {log.map((m,n)=><div className="turn" key={n}><div className="me">{m.q}</div>
    {m.a?<div className="bot">{m.a}
     {m.draft&&<><blockquote>{m.draft}</blockquote><a className="btn" target="_blank" rel="noreferrer" href={"https://wa.me/?text="+encodeURIComponent(m.draft)}>Send on WhatsApp</a></>}
     {m.tab&&<button onClick={()=>open(m.tab!)}>Open {m.tab}</button>}
     {m.source&&<small>{m.source}</small>}</div>:<div className="bot typing">Typing…</div>}</div>)}
   <div ref={end}/></div>
  <form className="chat-input" onSubmit={e=>{e.preventDefault();send()}}>
   <input autoFocus aria-label="Message" maxLength={300} value={q} onChange={e=>setQ(e.target.value)} placeholder="Type a message…"/>
   <button aria-label="Send" disabled={busy||!q.trim()}>➤</button></form></section>}
  <button className="fab" aria-expanded={show} onClick={()=>setShow(!show)}>{show?"✕":"💬"}<span> Chat with us</span></button></div>}
