import type { Strings } from "./types";

export const en: Strings = {
  nav: {
    features: "Features",
    how: "How it works",
    research: "Validation",
    universe: "Universe",
    signals: "Signals",
    screenshots: "Screenshots",
    tech: "Tech",
    github: "GitHub",
  },
  hero: {
    badge: "Signals only. Execution stays manual.",
    tagline: "Multi-asset quantitative signal and execution-policy engine",
    summary:
      "Atratus covers 846 instruments across 8 markets (35 groups and 21 sectors) with cross-sectional Session Split v4 ensembles, continuous 1H reinforcement learning, Volatility Regime v4 controls, BH-FDR technical analysis, and a bilingual FastAPI dashboard. Signals and risk analytics only — execution stays in your own broker.",
    highlights: [
      "846 instruments",
      "Session Split v4",
      "Universal 1H RL",
      "Volatility Regime v4",
    ],
    ctaPrimary: "View on GitHub",
    ctaSecondary: "See it in action",
    ctaWindows: "Windows (.exe)",
    ctaMacos: "macOS (.dmg)",
    note: "Research and educational project. Not financial advice.",
  },
  metrics: {
    heading: "Built for scale",
    items: [
      { value: "846", label: "instruments tracked" },
      { value: "8", label: "markets (35 groups, 21 sectors)" },
      { value: "98", label: "HAR-CJ volatility features" },
      { value: "3000+", label: "automated tests" },
      { value: "15y", label: "daily + 1H history" },
      { value: "0", label: "auto-execution — signals only" },
    ],
  },
  features: {
    kicker: "Capabilities",
    heading: "What it does",
    sub: "Every layer is independently validated out of sample and tracked in the open-source repository.",
    items: [
      {
        title: "Session Split v4 & Timing",
        body: "Primary radar (~20–25s full-universe scan) decomposing moves into overnight gaps, intraday sessions, and full days across 8 markets using 5 tree heads (LightGBM, ExtraTrees, LGBM-Huber, CatBoostClassifier, CatBoost-Huber + BIS carry for FX), PyTorch Transformer/GRU sequence models, causal filters, and held-out ENTER / HOLD / EXIT / STAY_OUT rules.",
      },
      {
        title: "Universal 1H Reinforcement Learning",
        body: "Coordinates three cross-market 1H policies across all instruments: continuous Shreve-Soner no-trade bands (DPG), offline Double-IQL advantage and sizing estimates, and finite-horizon Snell optimal stopping (EXECUTE NOW vs WAIT PULLBACK) reconciled hourly in SQLite.",
      },
      {
        title: "Volatility Regime v4 & Risk Gating",
        body: "98 causal HAR-CJ features (bipower variation, jump decomposition, Parkinson, Rogers-Satchell, Garman-Klass, Yang-Zhang, EWMA, VIX, and cross-sectional group state) in a global LightGBM + CatBoost + Huber ensemble plus 8 group specialists calibrated to <= 0.22 calm / >= 0.78 rough bands, paired with Kelly sizing and Taleb tail-risk gates (0.70 / 0.85).",
      },
      {
        title: "Confluence Engine",
        body: "Unifies Session Split v4, 8-market Session Timing, Hybrid Rank v2, Volatility Regime v4, and 1H Universal RL execution into high-conviction confluence calls with live outcome attribution across layers.",
      },
      {
        title: "Sniper Trade Levels",
        body: "Turns active BUY / SELL calls into concrete numbers: ATR entry zones, trailing/breakeven stops, take-profit targets, and stop-bounded position sizes (levels_policy.json), continuously reconciled against realized bars in level_log.",
      },
      {
        title: "Stage-2 BH-FDR Technical Analysis",
        body: "Screens chart patterns, candlestick structures, support/resistance clusters, and trend systems through strict chronological holdout validation and Benjamini-Hochberg FDR control. Only statistically proven rules reach live signals.",
      },
      {
        title: "Cross-Sectional & Value Overlays",
        body: "5-day Hybrid Rank v2 (trees + Transformer/GRU across 8 groups), multi-horizon Model Rank (5–250d), 12-month Relative Strength, Friday-aligned sector rotation, 20d/60d/120d correlation stress alerts, and a 60-day Guru Council overlay (Lynch, Buffett, Graham, Munger).",
      },
      {
        title: "Instant Bilingual Dashboard",
        body: "FastAPI web UI with instant EN / RU switching reading precomputed SQLite snapshots: /today, /radar, /sessions, /rl, /intraday, /levels, /ta, /risk, /research, plus full JSON APIs under /api/... and Ctrl/Cmd + K navigation.",
      },
      {
        title: "Desktop Apps (Windows & macOS)",
        body: "Native Windows installer (Atratus-Setup.exe via Inno Setup 6 with CPU / NVIDIA CUDA choice) and macOS disk image (Atratus-macOS.dmg with Atratus.app), each provisioning an isolated Python 3.12 .venv automatically via uv.",
      },
    ],
  },
  how: {
    kicker: "Pipeline",
    heading: "How it works",
    sub: "From raw daily & 1H quotes to risk-gated, auditable action sheets.",
    steps: [
      {
        title: "Data",
        body: "Incremental daily/weekly quotes from Yahoo Finance, MOEX ISS, and Binance plus 1H OHLCV bars, market breadth, and FINRA short volume stored in SQLite (market.db, intraday.db).",
      },
      {
        title: "Session & Rank",
        body: "Cross-sectional Session Split v4 (5 tree heads + Transformer/GRU) and 5-day Hybrid Rank v2 score every market in ~20–25 seconds.",
      },
      {
        title: "Volatility & Levels",
        body: "Volatility Regime v4 computes 98 HAR-CJ features to gauge 5-day turbulence, while Sniper Levels maps signals to ATR entry zones, stops, targets, and R:R.",
      },
      {
        title: "1H RL & Confluence",
        body: "Universal 1H RL (DPG, Double-IQL, Snell optimal stopping) times entry execution, and the Confluence Engine filters aligned multi-layer signals.",
      },
      {
        title: "Risk Gate & Audit",
        body: "Kelly sizing and the Taleb tail-risk gate cap exposure before display, while live reconcilers verify every call against realized market returns.",
      },
    ],
    terminalCaption: "Example radar snapshot from predict.py",
  },
  research: {
    kicker: "Statistical rigor",
    heading: "Policy audit & live reconciliation",
    sub: "Every policy clears out-of-sample gates — and keeps proving itself against live market facts.",
    lead: "Trading models fail silently when offline backtests diverge from live execution. Atratus separates directional modeling from timing, sizing, and trade filtering so every policy is audited independently on chronological holdouts and continuously reconciled against live SQLite logs.",
    points: [
      {
        title: "Chronological walk-forward splits",
        body: "Training, calibration, and out-of-sample evaluation respect strict time order with commissions, slippage, and embargo gaps to prevent look-ahead leakage.",
      },
      {
        title: "BH-FDR & Wilson 95% lower bounds",
        body: "Technical rules require Benjamini-Hochberg false-discovery control, and live policies are judged by Wilson 95% confidence lower bounds rather than raw hit-rate spikes.",
      },
      {
        title: "Multi-layer confluence attribution",
        body: "The audit matrix tracks realized performance across Session Split, Session Timing, Sniper Levels, BH-FDR TA, and 1H Universal RL individually and in confluence.",
      },
      {
        title: "Rolling 60-day drift quarantine",
        body: "policy_status.json and performance trackers monitor rolling 60-day calibration and realized accuracy, flagging or quarantining degrading legs automatically.",
      },
    ],
    gateTitle: "Live accuracy & promotion gates",
    gateBody:
      "Policies must clear strict profit-factor, net basis-point, sample-size, and hit-rate floors on held-out windows before promotion — and live signals pass through per-asset trust and Taleb tail-risk gates with execution always left to you.",
  },
  universe: {
    kicker: "Coverage",
    heading: "Asset universe",
    sub: "846 instruments across 8 markets, 35 groups, and 21 sectors.",
    classes: [
      { name: "US equities", count: "306", examples: "NVDA, AAPL, MSFT, AMZN, META, LLY" },
      { name: "Russian / MOEX", count: "180", examples: "SBER, GAZP, LKOH, ROSN, NVTK, PLZL" },
      { name: "European equities", count: "123", examples: "ASML, LVMH, SAP, NOVO, AZN, SHELL" },
      { name: "ETFs", count: "84", examples: "AGG, BND, HYG, LQD, IEF, JNK" },
      { name: "Indices, rates & vol", count: "56", examples: "SP500, NASDAQ, DOW, NIKKEI, VIX, TNX" },
      { name: "Crypto", count: "34", examples: "BTC, ETH, SOL, XRP, TON, BNB" },
      { name: "Forex", count: "34", examples: "EURUSD, GBPUSD, USDJPY, USDCHF, USDRUB" },
      { name: "Commodities", count: "29", examples: "GOLD, SILVER, OIL, BRENT, COPPER, GAS" },
    ],
  },
  shots: {
    kicker: "The product",
    heading: "Inside the dashboard",
    sub: "The FastAPI web UI — live regime, session signals, trade levels, and accuracy tracking.",
    captions: [
      {
        title: "Signal radar",
        body: "Market regime and breadth gauges, accuracy leaders, and high-conviction live signals with verified track records.",
      },
      {
        title: "Per-asset detail",
        body: "Candlesticks with model consensus, calibrated thresholds, Sniper ATR levels, and champion trust status.",
      },
      {
        title: "Signals on the price",
        body: "Historical BUY / SELL calls plotted directly on price history across selectable lookback windows.",
      },
    ],
  },
  tech: {
    kicker: "Under the hood",
    heading: "Tech stack",
    sub: "Python quantitative core with native Windows and macOS desktop installers.",
    groups: [
      {
        group: "ML & Reinforcement Learning",
        items: ["LightGBM", "CatBoost", "PyTorch (Transformer / GRU / DPG)", "scikit-learn", "Double-IQL & Snell", "scipy"],
      },
      {
        group: "Serving & Desktop",
        items: ["FastAPI", "Uvicorn", "Jinja2", "Windows Inno Setup 6", "macOS .dmg (Atratus.app)", "uv"],
      },
      {
        group: "Data & Storage",
        items: ["pandas", "numpy", "SQLite (market.db / intraday.db)", "Yahoo Finance", "MOEX ISS", "Binance & FINRA"],
      },
      {
        group: "Quality & Delivery",
        items: ["Ruff", "pytest (3,000+ tests)", "GitHub Actions CI", "GitHub Releases"],
      },
    ],
  },
  footer: {
    disclaimerTitle: "Disclaimer",
    disclaimer:
      "Atratus is a research and educational project. Its output is a set of statistical model estimates, not financial advice and not a recommendation to buy or sell any security. Markets carry substantial risk of loss. The software is provided as is, without warranty of any kind.",
    license: "PolyForm Noncommercial License 1.0.0. Commercial use requires a separate license.",
    repo: "Source on GitHub",
    contact: "Contact",
    builtWith: "Built with React, Vite and Tailwind CSS.",
  },
  signals: {
    kicker: "Live",
    heading: "Live signals",
    sub: "Anonymized aggregates are public. Per-asset signals open after sign-in.",
    asOf: "Data as of",
    buy: "BUY",
    sell: "SELL",
    wait: "WAIT",
    accuracy: "verified accuracy",
    breadth: "market breadth",
    signInCta: "Sign in to see the per-asset signals",
    emailPlaceholder: "you@email.com",
    consent: "I agree to the Privacy Notice and understand this is not investment advice.",
    privacyLink: "Privacy Notice",
    send: "Email me a sign-in link",
    sending: "Sending...",
    linkSent: "Check your inbox for the sign-in link.",
    signedInAs: "Signed in as",
    signOut: "Sign out",
    pending: "Your access is pending. Contact the author to be added to the allow-list.",
    colAsset: "Asset",
    colAction: "Signal",
    colProb: "Prob",
    colMode: "Mode",
    colTaleb: "Tail risk",
    colAcc: "Accuracy",
    empty: "No signals in the latest snapshot yet.",
    notConfigured: "The signals feed is being connected.",
    disclaimer: "Model estimates, not investment advice.",
  },
  privacy: {
    heading: "Privacy Notice",
    body: "To open the signals you sign in with your email. That email is the only personal data stored, solely to control access. It is held on Supabase (EU region) only while your access is active. No tracking, no sharing, no marketing. To have your email removed, write to the contact address and it is deleted from authentication and the allow-list.",
  },
};
