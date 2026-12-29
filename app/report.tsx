"use client";
import{useState}from"react";
type Inv={id:number,name:string,amount:number,due:string,paid:boolean};
const cols=[["id","No",10],["name","Customer",28],["amount","Amount",16],["due","Due date",15],["status","Status",12]] as const;
export default function Report({invoices,today}:{invoices:Inv[],today:string}){
 const[status,setStatus]=useState("All");const[search,setSearch]=useState("");const[from,setFrom]=useState("");const[to,setTo]=useState("");
 const[head,setHead]=useState("#064b36");const[picked,setPicked]=useState<string[]>(cols.map(c=>c[0]));const[msg,setMsg]=useState("");
 const rows=invoices.map(i=>({...i,status:i.paid?"Paid":i.due<today?"Overdue":"Unpaid"})).filter(r=>(status==="All"||r.status===status)&&r.name.toLowerCase().includes(search.toLowerCase())&&(!from||r.due>=from)&&(!to||r.due<=to));
 const shown=cols.filter(c=>picked.includes(c[0])),total=rows.reduce((s,r)=>s+r.amount,0);
 async function exportXlsx(){setMsg("Preparing…");
  try{const m:any=await import("exceljs"),Excel=m.default??m,book=new Excel.Workbook();
   const ws=book.addWorksheet("Invoices",{views:[{state:"frozen",ySplit:1}],pageSetup:{orientation:"landscape",fitToPage:true,fitToHeight:0}});
   ws.columns=shown.map(([key,header,width])=>({key,header,width}));
   rows.forEach(r=>ws.addRow({...r,due:new Date(r.due)}));
   const solid=(argb:string)=>({type:"pattern",pattern:"solid",fgColor:{argb}});
   const n=parseInt(head.slice(1),16),light=(n>>16)*.299+((n>>8)&255)*.587+(n&255)*.114>150;
   ws.getRow(1).eachCell((c:any)=>{c.fill=solid("FF"+head.slice(1));c.font={bold:true,color:{argb:light?"FF000000":"FFFFFFFF"}}});
   const letter=(key:string)=>String.fromCharCode(65+shown.findIndex(c=>c[0]===key)),has=(k:string)=>picked.includes(k),last=rows.length+1,end=String.fromCharCode(64+shown.length);
   if(has("amount"))ws.getColumn("amount").numFmt='"Tk "#,##0';
   if(has("due"))ws.getColumn("due").numFmt="dd-mmm-yyyy";
   ws.autoFilter=`A1:${end}${last}`;
   if(has("status"))ws.addConditionalFormatting({ref:`A2:${end}${last}`,rules:[["Overdue","FFF8D7DA"],["Unpaid","FFFFF0CC"],["Paid","FFD9F2E6"]].map(([s,argb],i)=>({type:"expression",priority:i+1,formulae:[`$${letter("status")}2="${s}"`],style:{fill:{type:"pattern",pattern:"solid",bgColor:{argb}}}}))});
   if(has("amount")){const a=letter("amount"),t=ws.getCell(`${a}${last+2}`);t.value={formula:`SUBTOTAL(109,${a}2:${a}${last})`,result:total};t.font={bold:true};t.numFmt='"Tk "#,##0';
    if(shown[0][0]!=="amount")ws.getCell(`A${last+2}`).value="Total"}
   const url=URL.createObjectURL(new Blob([await book.xlsx.writeBuffer()],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}));
   const a=document.createElement("a");a.href=url;a.download=`invoices-${today}.xlsx`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);setMsg("")
  }catch(e){console.error(e);setMsg("Export failed. Please try again.")}}
 return <>
  <div className="acts"><label>Status<select value={status} onChange={e=>setStatus(e.target.value)}>{["All","Overdue","Unpaid","Paid"].map(s=><option key={s}>{s}</option>)}</select></label>
   <label>Customer<input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search"/></label>
   <label>Due from<input type="date" value={from} onChange={e=>setFrom(e.target.value)}/></label><label>Due to<input type="date" value={to} onChange={e=>setTo(e.target.value)}/></label>
   <label>Header color<input type="color" value={head} onChange={e=>setHead(e.target.value)}/></label></div>
  <div className="acts">Columns:{cols.map(([k,l])=><label className="check" key={k}><input type="checkbox" checked={picked.includes(k)} onChange={()=>setPicked(p=>p.includes(k)?p.filter(x=>x!==k):[...p,k])}/>{l}</label>)}</div>
  <div className="table"><table><thead><tr>{shown.map(([k,l])=><th key={k} style={{background:head,color:"#fff",textShadow:"0 0 3px #000"}}>{l}</th>)}</tr></thead>
   <tbody>{rows.map(r=><tr key={r.id} className={"s-"+r.status}>{shown.map(([k])=><td key={k}>{k==="amount"?"৳"+r.amount.toLocaleString("en-IN"):r[k]}</td>)}</tr>)}</tbody></table></div>
  <p>{rows.length} invoices, total <b>৳{total.toLocaleString("en-IN")}</b></p>
  <button disabled={!rows.length||!shown.length} onClick={exportXlsx}>Export Excel (.xlsx)</button> <span role="status">{msg}</span></>}
