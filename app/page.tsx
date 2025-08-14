
'use client';
import React, { useEffect, useMemo, useState } from 'react';
import HistChart from '../components/HistChart';

type PriceInfo = { last:number; prevClose:number; changePct:number; ts:number };
type SignalRow = { t:string; bull:number; rr:number; note:string };

function genHist(){
  const out:{x:number,y:number}[]=[];
  for(let i=0;i<60;i++){ out.push({x:i,y:Math.max(0,Math.round(100 + 20*Math.sin(i/6) + (Math.random()-0.5)*15))}); }
  return out;
}

export default function Page(){
  const [tab, setTab] = useState<'dashboard'|'signals'|'options'|'backtests'|'feeds'|'models'|'settings'>('dashboard');
  const [ticker, setTicker] = useState('TSLA');
  const [price, setPrice] = useState<PriceInfo|null>(null);
  const hist = useMemo(genHist, []);
  const [news, setNews] = useState<any[]>([]);

  // Poll live price every ~1.5s
  useEffect(()=>{
    let active=true;
    async function pull(){
      try{
        const r = await fetch(`/api/price?ticker=${encodeURIComponent(ticker)}`);
        if(!r.ok) throw new Error('price fetch failed');
        const j = await r.json(); if(!active) return;
        setPrice(j);
      }catch(e){ /* ignore */ }
    }
    pull();
    const id = setInterval(pull, 1500);
    return ()=>{ active=false; clearInterval(id); };
  },[ticker]);

  // News snapshot
  useEffect(()=>{
    let active=true;
    (async ()=>{
      try{
        const r = await fetch(`/api/news?ticker=${encodeURIComponent(ticker)}`);
        const j = await r.json(); if(!active) return;
        setNews(j?.articles || []);
      }catch{}
    })();
    return ()=>{active=false};
  },[ticker]);

  const signals:SignalRow[] = ['NVDA','TSLA','PLTR','AMD','CSCO','ONON','IONQ','BILI'].map((t,i)=>({
    t, bull: [68,61,59,55,54,57,63,60][i], rr: [2.1,1.7,1.8,1.5,1.4,1.6,2.3,1.9][i], note:'Live feed placeholder'
  }));

  return (
    <div>
      <div className="badge">בע״ה</div>
      <div className="topbar">
        <div className="container flex">
          <div style={{fontWeight:800}}>BH Quant System — Full</div>
          <div className="right flex">
            <input value={ticker} onChange={(e)=>setTicker(e.target.value.toUpperCase())} placeholder="Ticker" />
            <button onClick={()=>setTab('dashboard')} style={{background:'var(--accent)',color:'#071120',border:'0'}}>Analyze</button>
          </div>
        </div>
      </div>

      <div className="container" style={{display:'grid',gridTemplateColumns:'220px 1fr',gap:12, marginTop:12}}>
        <aside className="card" style={{padding:8}}>
          {(['dashboard','signals','options','backtests','feeds','models','settings'] as const).map(k=> (
            <button key={k} onClick={()=>setTab(k)} style={{
              display:'block', width:'100%', textAlign:'left', marginBottom:6,
              background: tab===k ? 'rgba(106,169,255,.12)' : '#0d131c',
              borderColor: tab===k ? 'rgba(106,169,255,.5)' : '#223049'
            }}>{k[0].toUpperCase()+k.slice(1)}</button>
          ))}
        </aside>

        <main style={{display:'grid',gap:12}}>
          {tab==='dashboard' && (
            <div className="grid" style={{display:'grid',gap:12}}>
              <div className="kpis">
                <div className="kpi"><h3>Ticker</h3><div>{ticker}</div></div>
                <div className="kpi"><h3>Last</h3><div>{price ? `$${price.last.toFixed(2)}` : '–'}</div></div>
                <div className="kpi"><h3>Change</h3><div className={price && price.changePct>=0 ? 'ok pill' : 'bad pill'}>{price ? (price.changePct*100).toFixed(2)+'%' : '–'}</div></div>
                <div className="kpi"><h3>Prev Close</h3><div>{price ? `$${price.prevClose.toFixed(2)}` : '–'}</div></div>
              </div>
              <div className="card">
                <div style={{marginBottom:8, color:'var(--muted)'}}>Monte Carlo — 7‑day ending price distribution (demo)</div>
                <HistChart data={hist} />
              </div>
              <div className="row">
                <div className="card">
                  <div style={{marginBottom:8, color:'var(--muted)'}}>Technical Snapshot (demo)</div>
                  <table>
                    <tbody>
                      <tr><td>RSI(14)</td><td style={{textAlign:'right',fontWeight:700}}>48.2</td></tr>
                      <tr><td>MACD</td><td style={{textAlign:'right',fontWeight:700}}>+0.12</td></tr>
                      <tr><td>50/200 MA</td><td style={{textAlign:'right',fontWeight:700}}>Above / Above</td></tr>
                      <tr><td>Volume (rel)</td><td style={{textAlign:'right',fontWeight:700}}>1.2×</td></tr>
                    </tbody>
                  </table>
                </div>
                <div className="card">
                  <div style={{marginBottom:8, color:'var(--muted)'}}>Latest Headlines</div>
                  <div style={{maxHeight:220, overflow:'auto'}}>
                    {news?.slice(0,6).map((n:any, idx:number)=>(
                      <div key={idx} style={{marginBottom:10}}>
                        <div style={{fontWeight:700}}>{n.title}</div>
                        <div style={{fontSize:12,color:'var(--muted)'}}>{n.source?.name} — {n.publishedAt?.slice(0,16).replace('T',' ')}</div>
                      </div>
                    )) || <div className="muted">No news</div>}
                  </div>
                </div>
              </div>
            </div>
          )}
          {tab==='signals' && (
            <div className="card">
              <div style={{marginBottom:8, color:'var(--muted)'}}>Current Signals (demo probabilities)</div>
              <table>
                <thead><tr><th>Ticker</th><th>Bull % (7d)</th><th>Risk/Reward</th><th>Notes</th></tr></thead>
                <tbody>
                  {signals.map(r=> (
                    <tr key={r.t}><td style={{fontWeight:700}}>{r.t}</td><td>{r.bull}%</td><td>{r.rr.toFixed(1)}×</td><td className="muted">{r.note}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {tab==='options' && (
            <div className="card">
              <div style={{marginBottom:8, color:'var(--muted)'}}>Options Chain (connects to Tradier API from serverless route)</div>
              <OptionsChain ticker={ticker} />
            </div>
          )}
          {tab==='backtests' && (
            <div className="card">
              <div className="muted">Backtest runner placeholder — history will load from Polygon via /api/history</div>
            </div>
          )}
          {tab==='feeds' && (
            <div className="row">
              <div className="card">
                <div style={{fontWeight:700, marginBottom:6}}>Connected Feeds</div>
                <ul>
                  <li>Equities OHLCV — <span className="ok pill">Polygon</span></li>
                  <li>Options Chains — <span className="warn pill">Tradier</span></li>
                  <li>Fundamentals — <span className="warn pill">FMP</span></li>
                  <li>Macro — <span className="ok pill">FRED</span></li>
                  <li>News — <span className="warn pill">NewsAPI</span></li>
                </ul>
              </div>
              <div className="card">
                <div className="muted">Auto-refresh: ~1–2s for prices, ~30–60s for options/news. Keys kept server-side.</div>
              </div>
            </div>
          )}
          {tab==='models' && (
            <div className="row">
              <div className="card"><div className="muted">Model Stack: Technicals, Monte Carlo, Macro, Sentiment (composite score). Calibration UI to be added.</div></div>
              <div className="card"><div className="muted">Audit & Logging will store every prediction and outcome (Excel export).</div></div>
            </div>
          )}
          {tab==='settings' && (
            <div className="row">
              <div className="card"><div className="muted">Export format: CSV/JSON/HTML.</div></div>
              <div className="card"><div className="muted">Timezone: America/Panama.</div></div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

function OptionsChain({ ticker }:{ ticker:string }){
  const [exp, setExp] = useState<string>('');
  const [rows, setRows] = useState<any[]>([]);
  useEffect(()=>{
    let active=true;
    (async ()=>{
      try{
        const r = await fetch(`/api/options/chain?ticker=${ticker}`);
        const j = await r.json(); if(!active) return;
        setExp(j.expiration || '');
        setRows(j.options || []);
      }catch(e){ setRows([]); }
    })();
    return ()=>{active=false};
  },[ticker]);
  return (
    <div>
      <div className="muted" style={{marginBottom:8}}>Ticker: {ticker} · Exp: {exp || '—'}</div>
      <div style={{overflow:'auto'}}>
        <table>
          <thead><tr><th>Type</th><th>Strike</th><th>Mid</th><th>Delta</th><th>Theta</th><th>IV</th></tr></thead>
          <tbody>
            {rows?.slice(0,60).map((r,i)=>(
              <tr key={i}><td>{r.type}</td><td>{r.strike}</td><td>{r.mid?.toFixed?.(2) ?? r.mid}</td><td>{r.delta}</td><td>{r.theta}</td><td>{r.iv}</td></tr>
            )) || <tr><td colSpan={6}>No data</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
