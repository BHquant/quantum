
import { NextRequest, NextResponse } from 'next/server';

function formatDate(d: Date){
  return d.toISOString().slice(0,10);
}

export async function GET(req: NextRequest){
  const { searchParams } = new URL(req.url);
  const ticker = (searchParams.get('ticker') || 'TSLA').toUpperCase();
  const years = parseInt(searchParams.get('years') || '5', 10);
  const key = process.env.POLYGON_API_KEY;
  if(!key) return NextResponse.json({ error: 'Missing POLYGON_API_KEY' }, { status: 500 });

  const to = new Date();
  const from = new Date(); from.setFullYear(from.getFullYear() - years);

  const url = `https://api.polygon.io/v2/aggs/ticker/${ticker}/range/1/day/${formatDate(from)}/${formatDate(to)}?adjusted=true&sort=asc&limit=50000&apiKey=${key}`;
  try{
    const r = await fetch(url, { next: { revalidate: 0 }});
    const j = await r.json();
    const rows = (j?.results || []).map((o:any)=>({ t:o.t, o:o.o, h:o.h, l:o.l, c:o.c, v:o.v }));
    return NextResponse.json({ ticker, rows });
  }catch(e:any){
    return NextResponse.json({ error: e?.message || 'failed' }, { status: 500 });
  }
}
