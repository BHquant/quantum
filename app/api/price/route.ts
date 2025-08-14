
import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest){
  const { searchParams } = new URL(req.url);
  const ticker = (searchParams.get('ticker') || 'TSLA').toUpperCase();
  const key = process.env.POLYGON_API_KEY;
  if(!key) return NextResponse.json({ error: 'Missing POLYGON_API_KEY' }, { status: 500 });

  try{
    // Last trade
    const lastTradeRes = await fetch(`https://api.polygon.io/v2/last/trade/${ticker}?apiKey=${key}`, { next: { revalidate: 0 }});
    const lastTrade = await lastTradeRes.json();
    const last = lastTrade?.results?.p ?? lastTrade?.results?.price;

    // Previous close (to compute % change)
    const prevRes = await fetch(`https://api.polygon.io/v2/aggs/ticker/${ticker}/prev?adjusted=true&apiKey=${key}`, { next: { revalidate: 0 }});
    const prev = await prevRes.json();
    const prevClose = prev?.results?.[0]?.c;

    if(typeof last !== 'number' || typeof prevClose !== 'number'){
      return NextResponse.json({ error: 'Price not available', last, prevClose }, { status: 502 });
    }

    const changePct = (last - prevClose) / prevClose;
    return NextResponse.json({ last, prevClose, changePct, ts: Date.now() });
  }catch(e:any){
    return NextResponse.json({ error: e?.message || 'failed' }, { status: 500 });
  }
}
