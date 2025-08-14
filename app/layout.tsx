
export const metadata = {
  title: "BH Quant System — Full",
  description: "Live trading intelligence dashboard",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <style jsx global>{`
          :root{
            --bg:#0b0f14; --card:#111720; --ink:#e8eef6; --muted:#9db0c6;
            --accent:#6aa9ff; --ok:#36c275; --warn:#f6c04f; --bad:#ff6a6a;
          }
          *{box-sizing:border-box}
          html,body{padding:0;margin:0;height:100%;background:var(--bg);color:var(--ink);font-family:Inter,system-ui,Segoe UI,Roboto,Arial,Helvetica,sans-serif}
          a{color:inherit;text-decoration:none}
          .container{max-width:1200px;margin:0 auto;padding:16px}
          .row{display:grid;grid-template-columns:1fr 1fr;gap:16px}
          .card{background:var(--card);border:1px solid #1d2633;border-radius:16px;padding:16px;box-shadow:0 8px 30px rgba(0,0,0,.25)}
          .kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
          .kpi{background:#0d131c;border:1px solid #1e2a3b;border-radius:12px;padding:12px}
          .kpi h3{margin:0 0 6px 0;font-size:12px;color:var(--muted);font-weight:600}
          .kpi div{font-size:18px;font-weight:700}
          input,select,button{border-radius:12px;border:1px solid #223049;background:#0d131c;color:var(--ink);outline:none;padding:10px 12px}
          button{cursor:pointer;font-weight:700}
          .badge{position:fixed;right:10px;top:6px;font-size:12px;opacity:.6}
          table{width:100%;border-collapse:collapse}
          th,td{padding:10px;border-bottom:1px solid #1e2a3b;font-size:14px}
          th{text-align:left;color:#bcd0e6}
          .pill{display:inline-block;padding:4px 8px;border-radius:999px;font-size:12px;font-weight:700}
          .ok{background:#16281e;color:#86f1b1;border:1px solid #275e3a}
          .warn{background:#2a2511;color:#f9df99;border:1px solid #6a5b23}
          .bad{background:#2a1717;color:#ffb2b2;border:1px solid #6a2b2b}
          .topbar{position:sticky;top:0;background:rgba(11,15,20,.6);backdrop-filter:blur(6px);border-bottom:1px solid #1d2633;z-index:10}
          .flex{display:flex;gap:10px;align-items:center}
          .right{margin-left:auto}
        `}</style>
      </body>
    </html>
  );
}
