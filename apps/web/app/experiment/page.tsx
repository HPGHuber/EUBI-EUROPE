"use client";

import {useEffect, useMemo, useState} from "react";

type Transfer = {id:number; to:string; amount:number; note:string; at:string};
const people = ["Alex · Berlin","Mila · Paris","Luca · Roma","Sofia · Madrid"];
const euro = (n:number) => new Intl.NumberFormat("de-DE",{style:"currency",currency:"EUR"}).format(n);

export default function ExperimentPage(){
  const [balance,setBalance] = useState(42);
  const [recipient,setRecipient] = useState(people[0]);
  const [amount,setAmount] = useState("5");
  const [note,setNote] = useState("Solidarität");
  const [transfers,setTransfers] = useState<Transfer[]>([]);
  const [vote,setVote] = useState<string|null>(null);
  const [loaded,setLoaded] = useState(false);
  const [message,setMessage] = useState("");
  const [identityInfo,setIdentityInfo] = useState(false);

  useEffect(()=>{
    try {
      const raw = localStorage.getItem("eubi-experiment-v1");
      if(raw){const saved=JSON.parse(raw); if(typeof saved.balance==="number")setBalance(saved.balance); if(Array.isArray(saved.transfers))setTransfers(saved.transfers); if(typeof saved.vote==="string")setVote(saved.vote);}
    } catch {}
    setLoaded(true);
  },[]);
  useEffect(()=>{if(loaded)localStorage.setItem("eubi-experiment-v1",JSON.stringify({balance,transfers,vote}));},[balance,transfers,vote,loaded]);

  const sent = useMemo(()=>transfers.reduce((s,t)=>s+t.amount,0),[transfers]);
  function send(){
    const value=Number(amount);
    if(!Number.isFinite(value)||value<=0||value>balance){setMessage("Bitte einen gültigen Betrag innerhalb deines Demo-Guthabens eingeben.");return;}
    setBalance(b=>Math.round((b-value)*100)/100);
    setTransfers(ts=>[{id:Date.now(),to:recipient,amount:value,note,at:new Date().toLocaleString("de-DE")},...ts]);
    setMessage(`${euro(value)} Demo-Guthaben an ${recipient} gesendet.`);
  }
  function cast(choice:string){setVote(choice);setMessage("Deine Teststimme wurde lokal in diesem Browser gespeichert.");}

  const card:React.CSSProperties={background:"#fff",border:"1px solid #e4ece9",borderRadius:18,padding:22,boxShadow:"0 12px 35px #173a2b08"};
  const btn:React.CSSProperties={border:0,borderRadius:10,padding:"13px 16px",fontWeight:700,cursor:"pointer",background:"#00a77b",color:"#fff"};
  const field:React.CSSProperties={width:"100%",padding:"12px 13px",border:"1px solid #dce8e2",borderRadius:9,font:"inherit",background:"#fff",color:"#132a3a"};
  return <main style={{minHeight:"100vh",background:"#f7fbf8",color:"#132a3a",fontFamily:"'DM Sans',system-ui,sans-serif"}}>
    <div style={{maxWidth:1080,margin:"0 auto",padding:"24px 20px 70px"}}>
      <header style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:16,flexWrap:"wrap",paddingBottom:22,borderBottom:"1px solid #e4ece9"}}>
        <a href="/" style={{fontWeight:900,fontSize:21,letterSpacing:-1}}>EUBI<span style={{color:"#00a77b"}}>.</span><small style={{display:"block",fontSize:9,letterSpacing:2,color:"#71847c"}}>EUROPEAN BASIC INCOME EXPERIMENT</small></a>
        <span style={{fontSize:11,fontWeight:800,letterSpacing:1,color:"#997331",background:"#fff7e8",border:"1px solid #f0dfb8",padding:"9px 12px",borderRadius:30}}>PROTOTYPE · SIMULATED EURO</span>
      </header>

      <section style={{padding:"48px 0 30px"}}>
        <div style={{fontSize:11,letterSpacing:2,fontWeight:800,color:"#00a77b"}}>FROM EUROPE, FOR EVERYONE</div>
        <h1 style={{fontSize:"clamp(38px,7vw,68px)",lineHeight:1.04,letterSpacing:-3,margin:"15px 0",fontWeight:900}}>€42 every day.<br/><span style={{color:"#00a77b"}}>A Europe-wide experiment.</span></h1>
        <p style={{maxWidth:720,fontSize:16,lineHeight:1.7,color:"#627583"}}>Test the idea of an unconditional basic income: a daily €42 prototype allocation, peer-to-peer transfers, and a democratic vote on the proposal. Explore the experience before any real-money pilot is authorised.</p>
      </section>

      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:16}}>
        <section style={{...card,background:"#112f3a",color:"#fff"}}>
          <div style={{fontSize:11,letterSpacing:1.5,color:"#8ce6c5",fontWeight:800}}>YOUR EUBI DEMO WALLET</div>
          <div style={{fontSize:48,fontWeight:900,letterSpacing:-2,margin:"16px 0 3px"}}>{euro(balance)}</div>
          <div style={{fontSize:12,color:"#c1d1d0"}}>Available simulated balance</div>
          <div style={{display:"flex",gap:10,marginTop:25,flexWrap:"wrap"}}>
            <div style={{background:"#ffffff12",padding:12,borderRadius:10,flex:1}}><div style={{fontSize:10,color:"#c1d1d0"}}>DAILY IDEA</div><b style={{fontSize:19}}>€42.00</b></div>
            <div style={{background:"#ffffff12",padding:12,borderRadius:10,flex:1}}><div style={{fontSize:10,color:"#c1d1d0"}}>SENT IN DEMO</div><b style={{fontSize:19}}>{euro(sent)}</b></div>
          </div>
          <p style={{fontSize:11,lineHeight:1.6,color:"#c1d1d0",marginTop:18}}>The €42 is a test credit only. It is not cash, e-money, a deposit, a benefit entitlement or redeemable value.</p>
        </section>

        <section style={card}>
          <div style={{fontSize:11,letterSpacing:1.4,color:"#00a77b",fontWeight:800}}>IDENTITY & PARTICIPATION</div>
          <h2 style={{fontSize:23,letterSpacing:-.7,margin:"12px 0 8px"}}>One person, one vote.</h2>
          <p style={{fontSize:13,lineHeight:1.65,color:"#627583"}}>EUDI Wallet and World ID are planned as separate, consent-based identity options. Their live verification is not connected in this prototype.</p>
          <div style={{display:"grid",gap:9,marginTop:16}}>
            <button onClick={()=>setIdentityInfo(true)} style={{...btn,background:"#132a3a"}}>EUDI Wallet · integration planned</button>
            <button onClick={()=>setIdentityInfo(true)} style={{...btn,background:"#fff",color:"#132a3a",border:"1px solid #dce8e2"}}>World ID · integration planned</button>
          </div>
          {identityInfo&&<p style={{fontSize:11,color:"#997331",lineHeight:1.5,marginBottom:0}}>No identity data is requested or checked here. These buttons explain the planned integrations; they do not authenticate you.</p>}
        </section>
      </div>

      <section style={{...card,marginTop:16}}>
        <div style={{fontSize:11,letterSpacing:1.4,color:"#00a77b",fontWeight:800}}>EUROPEAN IDEA VOTE · DEMO BALLOT</div>
        <h2 style={{fontSize:25,letterSpacing:-.8,margin:"12px 0 7px"}}>Should Europe test a €42 daily basic income?</h2>
        <p style={{fontSize:13,lineHeight:1.65,color:"#627583"}}>A proposed, time-limited, independently evaluated pilot across participating European regions, with transparent funding and privacy safeguards.</p>
        <div style={{display:"flex",gap:10,flexWrap:"wrap",marginTop:18}}>
          {["Yes — test it","No — not yet","Need more information"].map(x=><button key={x} onClick={()=>cast(x)} style={{...btn,background:vote===x?"#00a77b":"#edf6f1",color:vote===x?"#fff":"#24473d",border:vote===x?"0":"1px solid #dcebe3"}}>{x}</button>)}
        </div>
        <p style={{fontSize:11,color:"#87918e",marginTop:15}}>Your current selection: {vote??"No vote yet"}. This is a local, non-binding test ballot stored only in this browser; it is not an official EU vote.</p>
      </section>

      <section style={{...card,marginTop:16}}>
        <div style={{fontSize:11,letterSpacing:1.4,color:"#00a77b",fontWeight:800}}>PEER-TO-PEER WALLET · SIMULATION</div>
        <h2 style={{fontSize:25,letterSpacing:-.8,margin:"12px 0 7px"}}>Send support to another person.</h2>
        <p style={{fontSize:13,lineHeight:1.65,color:"#627583"}}>Try a transfer between sample participants. The ledger is local to this browser and does not reach another person's wallet.</p>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:12,marginTop:17}}>
          <label style={{fontSize:11,fontWeight:700}}>Recipient<select value={recipient} onChange={e=>setRecipient(e.target.value)} style={{...field,display:"block",marginTop:7}}>{people.map(p=><option key={p}>{p}</option>)}</select></label>
          <label style={{fontSize:11,fontWeight:700}}>Amount (€)<input type="number" min="0.01" step="0.01" value={amount} onChange={e=>setAmount(e.target.value)} style={{...field,display:"block",marginTop:7}}/></label>
          <label style={{fontSize:11,fontWeight:700}}>Message<input value={note} onChange={e=>setNote(e.target.value)} style={{...field,display:"block",marginTop:7}}/></label>
        </div>
        <button onClick={send} style={{...btn,marginTop:16}}>Send demo transfer</button>
        {message&&<p role="status" style={{fontSize:12,color:"#08765f",fontWeight:700}}>{message}</p>}
        <div style={{borderTop:"1px solid #e4ece9",marginTop:22,paddingTop:17}}>
          <b style={{fontSize:13}}>Recent demo activity</b>
          {transfers.length===0?<p style={{fontSize:12,color:"#87918e"}}>No transfers yet. Try sending a small amount above.</p>:<div style={{display:"grid",gap:9,marginTop:12}}>{transfers.slice(0,8).map(t=><div key={t.id} style={{display:"flex",justifyContent:"space-between",gap:10,fontSize:12,borderBottom:"1px solid #edf2ef",paddingBottom:9}}><span><b>{t.to}</b><small style={{display:"block",color:"#87918e",marginTop:3}}>{t.note} · {t.at}</small></span><b style={{color:"#08765f"}}>−{euro(t.amount)}</b></div>)}</div>}
        </div>
      </section>

      <section style={{marginTop:22,padding:20,borderRadius:14,background:"#fff7e8",border:"1px solid #f0dfb8",fontSize:12,lineHeight:1.7,color:"#755b2c"}}>
        <b>Important prototype boundary</b><br/>This release is an interactive concept demonstrator, not a financial service. No real euros are issued or transferred; no bank, PSP, EUDI Wallet or World ID authentication is connected. Balances, votes and transfers are stored only in this browser and can be reset by clearing this site's storage. A real multi-user pilot requires a backend ledger, strong authentication, fraud controls, security testing, legal review, a licensed payment partner and explicit funding.
      </section>
      <footer style={{display:"flex",justifyContent:"space-between",gap:12,flexWrap:"wrap",paddingTop:28,fontSize:11,color:"#87918e"}}><a href="/">← EUBI EUROPE</a><a href="https://github.com/HPGHuber/EUBI-EUROPE">Open-source repository ↗</a><span>AGPL-3.0 · Prototype</span></footer>
    </div>
  </main>;
}
