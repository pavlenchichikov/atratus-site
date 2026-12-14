type Sig = "BUY" | "SELL" | "WAIT";

interface Row {
  asset: string;
  sig: Sig;
  p: string;
  extra?: string;
}

const ROWS: Row[] = [
  { asset: "NVDA", sig: "BUY", p: "q=0.68", extra: "SESSION_V4  1H:EXECUTE  vol:CALM  taleb=0.31" },
  { asset: "BTC", sig: "BUY", p: "q=0.65", extra: "SESSION_V4  1H:WAIT_PB  vol:NORM  taleb=0.44" },
  { asset: "SBER", sig: "SELL", p: "q=0.34", extra: "SESSION_V4  1H:EXECUTE  vol:NORM  taleb=0.38" },
  { asset: "GOLD", sig: "BUY", p: "q=0.63", extra: "SESSION_V4  1H:WAIT_PB  vol:CALM  taleb=0.22" },
  { asset: "ASML", sig: "SELL", p: "q=0.36", extra: "SESSION_V4  1H:WAIT_PB  vol:NORM  taleb=0.49" },
  { asset: "EURUSD", sig: "WAIT", p: "q=0.51", extra: "SESSION_V4  STAY_OUT   vol:CALM  taleb=0.19" },
];

function sigColor(sig: Sig): string {
  if (sig === "BUY") return "text-neon";
  if (sig === "SELL") return "text-danger";
  return "text-muted";
}

export function Terminal() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-panel2 font-mono text-xs sm:text-sm">
      <div className="flex items-center gap-1.5 border-b border-line px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-danger/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-neon/40" />
        <span className="h-2.5 w-2.5 rounded-full bg-neon/70" />
        <span className="ml-2 text-muted">predict.py</span>
      </div>
      <div className="overflow-x-auto p-4 leading-6">
        <div className="whitespace-pre text-muted">$ python predict.py</div>
        <div className="whitespace-pre text-muted">
          {"  ATRATUS RADAR  |  846 INSTRUMENTS  |  8 MARKETS"}
        </div>
        <div className="whitespace-pre text-muted">{" "}</div>
        {ROWS.map((r) => (
          <div key={r.asset} className="whitespace-pre">
            {"  "}
            <span className="text-ink-text">{r.asset.padEnd(9)}</span>
            <span className={sigColor(r.sig)}>{r.sig.padEnd(6)}</span>
            <span className="text-muted">
              {r.p.padEnd(9)}
              {r.extra ?? ""}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
