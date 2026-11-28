import Link from "next/link";

export default function Page() {
  return (
    <>
      <aside className="fixed left-0 top-0 h-full w-64 bg-surface-container-lowest z-50 flex flex-col justify-between shadow-[0_1px_8px_rgba(0,0,0,0.04)]"><div className="flex flex-col"><div className="h-16 px-gutter flex items-center gap-space-sm bg-surface-container-lowest"><img alt="SettleFlow Brand Logo" className="h-8 w-auto object-contain" src="https://lh3.googleusercontent.com/aida/ALJJyrCqwws_8Dp9w_8_QMuvydU-bMg7z9elglcBYWHUHG_Qr5M7S57FhNw3mAZoie0xz_FIhCo06BeS__VpDOyZoH6c6MErAOV-aKwzEYo1dPIar7m8mSOzjkkV5MzPfRMr8hjSGTrTkOjElwu9kv4_lebKdCM5nTSbUKmZV8j-l-81iV7qs_BSBwz3dfEKY_VX7MSxqIX8ECcWe6GQLexNBgoB3ehaOsR4u1L6oSbAVFH4" /><div className="flex flex-col"><span className="font-title-sm text-title-sm text-on-surface tracking-tight leading-none">SettleFlow</span><span className="font-label-caps text-label-caps text-on-surface-variant font-medium mt-1">v2.4 Testnet</span></div></div><div className="px-space-md py-space-sm"><p className="font-label-caps text-label-caps uppercase tracking-wider text-outline px-space-sm mb-space-xs">Operations</p><nav className="space-y-space-xs flex flex-col" data-active-classes="bg-surface-container text-on-surface font-semibold"><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="overview" href="/client-dashboard"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">grid_view</span><span>Overview</span></div></Link><Link aria-current="page" className="flex items-center justify-between px-space-md py-space-sm rounded-lg transition-colors bg-surface-container text-on-surface font-semibold" data-path="contracts" href="/contract-details"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">description</span><span>Contracts</span></div></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="invoices" href="/invoices"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">receipt_long</span><span>Invoices</span></div></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="milestones" href="/milestones"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">flag</span><span>Milestones</span></div></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="payments" href="/payments"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">account_balance_wallet</span><span>Payments</span></div></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="notifications" href="/notifications"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">notifications</span><span>Notifications</span></div><span className="px-space-xs py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-caps text-label-caps">3</span></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="settings" href="/settings"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">settings</span><span>Settings</span></div></Link></nav></div></div><div className="p-space-md space-y-space-sm bg-surface-container-lowest"><div className="p-space-sm rounded-lg bg-surface-container-low flex flex-col gap-space-xs"><div className="flex items-center justify-between"><span className="font-label-caps text-label-caps uppercase text-outline tracking-wider">Stellar Escrow</span><span className="flex h-2 w-2 relative"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span></span></div><div className="flex items-center justify-between font-tabular-ledger-md text-tabular-ledger-md text-on-surface"><span className="truncate font-body-sm text-body-sm text-on-surface-variant">GDK3...4B82</span><span className="font-bold">1,420.50 XLM</span></div></div><div className="grid grid-cols-2 p-1 bg-surface-container-low rounded-lg"><Link className="py-1 text-center font-label-md text-label-md rounded bg-surface-container-lowest text-on-surface shadow-[0_1px_4px_rgba(0,0,0,0.04)] font-medium" href="/client-dashboard">Client View</Link><Link className="py-1 text-center font-label-md text-label-md rounded text-on-surface-variant hover:text-on-surface font-medium transition-colors" href="/provider-dashboard">Provider</Link></div></div></aside><div className="pl-64"><header className="fixed top-0 left-64 right-0 h-16 bg-surface/80 backdrop-blur-xl z-40 flex items-center justify-between px-gutter shadow-[0_1px_8px_rgba(0,0,0,0.04)]"><div className="flex items-center gap-space-md flex-1 max-w-lg"><div className="relative w-full"><span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[18px]">search</span><input className="w-full pl-9 pr-14 py-space-xs h-9 bg-surface-container-low rounded-lg font-body-sm text-body-sm text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest" placeholder="Search contracts, invoices, milestones..." type="text" /><kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 font-label-caps text-label-caps text-outline bg-surface-container-highest px-1.5 py-0.5 rounded">⌘K</kbd></div><div className="hidden xl:flex items-center gap-space-xs px-space-sm py-1 bg-tertiary-fixed text-on-tertiary-fixed rounded-full shrink-0"><span className="material-symbols-outlined text-[14px]">lock</span><span className="font-label-caps text-label-caps font-semibold">Soroban Testnet</span></div></div><div className="flex items-center gap-space-md"><Link className="h-9 px-space-md bg-primary-container text-on-primary font-title-sm text-title-sm rounded-lg flex items-center gap-space-xs shadow-[0_1px_4px_rgba(20,36,58,0.1)] hover:bg-primary transition-colors" href="/create-contract"><span className="material-symbols-outlined text-[18px]">add</span><span>New Contract</span></Link><button className="relative p-space-xs text-on-surface-variant hover:text-on-surface transition-colors rounded-lg hover:bg-surface-container-low"><span className="material-symbols-outlined text-[20px]">notifications</span><span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-error"></span></button><div className="h-6 w-px bg-surface-container-highest"></div><div className="flex items-center gap-space-sm cursor-pointer py-1 px-space-xs rounded-lg hover:bg-surface-container-low transition-colors"><img alt="Profile" className="w-8 h-8 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjPIGOGzGM1efTLRV6d-jxDaJRve0CX68Ive1W3pr-57fvtmz1vG59eik3Ivotd59VqO827wl-_DANhpuvzQOCe4DX_mzWk5DnQpHlQx3j46AXp0D8OBDBUB4dYQaRnkVjZrfGs944UkUeTsyAgcdUDfhUXACcz9Qfu3k4yg4ww5Ni9SG_1EAtfDtD9dahOgvi9ma54bEx9I8ziIrf8Ld5BzjnXiiR3td3FUF8p_c" /><div className="hidden md:flex flex-col text-left"><span className="font-title-sm text-title-sm text-on-surface leading-tight">Amara Okafor</span><span className="font-label-caps text-label-caps text-outline leading-tight">Enterprise Client</span></div><span className="material-symbols-outlined text-outline text-[16px]">expand_more</span></div></div></header><main className="w-full pt-16 bg-surface min-h-screen"><div className="w-full px-gutter py-space-lg max-w-[1440px] mx-auto"><div className="flex flex-col w-full">

<div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-lg">
<div className="flex flex-col gap-space-xs">
<div className="flex items-center gap-space-xs font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">
<a className="hover:text-secondary transition-colors" href="#">Contracts</a>
<span className="material-symbols-outlined text-[14px]">chevron_right</span>
<span className="text-on-surface font-semibold">SF-NGR-2024-098</span>
</div>
<div className="flex flex-wrap items-center gap-space-sm mt-0.5">
<h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">Website Development &amp; Design System</h1>
<div className="flex items-center gap-space-xs px-space-sm py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-caps text-label-caps font-semibold shadow-sm">
<span className="material-symbols-outlined text-[14px]" style={{"fontVariationSettings": "'FILL' 1"}}>lock</span>
<span>Active Escrow (Stellar Testnet)</span>
</div>
<div className="flex items-center gap-space-xs px-space-sm py-0.5 rounded-full bg-surface-container-high text-on-surface-variant font-label-caps text-label-caps">
<span className="material-symbols-outlined text-[13px] text-secondary">verified</span>
<span>Verified Contract #SF-098</span>
</div>
</div>
</div>

<div className="flex items-center gap-space-xs flex-wrap shrink-0">
<button className="h-9 px-space-md bg-surface-container-lowest text-on-surface hover:bg-surface-container-low transition-colors rounded-lg font-title-sm text-title-sm flex items-center gap-space-xs shadow-sm">
<span className="material-symbols-outlined text-[18px] text-on-surface-variant">download</span>
<span>Download PDF</span>
</button>
<Link className="h-9 px-space-md bg-surface-container-lowest text-on-surface hover:bg-surface-container-low transition-colors rounded-lg font-title-sm text-title-sm flex items-center gap-space-xs shadow-sm" href="/provider-dashboard">
<span className="material-symbols-outlined text-[18px] text-on-surface-variant">forum</span>
<span>Contact Provider</span>
</Link>
<Link className="h-9 px-space-md bg-primary-container text-on-primary hover:bg-primary transition-colors rounded-lg font-title-sm text-title-sm flex items-center gap-space-xs shadow-sm" href="/escrow-funding">
<span className="material-symbols-outlined text-[18px]">account_balance_wallet</span>
<span>Deposit Funds</span>
</Link>
<button className="h-9 w-9 bg-surface-container-lowest text-on-surface-variant hover:text-on-surface transition-colors rounded-lg flex items-center justify-center shadow-sm">
<span className="material-symbols-outlined text-[20px]">more_vert</span>
</button>
</div>
</div>

<div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm mb-space-lg relative overflow-hidden">
<div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg">

<div className="lg:col-span-5 flex flex-col justify-between space-y-space-md pr-0 lg:pr-space-md">
<div className="flex items-start justify-between">
<div className="flex flex-col">
<span className="font-label-caps text-label-caps uppercase text-on-surface-variant tracking-wider">Total Contract Commitment</span>
<div className="flex items-baseline gap-space-xs mt-1">
<span className="font-display-hero text-display-hero text-on-surface tracking-tight">₦850,000</span>
<span className="font-tabular-ledger-md text-tabular-ledger-md text-on-surface-variant">NGN</span>
</div>
</div>
<div className="flex items-center gap-space-xs px-2.5 py-1 rounded-lg bg-surface-container-low text-on-surface font-tabular-ledger-md text-tabular-ledger-md shadow-sm">
<span className="material-symbols-outlined text-[16px] text-secondary">token</span>
<span>3,420 XLM Testnet</span>
</div>
</div>

<div className="space-y-space-xs">
<div className="flex justify-between items-center font-label-md text-label-md">
<div className="flex items-center gap-space-xs">
<span className="w-2 h-2 rounded-full bg-secondary"></span>
<span className="text-on-surface font-medium">Disbursed: ₦340,000 (40%)</span>
</div>
<div className="flex items-center gap-space-xs">
<span className="w-2 h-2 rounded-full bg-tertiary-fixed-dim"></span>
<span className="text-on-surface-variant">In Escrow: ₦510,000 (60%)</span>
</div>
</div>
<div className="w-full h-2.5 bg-surface-container-highest rounded-full overflow-hidden flex">
<div className="h-full bg-secondary transition-all duration-500" style={{"width": "40%"}}></div>
<div className="h-full bg-secondary-fixed transition-all duration-500" style={{"width": "60%"}}></div>
</div>
<div className="flex items-center justify-between text-on-surface-variant font-label-caps text-label-caps">
<span>Milestone 1 finalized</span>
<span>2 milestones remaining</span>
</div>
</div>
</div>

<div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-space-md pt-space-md lg:pt-0">

<div className="bg-surface-container-low p-space-md rounded-lg flex flex-col justify-between space-y-space-sm">
<div className="flex items-center justify-between">
<span className="font-label-caps text-label-caps uppercase text-on-surface-variant font-semibold">Client</span>
<span className="material-symbols-outlined text-[16px] text-secondary">verified_user</span>
</div>
<div className="flex items-center gap-space-sm">
<img className="w-10 h-10 rounded-full object-cover shadow-sm shrink-0" data-alt="Portrait of Amara Okafor, sophisticated Nigerian tech investor and executive, modern minimalist office background with ambient lighting, high sharpness studio capture" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBzaUOi7c_KIJDP_xHkpOtDfU1DWKABlMemEk4HjQjwWAhtwdYdmyVdBI1INqRu7sBA_IE6tZzhA-8bY0xJp6Zj0_Qfq0zKRitMcWYntGsvoab4PRjR-anwGFo0mGunAxE6CwD-pT9qsXBSbov-0Faz-AIySHnO-Z96IGkaoaJ8QvJ4HqIRpxi97nReXuqPH3mTZA-VsEGhhf-c8TiZY5rkOiUbQhGyKRphUC5BZGI" />
<div className="min-w-0">
<p className="font-title-sm text-title-sm text-on-surface truncate font-semibold">Amara Okafor</p>
<p className="font-body-sm text-body-sm text-on-surface-variant truncate">Okafor Capital / FinTech</p>
</div>
</div>
<div className="pt-1 flex items-center justify-between font-label-caps text-label-caps text-on-surface-variant">
<span>Signatory</span>
<span className="text-secondary font-semibold">KYC Level 3</span>
</div>
</div>

<div className="bg-surface-container-low p-space-md rounded-lg flex flex-col justify-between space-y-space-sm">
<div className="flex items-center justify-between">
<span className="font-label-caps text-label-caps uppercase text-on-surface-variant font-semibold">Contractor</span>
<span className="material-symbols-outlined text-[16px] text-on-surface-variant">badge</span>
</div>
<div className="flex items-center gap-space-sm">
<div className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center text-on-surface font-title-sm text-title-sm font-bold shrink-0">
              KS
            </div>
<div className="min-w-0">
<p className="font-title-sm text-title-sm text-on-surface truncate font-semibold">Kenechukwu Studio</p>
<p className="font-body-sm text-body-sm text-on-surface-variant truncate">Lead Fullstack &amp; UI</p>
</div>
</div>
<div className="pt-1 flex items-center justify-between font-label-caps text-label-caps text-on-surface-variant font-tabular-ledger-md">
<span>Stellar Address</span>
<span className="text-on-surface font-mono font-medium truncate max-w-[70px]">GD8N...9A21</span>
</div>
</div>

<div className="bg-surface-container-low p-space-md rounded-lg flex flex-col justify-between space-y-space-sm">
<div className="flex items-center justify-between">
<span className="font-label-caps text-label-caps uppercase text-on-surface-variant font-semibold">Audit Engine</span>
<span className="material-symbols-outlined text-[16px] text-secondary">smart_toy</span>
</div>
<div className="flex items-center gap-space-sm">
<div className="w-10 h-10 rounded-full bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed font-title-sm text-title-sm shrink-0">
<span className="material-symbols-outlined text-[20px]">auto_awesome</span>
</div>
<div className="min-w-0">
<p className="font-title-sm text-title-sm text-on-surface truncate font-semibold">SettleFlow AI v3.1</p>
<p className="font-body-sm text-body-sm text-secondary truncate font-medium">18/18 Checks Passed</p>
</div>
</div>
<div className="pt-1 flex items-center justify-between font-label-caps text-label-caps text-on-surface-variant">
<span>Confidence</span>
<span className="text-on-surface font-bold">99.8% Solvency</span>
</div>
</div>
</div>
</div>
</div>

<div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg">

<div className="lg:col-span-8 space-y-space-md">
<div className="flex items-center justify-between mb-space-xs">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-[20px] text-secondary">timeline</span>
<h2 className="font-title-md text-title-md text-on-surface">Milestone Execution Pipeline</h2>
</div>
<span className="font-label-caps text-label-caps text-on-surface-variant uppercase">Escrow Protocol v2.4</span>
</div>

<div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm transition-all">
<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm mb-space-sm">
<div className="flex items-center gap-space-sm">
<div className="w-7 h-7 rounded-full bg-surface-container-highest text-secondary flex items-center justify-center font-bold text-label-md">
<span className="material-symbols-outlined text-[18px]">check</span>
</div>
<div>
<span className="font-label-caps text-label-caps uppercase text-on-surface-variant font-semibold">Milestone 01</span>
<h3 className="font-title-md text-title-md text-on-surface font-semibold">Kickoff &amp; System Architecture</h3>
</div>
</div>
<div className="flex items-center gap-space-xs sm:text-right">
<div className="px-2.5 py-0.5 rounded-full bg-surface-container-low text-on-surface-variant font-label-caps text-label-caps flex items-center gap-1">
<span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
<span>Settled &amp; Paid</span>
</div>
<span className="font-tabular-ledger-lg text-tabular-ledger-lg text-on-surface font-bold ml-2">₦340,000</span>
</div>
</div>
<p className="font-body-md text-body-md text-on-surface-variant mb-space-md">
          Technical specifications, AWS infrastructure schematics, database schemas, and Soroban escrow transaction models approved by enterprise audit committee.
        </p>
<div className="p-space-sm rounded-lg bg-surface-container-low flex flex-col sm:flex-row items-start sm:items-center justify-between gap-space-xs font-tabular-ledger-md text-tabular-ledger-md text-on-surface-variant">
<div className="flex items-center gap-space-xs truncate">
<span className="material-symbols-outlined text-[16px] text-secondary">done_all</span>
<span className="text-on-surface">Disbursed Oct 14, 2024</span>
<span className="text-on-surface-variant">via Stellar Soroban</span>
</div>
<a className="text-secondary hover:underline flex items-center gap-0.5 font-label-caps text-label-caps uppercase font-semibold" href="#">
<span>Tx Hash: 0x9f18...d4e2</span>
<span className="material-symbols-outlined text-[14px]">open_in_new</span>
</a>
</div>
</div>

<div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-md relative overflow-hidden">

<div className="flex flex-col sm:flex-row sm:items-start justify-between gap-space-sm mb-space-sm">
<div className="flex items-start gap-space-sm">
<div className="w-7 h-7 rounded-full bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center font-bold text-label-md shrink-0 mt-0.5">
<span>02</span>
</div>
<div>
<div className="flex items-center gap-space-xs flex-wrap">
<span className="font-label-caps text-label-caps uppercase text-secondary font-bold">Milestone 02 • In Review</span>
<span className="px-2 py-0.5 rounded-full bg-surface-container text-on-surface font-label-caps text-label-caps flex items-center gap-1 font-semibold">
<span className="animate-pulse w-1.5 h-1.5 rounded-full bg-secondary"></span>
<span>Awaiting Client Sign-off</span>
</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-on-surface font-semibold mt-1">UI Design System &amp; Component Library</h3>
</div>
</div>
<div className="flex flex-col sm:items-end">
<span className="font-tabular-ledger-lg text-tabular-ledger-lg text-on-surface font-bold">₦255,000</span>
<span className="font-label-caps text-label-caps text-on-surface-variant">1,026 XLM Escrow Locked</span>
</div>
</div>
<p className="font-body-md text-body-md text-on-surface-variant mb-space-md">
          Execution of full Figma design files with responsive screen tokens, dark mode guidelines, accessible color palettes, and production-ready React / Tailwind token package.
        </p>

<div className="mb-space-md p-space-sm rounded-lg bg-surface-container-high flex items-center justify-between gap-space-sm">
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-[20px] text-secondary">timer</span>
<span className="font-title-sm text-title-sm text-on-surface">Client Inspection Window Active</span>
</div>
<div className="flex items-center gap-space-xs">
<span className="font-label-caps text-label-caps text-on-surface-variant uppercase">Time Left:</span>
<span className="px-2 py-0.5 rounded bg-surface-container-lowest text-on-surface font-tabular-ledger-md text-tabular-ledger-md font-bold shadow-sm">44 hrs 12 mins</span>
</div>
</div>

<div className="space-y-space-xs mb-space-md">
<span className="font-label-caps text-label-caps uppercase text-on-surface-variant font-semibold">Submitted Deliverables</span>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
<a className="p-space-sm rounded-lg bg-surface-container-low hover:bg-surface-container transition-colors flex items-center justify-between group" href="#">
<div className="flex items-center gap-space-sm min-w-0">
<span className="material-symbols-outlined text-[22px] text-secondary">palette</span>
<div className="min-w-0">
<p className="font-title-sm text-title-sm text-on-surface truncate font-medium">SettleFlow_DS_v2.fig</p>
<p className="font-body-sm text-body-sm text-on-surface-variant">Figma Cloud File • 48.2 MB</p>
</div>
</div>
<span className="material-symbols-outlined text-outline text-[18px] group-hover:text-secondary transition-colors">open_in_new</span>
</a>
<a className="p-space-sm rounded-lg bg-surface-container-low hover:bg-surface-container transition-colors flex items-center justify-between group" href="#">
<div className="flex items-center gap-space-sm min-w-0">
<span className="material-symbols-outlined text-[22px] text-secondary">code_blocks</span>
<div className="min-w-0">
<p className="font-title-sm text-title-sm text-on-surface truncate font-medium">tokens-distribution.json</p>
<p className="font-body-sm text-body-sm text-on-surface-variant">SHA-256 Verified • 120 KB</p>
</div>
</div>
<span className="material-symbols-outlined text-outline text-[18px] group-hover:text-secondary transition-colors">download</span>
</a>
</div>
</div>

<div className="pt-space-sm flex flex-col sm:flex-row items-center justify-between gap-space-sm">
<span className="font-body-sm text-body-sm text-on-surface-variant">Sign-off will trigger instant smart escrow disbursement.</span>
<div className="flex items-center gap-space-xs w-full sm:w-auto">
<button className="flex-1 sm:flex-none h-9 px-space-md bg-surface-container-low hover:bg-surface-container text-on-surface transition-colors rounded-lg font-title-sm text-title-sm">
              Request Revision
            </button>
<Link className="flex-1 sm:flex-none h-9 px-space-md bg-secondary text-on-secondary hover:bg-secondary-container transition-colors rounded-lg font-title-sm text-title-sm flex items-center justify-center gap-space-xs shadow-sm font-semibold" href="/payments">
<span className="material-symbols-outlined text-[18px]">verified</span>
<span>Approve &amp; Release Funds</span>
</Link>
</div>
</div>
</div>

<div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm opacity-80">
<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm mb-space-sm">
<div className="flex items-center gap-space-sm">
<div className="w-7 h-7 rounded-full bg-surface-container-low text-on-surface-variant flex items-center justify-center font-bold text-label-md">
<span className="material-symbols-outlined text-[16px]">lock</span>
</div>
<div>
<span className="font-label-caps text-label-caps uppercase text-on-surface-variant font-semibold">Milestone 03 • Queued</span>
<h3 className="font-title-md text-title-md text-on-surface">Full Stack Webhook &amp; Stellar Integration</h3>
</div>
</div>
<div className="flex items-center gap-space-xs sm:text-right">
<div className="px-2.5 py-0.5 rounded-full bg-surface-container-low text-on-surface-variant font-label-caps text-label-caps">
              Locked in Escrow
            </div>
<span className="font-tabular-ledger-lg text-tabular-ledger-lg text-on-surface-variant font-bold ml-2">₦255,000</span>
</div>
</div>
<p className="font-body-md text-body-md text-on-surface-variant">
          Complete end-to-end webhook integration with core settlement nodes, stellar ledger listener, and real-time transaction event callbacks. Auto-unlocks upon approval of Milestone 2.
        </p>
</div>

<div className="bg-surface-container-low rounded-xl p-space-md shadow-sm flex items-start gap-space-md">
<div className="w-8 h-8 rounded-lg bg-surface-container-lowest flex items-center justify-center text-secondary shrink-0 shadow-sm mt-0.5">
<span className="material-symbols-outlined text-[20px]">policy</span>
</div>
<div className="flex-1 space-y-space-xs">
<div className="flex items-center justify-between">
<span className="font-title-sm text-title-sm text-on-surface font-semibold">Section 14.2: Intellectual Property &amp; Commercial Transfer</span>
<span className="px-2 py-0.5 rounded bg-surface-container-lowest text-on-surface-variant font-label-caps text-label-caps">Binding</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">
            Full title and universal copyrights in design artefacts, source repositories, and custom design tokens transfer irreversibly to Okafor Capital Partners immediately upon smart-contract settlement validation of Milestone 03.
          </p>
</div>
</div>
</div>

<div className="lg:col-span-4 space-y-space-md">

<div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm space-y-space-md">
<div className="flex items-center justify-between">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-[18px] text-secondary">account_tree</span>
<span className="font-title-sm text-title-sm text-on-surface font-semibold">Escrow Ledger Specs</span>
</div>
<span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-caps text-label-caps font-semibold">Soroban</span>
</div>
<div className="space-y-space-xs">
<div className="flex items-center justify-between py-1.5 bg-surface-container-low px-space-sm rounded">
<span className="font-body-sm text-body-sm text-on-surface-variant">Contract ID</span>
<span className="font-tabular-ledger-md text-tabular-ledger-md text-on-surface font-mono font-medium">SF-NGR-2024-098</span>
</div>
<div className="flex items-center justify-between py-1.5 bg-surface-container-low px-space-sm rounded">
<span className="font-body-sm text-body-sm text-on-surface-variant">Smart Contract</span>
<span className="font-tabular-ledger-md text-tabular-ledger-md text-secondary font-mono font-medium truncate max-w-[130px]">CC7B...3W19</span>
</div>
<div className="flex items-center justify-between py-1.5 bg-surface-container-low px-space-sm rounded">
<span className="font-body-sm text-body-sm text-on-surface-variant">Release Policy</span>
<span className="font-tabular-ledger-md text-tabular-ledger-md text-on-surface font-semibold">2-of-3 Multisig</span>
</div>
<div className="flex items-center justify-between py-1.5 bg-surface-container-low px-space-sm rounded">
<span className="font-body-sm text-body-sm text-on-surface-variant">Dispute Timeout</span>
<span className="font-tabular-ledger-md text-tabular-ledger-md text-on-surface">14 Days</span>
</div>
<div className="flex items-center justify-between py-1.5 bg-surface-container-low px-space-sm rounded">
<span className="font-body-sm text-body-sm text-on-surface-variant">Network</span>
<span className="font-tabular-ledger-md text-tabular-ledger-md text-on-surface">Stellar Futurenet/Testnet</span>
</div>
</div>
<div className="pt-space-xs">
<a className="w-full h-8 bg-surface-container-low hover:bg-surface-container text-on-surface transition-colors rounded-lg font-label-md text-label-md flex items-center justify-center gap-space-xs" href="#">
<span>Inspect Soroban Bytecode</span>
<span className="material-symbols-outlined text-[14px]">terminal</span>
</a>
</div>
</div>

<div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm space-y-space-md">
<div className="flex items-center justify-between">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-[18px] text-secondary">history</span>
<span className="font-title-sm text-title-sm text-on-surface font-semibold">Activity Timeline</span>
</div>
<span className="font-label-caps text-label-caps text-on-surface-variant">Realtime</span>
</div>

<div className="relative pl-6 space-y-space-md before:content-[''] before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-surface-container-highest">

<div className="relative">
<span className="absolute -left-6 top-1 w-2.5 h-2.5 rounded-full bg-secondary ring-4 ring-surface-container-lowest"></span>
<div>
<p className="font-title-sm text-title-sm text-on-surface font-medium leading-none">Milestone 2 Submitted</p>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-1">Kenechukwu Studio attached assets &amp; opened review window.</p>
<span className="font-label-caps text-label-caps text-secondary font-semibold">Today, 09:24 AM</span>
</div>
</div>

<div className="relative">
<span className="absolute -left-6 top-1 w-2.5 h-2.5 rounded-full bg-on-surface-variant ring-4 ring-surface-container-lowest"></span>
<div>
<p className="font-title-sm text-title-sm text-on-surface font-medium leading-none">Milestone 1 Approved &amp; Settled</p>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-1">Amara Okafor authorized release of ₦340,000.</p>
<span className="font-label-caps text-label-caps text-on-surface-variant">Oct 14, 2024 • 04:12 PM</span>
</div>
</div>

<div className="relative">
<span className="absolute -left-6 top-1 w-2.5 h-2.5 rounded-full bg-on-surface-variant ring-4 ring-surface-container-lowest"></span>
<div>
<p className="font-title-sm text-title-sm text-on-surface font-medium leading-none">Escrow Fully Funded</p>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-1">3,420 XLM deposited into Soroban vault.</p>
<span className="font-label-caps text-label-caps text-on-surface-variant">Oct 02, 2024 • 11:30 AM</span>
</div>
</div>

<div className="relative">
<span className="absolute -left-6 top-1 w-2.5 h-2.5 rounded-full bg-on-surface-variant ring-4 ring-surface-container-lowest"></span>
<div>
<p className="font-title-sm text-title-sm text-on-surface font-medium leading-none">Contract Executed</p>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-1">Signed by both parties &amp; registered on chain.</p>
<span className="font-label-caps text-label-caps text-on-surface-variant">Oct 01, 2024 • 08:45 AM</span>
</div>
</div>
</div>
</div>

<div className="bg-surface-container-low rounded-xl p-space-md shadow-sm space-y-space-xs">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-[18px] text-secondary">verified</span>
<span className="font-title-sm text-title-sm text-on-surface font-semibold">Continuous Audit Guarantee</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">
          Cryptographic milestones are watched 24/7 by SettleFlow Oracles. If non-delivery occurs beyond the 14-day timeout, funds auto-revert to Okafor Capital Partners treasury.
        </p>
</div>
</div>
</div>
</div></div></main></div>
    </>
  );
}
