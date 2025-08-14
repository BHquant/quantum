
import { NextRequest, NextResponse } from 'next/server';

const TRADIER_BASE = process.env.TRADIER_BASE || 'https://api.tradier.com';

export async function GET(req: NextRequest){
  const { searchParams } = new URL(req.url);
  const ticker = (searchParams.get('ticker') || 'TSLA').toUpperCase();
  const token = process.env.TRADIER_ACCESS_TOKEN;
  if(!token) return NextResponse.json({ error: 'Missing TRADIER_ACCESS_TOKEN' }, { status: 500 });

  try{
    // Fetch nearest expiration first
    const expRes = await fetch(`${TRADIER_BASE}/v1/markets/options/expirations?symbol=${ticker}&includeAllRoots=true&strikes=false`, {
      headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
      cache: 'no-store'
    });
    const expJ = await expRes.json();
    const exps: string[] = expJ?.expirations?.date || [];
    const exp = exps?.[0];

    if(!exp){
      return NextResponse.json({ ticker, expiration: null, options: [] });
    }

    const chainRes = await fetch(`${TRADIER_BASE}/v1/markets/options/chains?symbol=${ticker}&expiration=${exp}&greeks=true`, {
      headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
      cache: 'no-store'
    });
    const chainJ = await chainRes.json();
    const opts = chainJ?.options?.option || [];

    const rows = opts.map((o:any)=>({
      type: o.option_type?.toUpperCase?.() || o.option_type,
      strike: o.strike,
      bid: o.bid,
      ask: o.ask,
      mid: (typeof o.bid==='number' && typeof o.ask==='number') ? (o.bid+o.ask)/2 : null,
      delta: o.greeks?.delta,
      theta: o.greeks?.theta,
      iv: o.greeks?.mid_iv
    }));

    return NextResponse.json({ ticker, expiration: exp, options: rows });
  }catch(e:any){
    return NextResponse.json({ error: e?.message || 'failed' }, { status: 500 });
  }
}
