"use client";
import{useEffect,useState}from"react";
const samples=["My parcel is damaged, very bad service.","Ami 3 din age order korechi, ekhono paini.","What time do you close?","Great service, thank you!"];
export default function Auto({onAdd}:{onAdd:(m:object)=>void}){
 const[on,setOn]=useState(false);const[text,setText]=useState("");const[busy,setBusy]=useState(false);const[note,setNote]=useState("");
 useEffect(()=>{try{setOn(localStorage.getItem("nozordari-auto")==="1")}catch{}},[]);
 const toggle=()=>{setOn(!on);try{localStorage.setItem("nozordari-auto",on?"0":"1")}catch{}};
 async function receive(message:string){if(!message.trim()||busy)return;setBusy(true);setNote("");
  try{const r=await fetch("/api/complaint",{method:"POST",body:JSON.stringify({message})});if(!r.ok)throw 0;const d=await r.json();
   onAdd({...d,text:message,auto:on,done:on&&!d.complaint});setText("");
   setNote(!on?"Saved as a draft for your review.":d.complaint?"Auto-reply sent (demo). The complaint stays open for you to solve.":"Auto-reply sent (demo).")}
  catch{setNote("Could not process the message. Try again.")}
  setBusy(false)}
 return <section className="card">
  <label className="check"><input type="checkbox" checked={on} onChange={toggle}/><b>Auto-reply {on?"on":"off"}</b></label>
  <p>Demo inbox: no real message is sent until a channel such as WhatsApp Business is connected.</p>
  <form onSubmit={e=>{e.preventDefault();receive(text)}}><input aria-label="Incoming customer message" maxLength={1000} value={text} onChange={e=>setText(e.target.value)} placeholder="Incoming customer message"/>
   <button disabled={busy||!text.trim()}>Receive</button>
   <button type="button" disabled={busy} onClick={()=>receive(samples[Math.floor(Math.random()*samples.length)])}>Simulate customer</button></form>
  <p role="status">{busy?"Assistant is replying…":note}</p></section>}
