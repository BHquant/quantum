
import { NextRequest, NextResponse } from 'next/server';

async function fred(series_id: string, key: string){
  const url = `https://api.stlouisfed.org/fred/series/observations?series_id=${series_id}&api_key=${key}&file_type=json&sort_order=desc&limit=1`;
  const r = await fetch(url, { next:{ revalidate: 3600 }});
  const j = await r.json();
  const v = j?.observations?.[0]?.value;
  const d = j?.observations?.[0]?.date;
  return { series_id, value: v, date: d };
}

export async function GET(req: NextRequest){
  const key = process.env.FRED_API_KEY;
  if(!key) return NextResponse.json({ error: 'Missing FRED_API_KEY' }, { status: 500 });
  try{
    const [fedfunds, cpi] = await Promise.all([ fred('FEDFUNDS', key), fred('CPIAUCSL', key) ]);
    return NextResponse.json({ fedfunds, cpi });
  }catch(e:any){
    return NextResponse.json({ error: e?.message || 'failed' }, { status: 500 });
  }
}
