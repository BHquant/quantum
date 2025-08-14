
import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest){
  const { searchParams } = new URL(req.url);
  const ticker = (searchParams.get('ticker') || 'TSLA').toUpperCase();
  const key = process.env.NEWSAPI_KEY;
  if(!key) return NextResponse.json({ error: 'Missing NEWSAPI_KEY' }, { status: 500 });
  try{
    const url = `https://newsapi.org/v2/everything?q=${encodeURIComponent(ticker)}&language=en&sortBy=publishedAt&pageSize=20&apiKey=${key}`;
    const r = await fetch(url, { next: { revalidate: 0 }});
    const j = await r.json();
    return NextResponse.json(j);
  }catch(e:any){
    return NextResponse.json({ error: e?.message || 'failed' }, { status: 500 });
  }
}
