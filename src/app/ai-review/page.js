import Link from "next/link";

export default function Page() {
  return (
    <>
      <aside className="fixed left-0 top-0 h-full w-64 bg-surface-container-lowest z-50 flex flex-col justify-between shadow-[0_1px_8px_rgba(0,0,0,0.04)]"><div className="flex flex-col"><div className="h-16 px-gutter flex items-center gap-space-sm bg-surface-container-lowest"><img alt="SettleFlow Brand Logo" className="h-8 w-auto object-contain" src="https://lh3.googleusercontent.com/aida/ALJJyrCqwws_8Dp9w_8_QMuvydU-bMg7z9elglcBYWHUHG_Qr5M7S57FhNw3mAZoie0xz_FIhCo06BeS__VpDOyZoH6c6MErAOV-aKwzEYo1dPIar7m8mSOzjkkV5MzPfRMr8hjSGTrTkOjElwu9kv4_lebKdCM5nTSbUKmZV8j-l-81iV7qs_BSBwz3dfEKY_VX7MSxqIX8ECcWe6GQLexNBgoB3ehaOsR4u1L6oSbAVFH4" /><div className="flex flex-col"><span className="font-title-sm text-title-sm text-on-surface tracking-tight leading-none">SettleFlow</span><span className="font-label-caps text-label-caps text-on-surface-variant font-medium mt-1">v2.4 Testnet</span></div></div><div className="px-space-md py-space-sm"><p className="font-label-caps text-label-caps uppercase tracking-wider text-outline px-space-sm mb-space-xs">Operations</p><nav className="space-y-space-xs flex flex-col" data-active-classes="bg-surface-container text-on-surface font-semibold"><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="overview" href="/client-dashboard"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">grid_view</span><span>Overview</span></div></Link><Link aria-current="page" className="flex items-center justify-between px-space-md py-space-sm rounded-lg transition-colors bg-surface-container text-on-surface font-semibold" data-path="contracts" href="/contract-details"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">description</span><span>Contracts</span></div></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="invoices" href="/invoices"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">receipt_long</span><span>Invoices</span></div></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="milestones" href="/milestones"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">flag</span><span>Milestones</span></div></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="payments" href="/payments"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">account_balance_wallet</span><span>Payments</span></div></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="notifications" href="/notifications"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">notifications</span><span>Notifications</span></div><span className="px-space-xs py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-caps text-label-caps">3</span></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="settings" href="/settings"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">settings</span><span>Settings</span></div></Link></nav></div></div><div className="p-space-md space-y-space-sm bg-surface-container-lowest"><div className="p-space-sm rounded-lg bg-surface-container-low flex flex-col gap-space-xs"><div className="flex items-center justify-between"><span className="font-label-caps text-label-caps uppercase text-outline tracking-wider">Stellar Escrow</span><span className="flex h-2 w-2 relative"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span></span></div><div className="flex items-center justify-between font-tabular-ledger-md text-tabular-ledger-md text-on-surface"><span className="truncate font-body-sm text-body-sm text-on-surface-variant">GDK3...4B82</span><span className="font-bold">1,420.50 XLM</span></div></div><div className="grid grid-cols-2 p-1 bg-surface-container-low rounded-lg"><Link className="py-1 text-center font-label-md text-label-md rounded bg-surface-container-lowest text-on-surface shadow-[0_1px_4px_rgba(0,0,0,0.04)] font-medium" href="/client-dashboard">Client View</Link><Link className="py-1 text-center font-label-md text-label-md rounded text-on-surface-variant hover:text-on-surface font-medium transition-colors" href="/provider-dashboard">Provider</Link></div></div></aside><div className="pl-64"><header className="fixed top-0 left-64 right-0 h-16 bg-surface/80 backdrop-blur-xl z-40 flex items-center justify-between px-gutter shadow-[0_1px_8px_rgba(0,0,0,0.04)]"><div className="flex items-center gap-space-md flex-1 max-w-lg"><div className="relative w-full"><span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[18px]">search</span><input className="w-full pl-9 pr-14 py-space-xs h-9 bg-surface-container-low rounded-lg font-body-sm text-body-sm text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest" placeholder="Search contracts, invoices, milestones..." type="text" /><kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 font-label-caps text-label-caps text-outline bg-surface-container-highest px-1.5 py-0.5 rounded">⌘K</kbd></div><div className="hidden xl:flex items-center gap-space-xs px-space-sm py-1 bg-tertiary-fixed text-on-tertiary-fixed rounded-full shrink-0"><span className="material-symbols-outlined text-[14px]">lock</span><span className="font-label-caps text-label-caps font-semibold">Soroban Testnet</span></div></div><div className="flex items-center gap-space-md"><Link className="h-9 px-space-md bg-primary-container text-on-primary font-title-sm text-title-sm rounded-lg flex items-center gap-space-xs shadow-[0_1px_4px_rgba(20,36,58,0.1)] hover:bg-primary transition-colors" href="/create-contract"><span className="material-symbols-outlined text-[18px]">add</span><span>New Contract</span></Link><button className="relative p-space-xs text-on-surface-variant hover:text-on-surface transition-colors rounded-lg hover:bg-surface-container-low"><span className="material-symbols-outlined text-[20px]">notifications</span><span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-error"></span></button><div className="h-6 w-px bg-surface-container-highest"></div><div className="flex items-center gap-space-sm cursor-pointer py-1 px-space-xs rounded-lg hover:bg-surface-container-low transition-colors"><img alt="Profile" className="w-8 h-8 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjPIGOGzGM1efTLRV6d-jxDaJRve0CX68Ive1W3pr-57fvtmz1vG59eik3Ivotd59VqO827wl-_DANhpuvzQOCe4DX_mzWk5DnQpHlQx3j46AXp0D8OBDBUB4dYQaRnkVjZrfGs944UkUeTsyAgcdUDfhUXACcz9Qfu3k4yg4ww5Ni9SG_1EAtfDtD9dahOgvi9ma54bEx9I8ziIrf8Ld5BzjnXiiR3td3FUF8p_c" /><div className="hidden md:flex flex-col text-left"><span className="font-title-sm text-title-sm text-on-surface leading-tight">Amara Okafor</span><span className="font-label-caps text-label-caps text-outline leading-tight">Enterprise Client</span></div><span className="material-symbols-outlined text-outline text-[16px]">expand_more</span></div></div></header><main className="w-full pt-16 bg-surface min-h-screen"><div className="w-full px-gutter py-space-lg max-w-[1440px] mx-auto"><div className="flex flex-col w-full">

<div className="w-full bg-surface-container-high rounded-xl p-space-md shadow-sm mb-space-lg flex flex-col md:flex-row md:items-center justify-between gap-space-md">
<div className="flex items-center gap-space-md">
<div className="w-10 h-10 rounded-lg bg-secondary-container flex items-center justify-center shrink-0 shadow-sm">
<span className="material-symbols-outlined text-on-secondary" style={{"fontVariationSettings": "'FILL' 1"}}>neurology</span>
</div>
<div>
<div className="flex items-center gap-space-sm flex-wrap">
<span className="font-title-sm text-title-sm text-on-surface">AI Agreement Auditor v3.1 Neural</span>
<span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-caps text-label-caps">
<span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
            Analysis Synchronized
          </span>
<span className="inline-flex items-center px-2 py-0.5 rounded-full bg-surface-container-lowest text-on-surface-variant font-label-caps text-label-caps">
            Model Conf: 98.4%
          </span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
          1 Warning, 0 Critical Breaches, 3 Recommendations detected. Human review required prior to binding Soroban smart escrow generation.
        </p>
</div>
</div>
<div className="flex items-center gap-space-sm shrink-0">
<span className="px-space-sm py-1 rounded bg-surface-container-lowest text-on-surface-variant font-label-caps text-label-caps uppercase tracking-wider">
        Human Review Required
      </span>
<button className="w-8 h-8 rounded-lg bg-surface-container-low hover:bg-surface-container-lowest text-on-surface flex items-center justify-center transition-colors">
<span className="material-symbols-outlined text-[18px]">help_outline</span>
</button>
</div>
</div>

<div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md pb-space-lg">
<div>
<div className="flex items-center gap-space-xs text-on-surface-variant font-label-caps text-label-caps uppercase tracking-wider mb-1">
<span>Contracts</span>
<span className="material-symbols-outlined text-[12px]">chevron_right</span>
<span>CTR-8829-WDEV</span>
<span className="material-symbols-outlined text-[12px]">chevron_right</span>
<span className="text-secondary font-semibold">Audit Dossier</span>
</div>
<h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">AI Agreement Audit &amp; Risk Intelligence</h1>
<p className="font-body-md text-body-md text-on-surface-variant mt-1">
        Automated contract clause parsing and risk verification for <strong className="text-on-surface font-semibold">Website Development &amp; Smart Contract Integration</strong> (<span className="font-tabular-ledger-md text-tabular-ledger-md font-semibold text-on-surface">₦850,000.00</span>). Findings require human review.
      </p>
</div>
<div className="flex items-center gap-space-sm shrink-0">
<div className="flex items-center gap-space-xs px-3 py-1.5 rounded-lg bg-surface-container-lowest shadow-sm">
<span className="material-symbols-outlined text-secondary text-[18px]">verified_user</span>
<span className="font-label-caps text-label-caps text-on-surface font-semibold">Audit SHA-256: 7f3a...91b4</span>
</div>
<button className="px-3 py-1.5 rounded-lg bg-surface-container-lowest hover:bg-surface-container-low text-on-surface shadow-sm font-title-sm text-title-sm flex items-center gap-1.5 transition-colors">
<span className="material-symbols-outlined text-[18px]">download</span>
<span>Raw Findings</span>
</button>
</div>
</div>

<div className="grid grid-cols-1 xl:grid-cols-12 gap-space-lg items-start">

<div className="xl:col-span-7 flex flex-col gap-space-lg">

<div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm">
<div className="flex items-center justify-between mb-space-md">
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-secondary text-[22px]">analytics</span>
<h2 className="font-headline-sm text-headline-sm text-on-surface">Executive Summary &amp; Scorecard</h2>
</div>
<span className="font-label-caps text-label-caps uppercase bg-surface-container px-2 py-0.5 rounded text-on-surface-variant">Deterministic Score</span>
</div>
<div className="grid grid-cols-1 md:grid-cols-4 gap-space-md items-center">

<div className="md:col-span-1 bg-surface-container-low rounded-xl p-space-md flex flex-col items-center justify-center text-center">
<div className="relative w-20 h-20 flex items-center justify-center">
<svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
<path className="text-surface-container-highest" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3.5"></path>
<path className="text-secondary" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeDasharray="94, 100" strokeLinecap="round" strokeWidth="3.5"></path>
</svg>
<div className="absolute flex flex-col items-center justify-center">
<span className="font-headline-md text-headline-md text-on-surface font-bold leading-none">94</span>
<span className="font-label-caps text-label-caps text-on-surface-variant font-medium mt-0.5">/100</span>
</div>
</div>
<span className="mt-space-sm font-title-sm text-title-sm font-bold text-on-surface">Grade A-</span>
<span className="font-label-caps text-label-caps text-outline">Overall Health</span>
</div>

<div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-space-sm">
<div className="bg-surface-container-low p-space-md rounded-xl flex flex-col justify-between">
<div>
<div className="flex items-center justify-between mb-1">
<span className="font-label-caps text-label-caps text-on-surface-variant uppercase">Milestones</span>
<span className="material-symbols-outlined text-secondary text-[16px]">task_alt</span>
</div>
<div className="font-tabular-ledger-lg text-tabular-ledger-lg text-on-surface font-bold">100%</div>
</div>
<div className="mt-2 w-full bg-surface-container-highest h-1.5 rounded-full overflow-hidden">
<div className="bg-secondary h-full rounded-full" style={{"width": "100%"}}></div>
</div>
<span className="font-body-sm text-body-sm text-on-surface-variant mt-1 text-xs">Strict verification criteria</span>
</div>
<div className="bg-surface-container-low p-space-md rounded-xl flex flex-col justify-between">
<div>
<div className="flex items-center justify-between mb-1">
<span className="font-label-caps text-label-caps text-on-surface-variant uppercase">IP Rights</span>
<span className="material-symbols-outlined text-secondary text-[16px]">verified</span>
</div>
<div className="font-tabular-ledger-lg text-tabular-ledger-lg text-on-surface font-bold">95%</div>
</div>
<div className="mt-2 w-full bg-surface-container-highest h-1.5 rounded-full overflow-hidden">
<div className="bg-secondary h-full rounded-full" style={{"width": "95%"}}></div>
</div>
<span className="font-body-sm text-body-sm text-on-surface-variant mt-1 text-xs">Full copyright transfer</span>
</div>
<div className="bg-surface-container-low p-space-md rounded-xl flex flex-col justify-between">
<div>
<div className="flex items-center justify-between mb-1">
<span className="font-label-caps text-label-caps text-on-surface-variant uppercase">Disputes</span>
<span className="material-symbols-outlined text-secondary-container text-[16px]">gavel</span>
</div>
<div className="font-tabular-ledger-lg text-tabular-ledger-lg text-on-surface font-bold">88%</div>
</div>
<div className="mt-2 w-full bg-surface-container-highest h-1.5 rounded-full overflow-hidden">
<div className="bg-secondary-container h-full rounded-full" style={{"width": "88%"}}></div>
</div>
<span className="font-body-sm text-body-sm text-on-surface-variant mt-1 text-xs">WIPO arbitration ready</span>
</div>
</div>
</div>
</div>

<div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm">
<div className="flex items-center justify-between mb-space-md">
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-secondary text-[22px]">fact_check</span>
<h2 className="font-headline-sm text-headline-sm text-on-surface">Extracted Key Terms</h2>
</div>
<span className="font-label-caps text-label-caps text-on-surface-variant">Validated via NLP v3.1</span>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">

<div className="bg-surface-container-low p-space-md rounded-xl flex flex-col justify-between">
<div>
<div className="flex items-center gap-space-xs text-on-surface-variant mb-2">
<span className="material-symbols-outlined text-[16px]">draw</span>
<span className="font-label-caps text-label-caps uppercase tracking-wider">Scope of Work</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface font-medium">
                End-to-end web design in Figma, production responsive implementation, and Soroban Stellar testnet escrow contract deployment.
              </p>
</div>
<div className="mt-space-md pt-space-xs flex items-center justify-between text-outline">
<span className="font-label-caps text-label-caps">Deliverables: 4 items</span>
<span className="material-symbols-outlined text-[16px] text-secondary">check_circle</span>
</div>
</div>

<div className="bg-surface-container-low p-space-md rounded-xl flex flex-col justify-between">
<div>
<div className="flex items-center gap-space-xs text-on-surface-variant mb-2">
<span className="material-symbols-outlined text-[16px]">payments</span>
<span className="font-label-caps text-label-caps uppercase tracking-wider">Payment Schedule</span>
</div>
<div className="space-y-1.5 font-tabular-ledger-md text-tabular-ledger-md text-on-surface">
<div className="flex justify-between items-center text-xs">
<span>M1 (40%): UI/UX Prototype</span>
<span className="font-semibold">₦340,000</span>
</div>
<div className="flex justify-between items-center text-xs">
<span>M2 (30%): Responsive Code</span>
<span className="font-semibold">₦255,000</span>
</div>
<div className="flex justify-between items-center text-xs">
<span>M3 (30%): Stellar Escrow</span>
<span className="font-semibold">₦255,000</span>
</div>
</div>
</div>
<div className="mt-space-md pt-space-xs flex items-center justify-between text-outline">
<span className="font-label-caps text-label-caps">Total: ₦850,000</span>
<span className="font-label-caps text-label-caps text-secondary font-semibold">Tranche Sync OK</span>
</div>
</div>

<div className="bg-surface-container-low p-space-md rounded-xl flex flex-col justify-between">
<div>
<div className="flex items-center gap-space-xs text-on-surface-variant mb-2">
<span className="material-symbols-outlined text-[16px]">account_balance</span>
<span className="font-label-caps text-label-caps uppercase tracking-wider">Jurisdiction</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface font-medium">
                Federal Republic of Nigeria (Lagos State Courts) with supplementary WIPO Digital Arbitration for decentralized asset transfers.
              </p>
</div>
<div className="mt-space-md pt-space-xs flex items-center justify-between text-outline">
<span className="font-label-caps text-label-caps">Forum: Digital ADR</span>
<span className="material-symbols-outlined text-[16px] text-secondary">check_circle</span>
</div>
</div>
</div>
</div>

<div className="flex flex-col gap-space-md">
<div className="flex items-center justify-between px-space-xs">
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-secondary text-[22px]">rule</span>
<h2 className="font-headline-sm text-headline-sm text-on-surface">Clause Anomalies &amp; Audit Recommendations</h2>
</div>
<span className="font-label-caps text-label-caps text-on-surface-variant">Sorted by Risk Gravity</span>
</div>

<div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm transition-all duration-200 hover:shadow-md" id="clause-card-m2">
<div className="flex items-start justify-between gap-space-md">
<div className="flex items-start gap-space-md">
<div className="w-9 h-9 rounded-lg bg-surface-container-highest text-secondary flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-[20px]" style={{"fontVariationSettings": "'FILL' 1"}}>warning</span>
</div>
<div className="space-y-1">
<div className="flex items-center gap-space-sm flex-wrap">
<span className="font-title-sm text-title-sm text-on-surface font-bold">Ambiguous Acceptance Criteria in Milestone 2</span>
<span className="px-2 py-0.5 rounded-full bg-surface-container text-on-surface font-label-caps text-label-caps font-semibold">Clause 4.2</span>
<span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-caps text-label-caps">Risk Level: Moderate</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">
                  Current text states: <span className="text-on-surface italic bg-surface-container-low px-1.5 py-0.5 rounded">&quot;Payment disbursed upon satisfactory completion of front-end pages.&quot;</span> No response timeline or objective audit criteria specified.
                </p>
</div>
</div>
<button className="text-secondary hover:text-secondary-container transition-colors shrink-0 p-1" title="View in Document">
<span className="material-symbols-outlined text-[20px]">center_focus_strong</span>
</button>
</div>
<div className="mt-space-md bg-surface-container-low rounded-lg p-space-md flex flex-col sm:flex-row sm:items-center justify-between gap-space-md">
<div className="space-y-0.5">
<div className="flex items-center gap-space-xs text-secondary font-label-caps text-label-caps uppercase font-semibold">
<span className="material-symbols-outlined text-[14px]">auto_fix_high</span>
<span>AI Prescriptive Remedy</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface">
                Inject explicit condition: <strong className="text-secondary-container">&quot;Client has 5 business days to review deliverable; absence of written rejection triggers auto-release from escrow.&quot;</strong>
</p>
</div>
<button className="h-9 px-space-md bg-primary-container hover:bg-primary text-on-primary font-title-sm text-title-sm rounded-lg flex items-center justify-center gap-space-xs shrink-0 transition-colors shadow-sm" id="apply-btn-m2">
<span className="material-symbols-outlined text-[16px]">done_all</span>
<span>Apply Suggestion</span>
</button>
</div>
</div>

<div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm transition-all duration-200 hover:shadow-md" id="clause-card-gas">
<div className="flex items-start justify-between gap-space-md">
<div className="flex items-start gap-space-md">
<div className="w-9 h-9 rounded-lg bg-surface-container-highest text-secondary flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-[20px]">account_balance_wallet</span>
</div>
<div className="space-y-1">
<div className="flex items-center gap-space-sm flex-wrap">
<span className="font-title-sm text-title-sm text-on-surface font-bold">Stellar Gas Fee Allocation</span>
<span className="px-2 py-0.5 rounded-full bg-surface-container text-on-surface font-label-caps text-label-caps font-semibold">Clause 7.1</span>
<span className="px-2 py-0.5 rounded-full bg-surface-container-high text-on-surface-variant font-label-caps text-label-caps">Clarification</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">
                  Current text omits Soroban testnet execution fees. Stellar network stroop gas reserves currently default to contractor release invoking wallet.
                </p>
</div>
</div>
<button className="text-secondary hover:text-secondary-container transition-colors shrink-0 p-1" title="View in Document">
<span className="material-symbols-outlined text-[20px]">center_focus_strong</span>
</button>
</div>
<div className="mt-space-md bg-surface-container-low rounded-lg p-space-md flex flex-col sm:flex-row sm:items-center justify-between gap-space-md">
<div className="space-y-0.5">
<div className="flex items-center gap-space-xs text-secondary font-label-caps text-label-caps uppercase font-semibold">
<span className="material-symbols-outlined text-[14px]">tune</span>
<span>Recommended Stipulation</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface">
                Append: <strong className="text-secondary-container">&quot;Platform escrow execution base gas fees (~0.05 XLM) are automatically amortized across the Client settlement account.&quot;</strong>
</p>
</div>
<button className="h-9 px-space-md bg-surface-container hover:bg-surface-container-high text-on-surface font-title-sm text-title-sm rounded-lg flex items-center justify-center gap-space-xs shrink-0 transition-colors shadow-sm" id="accept-btn-gas">
<span className="material-symbols-outlined text-[16px]">check</span>
<span>Accept Clause</span>
</button>
</div>
</div>

<div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm">
<div className="flex items-start justify-between gap-space-md">
<div className="flex items-start gap-space-md">
<div className="w-9 h-9 rounded-lg bg-surface-container-highest text-secondary flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-[20px]">gavel</span>
</div>
<div className="space-y-1">
<div className="flex items-center gap-space-sm flex-wrap">
<span className="font-title-sm text-title-sm text-on-surface font-bold">Intellectual Property Rights Assignment</span>
<span className="px-2 py-0.5 rounded-full bg-surface-container text-on-surface font-label-caps text-label-caps font-semibold">Clause 9.0</span>
<span className="px-2 py-0.5 rounded-full bg-surface-container-high text-on-surface font-label-caps text-label-caps font-semibold">Compliant</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">
                  Full assignment of copyright, design assets, and repository ownership upon final milestone disbursement confirmed compliant with international WIPO standards.
                </p>
</div>
</div>
<span className="px-2.5 py-1 rounded-full bg-surface-container text-on-surface font-label-caps text-label-caps font-semibold shrink-0">
              Verified Perfect
            </span>
</div>
</div>
</div>

<div className="bg-surface-container-low rounded-xl p-space-md flex items-center gap-space-md">
<span className="material-symbols-outlined text-outline text-[20px] shrink-0">info</span>
<p className="font-body-sm text-body-sm text-outline">
          SettleFlow AI Auditor provides deterministic analysis based on verified commercial contract templates and Soroban smart contract escrow patterns. It does not constitute formal legal representation. Always verify jurisdiction-specific clauses.
        </p>
</div>
</div>

<div className="xl:col-span-5 flex flex-col gap-space-md sticky top-20">

<div className="bg-surface-container-lowest rounded-xl shadow-md overflow-hidden flex flex-col h-[calc(100vh-140px)] min-h-[640px]">

<div className="px-space-md py-space-sm bg-surface-container-low flex items-center justify-between gap-space-sm shrink-0">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-[18px] text-secondary">description</span>
<span className="font-title-sm text-title-sm text-on-surface truncate max-w-[200px]">CTR-8829-WDEV.legal.md</span>
</div>
<div className="flex items-center gap-1">
<button className="p-1 rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors" title="Zoom in">
<span className="material-symbols-outlined text-[16px]">zoom_in</span>
</button>
<button className="p-1 rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors" title="Zoom out">
<span className="material-symbols-outlined text-[16px]">zoom_out</span>
</button>
<span className="text-outline text-xs px-1">100%</span>
<div className="h-4 w-px bg-surface-container-highest mx-1"></div>
<button className="p-1 rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors" title="Full screen">
<span className="material-symbols-outlined text-[16px]">open_in_full</span>
</button>
</div>
</div>

<div className="px-space-md py-1.5 bg-surface-container-highest/50 flex items-center justify-between text-outline font-label-caps text-label-caps shrink-0">
<span>Stellar Soroban Escrow Binding Draft</span>
<span>Hash: c81e...29a1</span>
</div>

<div className="flex-1 overflow-y-auto p-space-lg space-y-space-md font-body-sm text-body-sm leading-relaxed text-on-surface" id="contract-scroll-container">
<div className="text-center pb-space-sm">
<p className="font-label-caps text-label-caps uppercase tracking-wider text-outline">Standard Commercial Services Agreement</p>
<h3 className="font-title-md text-title-md text-on-surface font-bold mt-1">MASTER DIGITAL WORK ORDER &amp; ESCROW PROTOCOL</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">Ref: SF-NG-2025-08492 // Stellar Ledger Testnet 2.4</p>
</div>
<div className="bg-surface-container-low p-space-sm rounded text-xs space-y-1 text-on-surface-variant">
<div className="flex justify-between"><strong>Principal (Client):</strong> <span>Apex Global Technologies Ltd (Lagos)</span></div>
<div className="flex justify-between"><strong>Contractor:</strong> <span>Oluwaseun Vance Studios</span></div>
<div className="flex justify-between"><strong>Total Value:</strong> <span className="font-semibold text-on-surface">₦850,000 NGN (1,420.50 XLM Hedged)</span></div>
</div>

<div>
<h4 className="font-title-sm text-title-sm text-on-surface font-semibold mb-1">1. Recitals &amp; Engagement</h4>
<p className="text-on-surface-variant">
              The Client engages the Contractor, and the Contractor agrees to execute and deliver custom responsive interface design, user flow engineering, and automated settlement hooks on the terms and conditions outlined herein.
            </p>
</div>

<div className="p-space-sm rounded-lg bg-surface-container-high transition-all duration-300" id="clause-target-42">
<div className="flex items-center justify-between mb-1">
<h4 className="font-title-sm text-title-sm text-on-surface font-semibold">4. Milestone Acceptance Protocol</h4>
<span className="px-1.5 py-0.5 rounded bg-surface-container text-on-surface font-label-caps text-label-caps">Flagged Clause 4.2</span>
</div>
<p className="text-on-surface-variant">
              4.1 Deliverables shall be transferred sequentially via the designated Git repository.
            </p>
<p className="mt-1 text-on-surface p-2 rounded bg-surface-container-lowest font-medium" id="target-text-42">
              4.2 Payment disbursed upon satisfactory completion of front-end pages.
            </p>
<div className="hidden mt-2 p-2 rounded bg-surface-container-lowest text-xs text-on-surface" id="patch-banner-42">
<span className="font-semibold text-secondary flex items-center gap-1">
<span className="material-symbols-outlined text-[14px]">auto_fix_high</span> Applied AI Amendment:
              </span>
<span className="block mt-0.5">&quot;Client has 5 business days to review deliverable; absence of written rejection triggers auto-release from escrow.&quot;</span>
</div>
</div>

<div className="p-space-sm rounded-lg bg-surface-container-high transition-all duration-300" id="clause-target-71">
<div className="flex items-center justify-between mb-1">
<h4 className="font-title-sm text-title-sm text-on-surface font-semibold">7. Cryptographic Escrow &amp; Gas Stipulations</h4>
<span className="px-1.5 py-0.5 rounded bg-surface-container text-on-surface font-label-caps text-label-caps">Audit Point 7.1</span>
</div>
<p className="text-on-surface-variant" id="target-text-71">
              7.1 Funds shall be held in locked multi-signature smart contract escrow GDK3...4B82 on Soroban Stellar testnet until milestone approvals are cryptographic signed.
            </p>
<div className="hidden mt-2 p-2 rounded bg-surface-container-lowest text-xs text-on-surface" id="patch-banner-71">
<span className="font-semibold text-secondary flex items-center gap-1">
<span className="material-symbols-outlined text-[14px]">tune</span> Gas Stipulation Appended:
              </span>
<span className="block mt-0.5">&quot;Platform escrow execution base gas fees (~0.05 XLM) are automatically amortized across the Client settlement account.&quot;</span>
</div>
</div>

<div className="p-space-sm rounded-lg bg-surface-container-low">
<div className="flex items-center justify-between mb-1">
<h4 className="font-title-sm text-title-sm text-on-surface font-semibold">9. Intellectual Property Vesting</h4>
<span className="px-1.5 py-0.5 rounded bg-surface-container text-on-surface font-label-caps text-label-caps">Verified</span>
</div>
<p className="text-on-surface-variant">
              9.1 Contractor warrants that all work product is original. Upon full and final settlement of Milestone 3, all worldwide copyright, trademarks, and associated proprietary interests transfer irrevocably to Client.
            </p>
</div>

<div>
<h4 className="font-title-sm text-title-sm text-on-surface font-semibold mb-1">12. Dispute Resolution &amp; Arbitration</h4>
<p className="text-on-surface-variant">
              12.1 Any dispute arising out of or in connection with this agreement shall be settled through expedited online arbitration under the WIPO Digital Mediation Framework, binding under the laws of Lagos State.
            </p>
</div>
<div className="pt-space-md flex items-center justify-between text-xs text-outline">
<span>[End of Working Agreement Preview]</span>
<span>Page 1 of 1</span>
</div>
</div>

<div className="p-space-md bg-surface-container-low shrink-0 flex items-center justify-between">
<div className="flex items-center gap-space-xs text-xs text-on-surface-variant">
<span className="w-2 h-2 rounded-full bg-secondary"></span>
<span id="doc-sync-status">2 pending suggestions in queue</span>
</div>
<button className="text-xs text-outline hover:text-on-surface transition-colors font-label-caps">
            Reset Annotations
          </button>
</div>
</div>
</div>
</div>

<div className="sticky bottom-4 z-30 mt-space-lg w-full bg-surface-container-lowest/95 backdrop-blur-md rounded-xl p-space-md shadow-xl flex flex-col sm:flex-row items-center justify-between gap-space-md">
<div className="flex items-center gap-space-md w-full sm:w-auto">
<div className="w-9 h-9 rounded-lg bg-secondary-container text-on-secondary flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-[20px]">verified</span>
</div>
<div>
<p className="font-title-sm text-title-sm text-on-surface font-bold leading-tight">Ready for Smart Escrow Generation</p>
<p className="font-body-sm text-body-sm text-on-surface-variant">Soroban Testnet Contract: ₦850,000.00 • 3 Milestones</p>
</div>
</div>
<div className="flex items-center gap-space-sm w-full sm:w-auto justify-end flex-wrap">
<button className="h-9 px-space-md bg-surface-container hover:bg-surface-container-high text-on-surface font-title-sm text-title-sm rounded-lg flex items-center gap-space-xs transition-colors shadow-sm">
<span className="material-symbols-outlined text-[18px]">edit_note</span>
<span>Reject &amp; Edit Contract</span>
</button>
<button className="h-9 px-space-md bg-surface-container hover:bg-surface-container-high text-on-surface font-title-sm text-title-sm rounded-lg flex items-center gap-space-xs transition-colors shadow-sm">
<span className="material-symbols-outlined text-[18px]">picture_as_pdf</span>
<span>Export Audit Certificate (PDF)</span>
</button>
<Link className="h-9 px-space-lg bg-secondary hover:bg-secondary-container text-on-secondary font-title-sm text-title-sm rounded-lg flex items-center gap-space-xs transition-all shadow-md" id="escrow-submit-btn" href="/escrow-funding">
<span>Approve AI Findings &amp; Proceed to Escrow</span>
<span className="material-symbols-outlined text-[18px]">arrow_forward</span>
</Link>
</div>
</div>


</div></div></main></div>
    </>
  );
}
