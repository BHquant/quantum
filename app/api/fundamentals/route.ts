
import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest){
  const { searchParams } = new URL(req.url);
  const ticker = (searchParams.get('ticker') || 'TSLA').toUpperCase();
  const key = process.env.FMP_API_KEY;
  if(!key) return NextResponse.json({ error: 'Missing FMP_API_KEY' }, { status: 500 });

  try{
    // Earnings calendar & surprises (best-effort endpoints)
    const calRes = await fetch(`https://financialmodelingprep.com/api/v3/earning_calendar?symbol=${ticker}&limit=10&apikey=${key}`);
    const cal = await calRes.json();
    const surRes = await fetch(`https://financialmodelingprep.com/api/v3/earnings-surprises/${ticker}?apikey=${key}`);
    const sur = await surRes.json();

    return NextResponse.json({ ticker, calendar: cal, surprises: sur });
  }catch(e:any){
    return NextResponse.json({ error: e?.message || 'failed' }, { status: 500 });
  }
}
