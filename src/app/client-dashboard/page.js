import Link from "next/link";

export default function Page() {
  return (
    <>
      <aside className="fixed left-0 top-0 h-full w-64 bg-surface-container-lowest z-50 flex flex-col justify-between shadow-[0_1px_8px_rgba(0,0,0,0.04)]"><div className="flex flex-col"><div className="h-16 px-gutter flex items-center gap-space-sm bg-surface-container-lowest"><img alt="SettleFlow Brand Logo" className="h-8 w-auto object-contain" src="https://lh3.googleusercontent.com/aida/ALJJyrCqwws_8Dp9w_8_QMuvydU-bMg7z9elglcBYWHUHG_Qr5M7S57FhNw3mAZoie0xz_FIhCo06BeS__VpDOyZoH6c6MErAOV-aKwzEYo1dPIar7m8mSOzjkkV5MzPfRMr8hjSGTrTkOjElwu9kv4_lebKdCM5nTSbUKmZV8j-l-81iV7qs_BSBwz3dfEKY_VX7MSxqIX8ECcWe6GQLexNBgoB3ehaOsR4u1L6oSbAVFH4" /><div className="flex flex-col"><span className="font-title-sm text-title-sm text-on-surface tracking-tight leading-none">SettleFlow</span><span className="font-label-caps text-label-caps text-on-surface-variant font-medium mt-1">v2.4 Testnet</span></div></div><div className="px-space-md py-space-sm"><p className="font-label-caps text-label-caps uppercase tracking-wider text-outline px-space-sm mb-space-xs">Operations</p><nav className="space-y-space-xs flex flex-col" data-active-classes="bg-surface-container text-on-surface font-semibold"><Link aria-current="page" className="flex items-center justify-between px-space-md py-space-sm rounded-lg transition-colors bg-surface-container text-on-surface font-semibold" data-path="overview" href="/client-dashboard"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">grid_view</span><span>Overview</span></div></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="contracts" href="/contract-details"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">description</span><span>Contracts</span></div></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="invoices" href="/invoices"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">receipt_long</span><span>Invoices</span></div></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="milestones" href="/milestones"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">flag</span><span>Milestones</span></div></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="payments" href="/payments"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">account_balance_wallet</span><span>Payments</span></div></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="notifications" href="/notifications"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">notifications</span><span>Notifications</span></div><span className="px-space-xs py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-caps text-label-caps">3</span></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="settings" href="/settings"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">settings</span><span>Settings</span></div></Link></nav></div></div><div className="p-space-md space-y-space-sm bg-surface-container-lowest"><div className="p-space-sm rounded-lg bg-surface-container-low flex flex-col gap-space-xs"><div className="flex items-center justify-between"><span className="font-label-caps text-label-caps uppercase text-outline tracking-wider">Stellar Escrow</span><span className="flex h-2 w-2 relative"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span></span></div><div className="flex items-center justify-between font-tabular-ledger-md text-tabular-ledger-md text-on-surface"><span className="truncate font-body-sm text-body-sm text-on-surface-variant">GDK3...4B82</span><span className="font-bold">1,420.50 XLM</span></div></div><div className="grid grid-cols-2 p-1 bg-surface-container-low rounded-lg"><Link className="py-1 text-center font-label-md text-label-md rounded bg-surface-container-lowest text-on-surface shadow-[0_1px_4px_rgba(0,0,0,0.04)] font-medium" href="/client-dashboard">Client View</Link><Link className="py-1 text-center font-label-md text-label-md rounded text-on-surface-variant hover:text-on-surface font-medium transition-colors" href="/provider-dashboard">Provider</Link></div></div></aside><div className="pl-64"><header className="fixed top-0 left-64 right-0 h-16 bg-surface/80 backdrop-blur-xl z-40 flex items-center justify-between px-gutter shadow-[0_1px_8px_rgba(0,0,0,0.04)]"><div className="flex items-center gap-space-md flex-1 max-w-lg"><div className="relative w-full"><span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[18px]">search</span><input className="w-full pl-9 pr-14 py-space-xs h-9 bg-surface-container-low rounded-lg font-body-sm text-body-sm text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest" placeholder="Search contracts, invoices, milestones..." type="text" /><kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 font-label-caps text-label-caps text-outline bg-surface-container-highest px-1.5 py-0.5 rounded">⌘K</kbd></div><div className="hidden xl:flex items-center gap-space-xs px-space-sm py-1 bg-tertiary-fixed text-on-tertiary-fixed rounded-full shrink-0"><span className="material-symbols-outlined text-[14px]">lock</span><span className="font-label-caps text-label-caps font-semibold">Soroban Testnet</span></div></div><div className="flex items-center gap-space-md"><Link className="h-9 px-space-md bg-primary-container text-on-primary font-title-sm text-title-sm rounded-lg flex items-center gap-space-xs shadow-[0_1px_4px_rgba(20,36,58,0.1)] hover:bg-primary transition-colors" href="/create-contract"><span className="material-symbols-outlined text-[18px]">add</span><span>New Contract</span></Link><button className="relative p-space-xs text-on-surface-variant hover:text-on-surface transition-colors rounded-lg hover:bg-surface-container-low"><span className="material-symbols-outlined text-[20px]">notifications</span><span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-error"></span></button><div className="h-6 w-px bg-surface-container-highest"></div><div className="flex items-center gap-space-sm cursor-pointer py-1 px-space-xs rounded-lg hover:bg-surface-container-low transition-colors"><img alt="Profile" className="w-8 h-8 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjPIGOGzGM1efTLRV6d-jxDaJRve0CX68Ive1W3pr-57fvtmz1vG59eik3Ivotd59VqO827wl-_DANhpuvzQOCe4DX_mzWk5DnQpHlQx3j46AXp0D8OBDBUB4dYQaRnkVjZrfGs944UkUeTsyAgcdUDfhUXACcz9Qfu3k4yg4ww5Ni9SG_1EAtfDtD9dahOgvi9ma54bEx9I8ziIrf8Ld5BzjnXiiR3td3FUF8p_c" /><div className="hidden md:flex flex-col text-left"><span className="font-title-sm text-title-sm text-on-surface leading-tight">Amara Okafor</span><span className="font-label-caps text-label-caps text-outline leading-tight">Enterprise Client</span></div><span className="material-symbols-outlined text-outline text-[16px]">expand_more</span></div></div></header><main className="w-full pt-16 bg-surface min-h-screen"><div className="w-full px-gutter py-space-lg max-w-[1440px] mx-auto"><div className="flex flex-col w-full space-y-space-lg">

<div className="relative overflow-hidden rounded-xl bg-surface-container-lowest p-space-lg shadow-sm">
<div className="absolute -right-16 -top-16 w-80 h-80 rounded-full bg-secondary-fixed/30 blur-3xl pointer-events-none"></div>
<div className="absolute right-72 -bottom-20 w-64 h-64 rounded-full bg-tertiary-fixed/25 blur-2xl pointer-events-none"></div>
<div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-space-md">
<div className="flex flex-col space-y-space-xs">
<div className="flex items-center gap-space-sm">
<span className="inline-flex items-center gap-1.5 px-space-sm py-0.5 rounded-full bg-secondary/10 text-secondary font-label-caps text-label-caps uppercase tracking-wider">
<span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse"></span>
            Live Vault Active
          </span>
<span className="font-label-caps text-label-caps text-outline uppercase tracking-wider">Session Key · soroban-testnet-01</span>
</div>
<h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
          Welcome back, Amara Okafor
        </h1>
<p className="font-body-md text-body-md text-on-surface-variant flex items-center gap-space-xs">
<span>Client Workspace</span>
<span className="text-outline">/</span>
<span className="font-semibold text-primary">Enterprise Tier</span>
<span className="text-outline">·</span>
<span className="text-outline">Autonomous Multi-Party Escrows</span>
</p>
</div>

<div className="flex flex-wrap items-center gap-space-sm pt-space-xs lg:pt-0">
<button className="h-9 px-space-md bg-secondary text-on-secondary rounded-lg font-title-sm text-title-sm flex items-center gap-space-xs shadow-sm hover:bg-secondary-container transition-all">
<span className="material-symbols-outlined text-[18px]">add_circle</span>
<span>Draft Agreement</span>
</button>
<Link className="h-9 px-space-md bg-surface-container-low text-on-surface font-title-sm text-title-sm rounded-lg flex items-center gap-space-xs hover:bg-surface-container transition-colors" href="/escrow-funding">
<span className="material-symbols-outlined text-[18px] text-secondary">account_balance</span>
<span>Deposit Funds</span>
</Link>
<Link className="h-9 px-space-md bg-surface-container-highest/60 text-on-surface font-title-sm text-title-sm rounded-lg flex items-center gap-space-xs hover:bg-surface-container-highest transition-colors" href="/ai-review">
<span className="material-symbols-outlined text-[18px] text-tertiary">smart_toy</span>
<span>Review AI Audit</span>
</Link>
</div>
</div>
</div>

<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-space-md">

<div className="relative p-space-md bg-surface-container-lowest rounded-xl shadow-sm flex flex-col justify-between overflow-hidden">
<div className="flex items-start justify-between">
<div className="flex flex-col">
<span className="font-label-caps text-label-caps uppercase text-outline tracking-wider">Total Escrow Vault Balance</span>
<div className="flex items-baseline gap-space-xs mt-space-xs">
<span className="font-tabular-ledger-lg text-tabular-ledger-lg font-bold text-on-surface">₦850,000</span>
<span className="px-space-xs py-0.5 rounded-full bg-secondary-fixed/50 text-secondary font-label-caps text-label-caps font-semibold">+12.4%</span>
</div>
</div>
<div className="w-9 h-9 rounded-lg bg-surface-container-low flex items-center justify-center text-secondary">
<span className="material-symbols-outlined text-[20px]">arrow_forward_ios</span>
</div>
</div>
<div className="mt-space-md pt-space-xs flex flex-col gap-space-xs bg-surface-container-low/70 -mx-space-md -mb-space-md p-space-md">
<div className="flex items-center justify-between font-body-sm text-body-sm">
<span className="text-on-surface-variant flex items-center gap-1">
<span className="material-symbols-outlined text-[14px] text-tertiary">shield</span>
            Soroban Escrow
          </span>
<span className="font-tabular-ledger-md text-tabular-ledger-md text-on-surface font-semibold">3,420 XLM eq.</span>
</div>
<p className="font-label-caps text-label-caps text-outline">Protected in Soroban smart escrow contracts</p>
</div>
</div>

<div className="p-space-md bg-surface-container-lowest rounded-xl shadow-sm flex flex-col justify-between">
<div className="flex items-start justify-between">
<div className="flex flex-col">
<span className="font-label-caps text-label-caps uppercase text-outline tracking-wider">Active Contracts</span>
<div className="flex items-baseline gap-space-xs mt-space-xs">
<span className="font-tabular-ledger-lg text-tabular-ledger-lg font-bold text-on-surface">4</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">Agreements</span>
</div>
</div>
<div className="w-9 h-9 rounded-lg bg-surface-container-low flex items-center justify-center text-primary">
<span className="material-symbols-outlined text-[20px]">contract</span>
</div>
</div>
<div className="mt-space-md space-y-space-xs">
<div className="flex items-center justify-between text-body-sm font-body-sm">
<span className="text-on-surface-variant flex items-center gap-1.5">
<span className="w-2 h-2 rounded-full bg-secondary"></span>
            In Progress Execution
          </span>
<span className="font-tabular-ledger-md text-tabular-ledger-md font-semibold text-on-surface">3</span>
</div>
<div className="flex items-center justify-between text-body-sm font-body-sm">
<span className="text-on-surface-variant flex items-center gap-1.5">
<span className="w-2 h-2 rounded-full bg-surface-variant"></span>
            Drafting / Awaiting Sign
          </span>
<span className="font-tabular-ledger-md text-tabular-ledger-md font-semibold text-on-surface">1</span>
</div>
</div>
</div>

<div className="relative p-space-md bg-surface-container-lowest rounded-xl shadow-sm flex flex-col justify-between overflow-hidden">
<div className="absolute left-0 top-0 bottom-0 w-1 bg-amber-500"></div>
<div className="flex items-start justify-between">
<div className="flex flex-col">
<span className="font-label-caps text-label-caps uppercase text-outline tracking-wider">Pending Approvals</span>
<div className="flex items-baseline gap-space-xs mt-space-xs">
<span className="font-tabular-ledger-lg text-tabular-ledger-lg font-bold text-on-surface">2</span>
<span className="px-space-xs py-0.5 rounded-full bg-amber-100 text-amber-800 font-label-caps text-label-caps font-semibold">Action Required</span>
</div>
</div>
<div className="w-9 h-9 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center">
<span className="material-symbols-outlined text-[20px]">pending_actions</span>
</div>
</div>
<div className="mt-space-md flex items-center justify-between bg-amber-50/50 p-space-sm rounded-lg">
<div className="flex flex-col">
<span className="font-title-sm text-title-sm text-on-surface">Kenechukwu Studio</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">Milestone #2 submitted</span>
</div>
<button className="px-space-sm py-1 rounded bg-amber-500 text-on-primary font-label-caps text-label-caps uppercase font-bold hover:bg-amber-600 transition-colors">
          Verify
        </button>
</div>
</div>

<div className="p-space-md bg-surface-container-lowest rounded-xl shadow-sm flex flex-col justify-between">
<div className="flex items-start justify-between">
<div className="flex flex-col">
<span className="font-label-caps text-label-caps uppercase text-outline tracking-wider">Disbursed to Date</span>
<div className="flex items-baseline gap-space-xs mt-space-xs">
<span className="font-tabular-ledger-lg text-tabular-ledger-lg font-bold text-on-surface">₦3,420,000</span>
</div>
</div>
<div className="w-9 h-9 rounded-lg bg-surface-container-low flex items-center justify-center text-primary-container">
<span className="material-symbols-outlined text-[20px]">task_alt</span>
</div>
</div>
<div className="mt-space-md flex items-center justify-between text-body-sm font-body-sm">
<span className="text-on-surface-variant">Completed Engagements</span>
<span className="font-tabular-ledger-md text-tabular-ledger-md font-semibold text-secondary">8 Contracts Settled</span>
</div>
</div>
</div>

<div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg">

<div className="lg:col-span-8 flex flex-col space-y-space-md">

<div className="bg-surface-container-lowest rounded-xl shadow-sm p-space-lg">

<div className="flex flex-col md:flex-row md:items-center justify-between gap-space-md pb-space-md">
<div className="flex items-center gap-space-md">
<img className="w-12 h-12 rounded-xl object-cover shadow-sm" data-alt="Modern creative agency graphic icon with deep navy background and minimalist geometric emblem representing Kenechukwu Studio in crisp corporate aesthetics" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBJHw2P0hHcSJA-VXfn0npKmN2ti69s4LyVDyMJR752Dg5AaF7TGLnq6zcGgxNSWXWqr9iO90wxsUqAxh7EdRbg2skC3r5PcnbZrz3H0V19eilJeeCtb2aNI2OtuSPq80Kz28RIWs3N5hUySqbcacBNb2r6zWxWY7TIgkFGjb-qYa7qFE7srteqBzEqtYzeLRFhtb0pEOJAkpsPEJCCVhwBF27iSXZqBg2x1qnyrZ0" />
<div className="flex flex-col">
<div className="flex items-center gap-space-sm">
<h2 className="font-headline-sm text-headline-sm text-on-surface font-semibold">Website Development</h2>
<span className="px-space-xs py-0.5 rounded-full bg-secondary-fixed/60 text-secondary font-label-caps text-label-caps font-semibold">Active Escrow</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1.5 mt-0.5">
<span>Provider:</span>
<span className="font-semibold text-on-surface">Kenechukwu Studio</span>
<span className="text-outline">·</span>
<span className="font-tabular-ledger-md text-tabular-ledger-md text-outline">ID: SF-NGR-2024-098</span>
</p>
</div>
</div>
<div className="flex md:flex-col items-end justify-between md:justify-center">
<span className="font-label-caps text-label-caps uppercase text-outline">Total Value</span>
<span className="font-tabular-ledger-lg text-tabular-ledger-lg font-bold text-on-surface">₦850,000</span>
</div>
</div>

<div className="my-space-md p-space-md bg-surface-container-low rounded-xl">
<div className="flex items-center justify-between mb-space-sm">
<span className="font-label-caps text-label-caps uppercase text-on-surface font-bold tracking-wider">Escrow Settlement Pipeline</span>
<span className="font-tabular-ledger-md text-tabular-ledger-md text-secondary font-semibold">40% Disbursed (₦340,000 / ₦850,000)</span>
</div>

<div className="h-2 w-full bg-surface-container-highest rounded-full overflow-hidden flex">
<div className="bg-emerald-600 h-full w-[40%]" title="Funded & Disbursed"></div>
<div className="bg-amber-400 h-full w-[30%] animate-pulse" title="Submitted for Review"></div>
<div className="bg-transparent h-full w-[30%]" title="Locked in Escrow"></div>
</div>
</div>

<div className="space-y-space-md mt-space-lg">

<div className="flex items-start gap-space-md relative">
<div className="flex flex-col items-center">
<div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shadow-sm">
<span className="material-symbols-outlined text-[18px]">check</span>
</div>
<div className="w-0.5 h-16 bg-emerald-500/30 my-1"></div>
</div>
<div className="flex-1 p-space-md rounded-lg bg-surface-container-low flex flex-col md:flex-row md:items-center justify-between gap-space-sm">
<div className="flex flex-col">
<div className="flex items-center gap-space-xs">
<span className="font-title-sm text-title-sm text-on-surface">Milestone 1: Initial Payment &amp; Architecture</span>
<span className="px-space-xs py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-label-caps text-label-caps font-semibold">Funded &amp; Released</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">Approved and settled autonomously via Stellar Soroban anchor on Oct 14, 2024.</p>
</div>
<div className="text-right">
<span className="font-tabular-ledger-md text-tabular-ledger-md font-bold text-on-surface">₦340,000</span>
<span className="block font-label-caps text-label-caps text-emerald-700">Settled (TX #81a4..7c)</span>
</div>
</div>
</div>

<div className="flex items-start gap-space-md relative">
<div className="flex flex-col items-center">
<div className="w-8 h-8 rounded-full bg-amber-500 text-on-primary flex items-center justify-center shadow-md animate-pulse">
<span className="material-symbols-outlined text-[18px]">rate_review</span>
</div>
<div className="w-0.5 h-16 bg-surface-container-highest my-1"></div>
</div>
<div className="flex-1 p-space-md rounded-lg bg-surface-container-lowest shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-space-md">
<div className="flex flex-col space-y-space-xs">
<div className="flex items-center gap-space-xs">
<span className="font-title-sm text-title-sm text-on-surface font-semibold">Milestone 2: Design Delivery &amp; Figma Specs</span>
<span className="inline-flex items-center gap-1 px-space-xs py-0.5 rounded-full bg-amber-100 text-amber-800 font-label-caps text-label-caps font-bold">
<span className="w-1.5 h-1.5 rounded-full bg-amber-600 animate-ping"></span>
                    Submitted for Review
                  </span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">Design artifacts submitted 3 hours ago. Automated test suite and Figma components verified.</p>
<div className="flex items-center gap-space-sm pt-1">
<a className="inline-flex items-center gap-1 font-body-sm text-body-sm text-secondary hover:underline font-medium" href="#">
<span className="material-symbols-outlined text-[16px]">attachment</span>
<span>figma.com/file/SF920...</span>
</a>
<span className="text-outline">·</span>
<span className="font-body-sm text-body-sm text-outline">Size: 42 Artboards</span>
</div>
</div>
<div className="flex flex-col md:items-end gap-space-xs">
<span className="font-tabular-ledger-md text-tabular-ledger-md font-bold text-on-surface">₦255,000</span>
<div className="flex items-center gap-space-xs">
<Link className="h-8 px-space-md bg-secondary text-on-secondary rounded-lg font-title-sm text-title-sm hover:bg-secondary-container transition-colors shadow-sm flex items-center gap-1" href="/milestones">
<span>Review Work</span>
<span className="material-symbols-outlined text-[16px]">arrow_forward</span>
</Link>
</div>
</div>
</div>
</div>

<div className="flex items-start gap-space-md relative">
<div className="flex flex-col items-center">
<div className="w-8 h-8 rounded-full bg-surface-container-highest text-outline flex items-center justify-center">
<span className="material-symbols-outlined text-[18px]">lock</span>
</div>
</div>
<div className="flex-1 p-space-md rounded-lg bg-surface-container-low/50 flex flex-col md:flex-row md:items-center justify-between gap-space-sm opacity-75">
<div className="flex flex-col">
<div className="flex items-center gap-space-xs">
<span className="font-title-sm text-title-sm text-on-surface">Milestone 3: Final Delivery &amp; Deployment</span>
<span className="px-space-xs py-0.5 rounded-full bg-surface-container-highest text-on-surface-variant font-label-caps text-label-caps">Locked in Escrow</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">Funds safely committed in Soroban smart contract. Releases upon final sign-off.</p>
</div>
<div className="text-right">
<span className="font-tabular-ledger-md text-tabular-ledger-md font-semibold text-outline">₦255,000</span>
<span className="block font-label-caps text-label-caps text-outline">Smart Lock Active</span>
</div>
</div>
</div>
</div>
</div>

<div className="p-space-md rounded-xl bg-surface-container-low flex flex-col md:flex-row items-center justify-between gap-space-md">
<div className="flex items-center gap-space-md">
<div className="p-space-sm bg-surface-container-lowest rounded-lg text-secondary shadow-sm">
<span className="material-symbols-outlined text-[24px]">verified_user</span>
</div>
<div className="flex flex-col">
<span className="font-title-sm text-title-sm text-on-surface">Dispute-Free Milestone Settlement</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">Zero arbitration claims filed across all client agreements in 2024.</span>
</div>
</div>
<div className="flex items-center gap-space-xs shrink-0">
<span className="px-space-sm py-1 rounded bg-secondary-fixed text-on-secondary-fixed font-label-caps text-label-caps font-bold">100% Trust Score</span>
</div>
</div>
</div>

<div className="lg:col-span-4 flex flex-col space-y-space-md">

<div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm relative overflow-hidden">
<div className="flex items-center justify-between pb-space-sm">
<div className="flex items-center gap-space-xs">
<div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
<h3 className="font-title-sm text-title-sm text-on-surface font-semibold">AI Agreement Auditor</h3>
</div>
<span className="px-space-xs py-0.5 rounded-full bg-surface-container-low text-on-surface-variant font-label-caps text-label-caps">v3.1 Neural</span>
</div>
<div className="p-space-md rounded-lg bg-surface-container-low/70 my-space-xs flex items-center justify-between">
<div className="flex flex-col">
<span className="font-headline-md text-headline-md font-bold text-emerald-600">0</span>
<span className="font-body-sm text-body-sm text-on-surface-variant font-medium">Flagged Discrepancies</span>
</div>
<div className="text-right">
<span className="font-label-caps text-label-caps text-outline uppercase">Confidence</span>
<span className="block font-tabular-ledger-md text-tabular-ledger-md font-bold text-on-surface">99.8% Match</span>
</div>
</div>
<div className="space-y-space-xs pt-space-xs">
<div className="flex items-start gap-space-xs text-body-sm font-body-sm text-on-surface-variant">
<span className="material-symbols-outlined text-emerald-600 text-[18px] shrink-0 mt-0.5">check_circle</span>
<span>All contractual milestones map to verifiable external deliverables.</span>
</div>
<div className="flex items-start gap-space-xs text-body-sm font-body-sm text-on-surface-variant">
<span className="material-symbols-outlined text-emerald-600 text-[18px] shrink-0 mt-0.5">check_circle</span>
<span>Jurisdiction &amp; IP transfer clauses match Nigerian NCC &amp; WIPO standards.</span>
</div>
<div className="flex items-start gap-space-xs text-body-sm font-body-sm text-on-surface-variant">
<span className="material-symbols-outlined text-tertiary text-[18px] shrink-0 mt-0.5">lock_clock</span>
<span>Automatic escrow release timeout armed (7 calendar days buffer).</span>
</div>
</div>
<div className="mt-space-md pt-space-sm flex items-center justify-between bg-surface-container-highest/30 p-space-xs rounded-lg">
<span className="font-label-caps text-label-caps text-outline uppercase tracking-wider">Human in loop</span>
<span className="font-label-caps text-label-caps font-semibold text-primary">Pre-approved by Amara O.</span>
</div>
</div>

<div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm space-y-space-sm">
<div className="flex items-center justify-between">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-tertiary text-[20px]">hub</span>
<h3 className="font-title-sm text-title-sm text-on-surface font-semibold">Stellar Consensus Pulse</h3>
</div>
<span className="flex h-2 w-2 relative">
<span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
<span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
</span>
</div>
<div className="space-y-space-xs">
<div className="flex items-center justify-between py-1 bg-surface-container-low px-space-sm rounded">
<span className="font-label-caps text-label-caps text-outline uppercase">Network Environment</span>
<span className="font-label-caps text-label-caps font-bold text-tertiary">Stellar Testnet</span>
</div>
<div className="flex items-center justify-between py-1 bg-surface-container-low px-space-sm rounded">
<span className="font-label-caps text-label-caps text-outline uppercase">Current Ledger Block</span>
<span className="font-tabular-ledger-md text-tabular-ledger-md font-semibold text-on-surface">#4,928,104</span>
</div>
<div className="flex items-center justify-between py-1 bg-surface-container-low px-space-sm rounded">
<span className="font-label-caps text-label-caps text-outline uppercase">Avg Settlement Finality</span>
<span className="font-tabular-ledger-md text-tabular-ledger-md font-bold text-emerald-600">1.2s</span>
</div>
<div className="flex items-center justify-between py-1 bg-surface-container-low px-space-sm rounded">
<span className="font-label-caps text-label-caps text-outline uppercase">Soroban Smart VM</span>
<span className="font-body-sm text-body-sm text-on-surface font-semibold">Active &amp; Synced</span>
</div>
</div>

<div className="mt-space-sm p-space-sm rounded-lg bg-surface-container-highest/40 flex items-center justify-between font-label-caps text-label-caps text-on-surface-variant">
<span className="truncate">Vault: GDK3W...4B82</span>
<a className="text-secondary hover:underline flex items-center gap-0.5" href="#">
<span>Explorer</span>
<span className="material-symbols-outlined text-[12px]">open_in_new</span>
</a>
</div>
</div>

<div className="p-space-md rounded-xl bg-surface-container-lowest shadow-sm flex items-center gap-space-md">
<img className="w-12 h-12 rounded-full object-cover" data-alt="Portrait photo of a young professional African male tech lead wearing minimal glasses and navy sweater in a modern sunlit architectural office studio" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCIJz7z3Qh-4RNbxEeXrdBAsKM-zPBMvTm8Nt-aITOrbaREHSfLMoMrT2lmAaCvaX5SYp8_OmD4qx0HLGaRV6IpdapN4A8Flu7woXpkYmeSugsePdU6wkDBf5XRokJJa_ZpqEzuiXdxV2eq4B-PbvdygeCuePA4oMOZ53_PcH6iOBVEAXZ-ESG7n5eLAbaxxRQeKcKQkYtYJXXFAUUf_6IENz6iVW7xssArInWfvLQ" />
<div className="flex flex-col flex-1 min-w-0">
<span className="font-title-sm text-title-sm text-on-surface font-semibold truncate">Kenechukwu Eze</span>
<span className="font-body-sm text-body-sm text-on-surface-variant truncate">Lead Fullstack Architect</span>
<div className="flex items-center gap-1 mt-0.5">
<span className="material-symbols-outlined text-amber-500 text-[14px]">star</span>
<span className="font-label-caps text-label-caps font-bold text-on-surface">4.98</span>
<span className="font-label-caps text-label-caps text-outline">(24 contracts)</span>
</div>
</div>
<button className="p-2 rounded-lg bg-surface-container-low text-on-surface hover:bg-surface-container transition-colors" title="Message Provider">
<span className="material-symbols-outlined text-[18px]">chat</span>
</button>
</div>
</div>
</div>

<div className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden">

<div className="p-space-md flex flex-col sm:flex-row sm:items-center justify-between gap-space-md">
<div>
<h3 className="font-headline-sm text-headline-sm text-on-surface font-semibold">Recent Contract Activities &amp; Transactions</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">Real-time ledger events anchored to Stellar testnet escrow state.</p>
</div>
<div className="flex items-center gap-space-xs">
<button className="px-space-sm py-1.5 rounded-lg bg-surface-container-low text-on-surface-variant font-label-md text-label-md flex items-center gap-1 hover:bg-surface-container transition-colors">
<span className="material-symbols-outlined text-[16px]">filter_list</span>
<span>Filter</span>
</button>
<button className="px-space-sm py-1.5 rounded-lg bg-surface-container-low text-on-surface-variant font-label-md text-label-md flex items-center gap-1 hover:bg-surface-container transition-colors">
<span className="material-symbols-outlined text-[16px]">download</span>
<span>Audit Export</span>
</button>
</div>
</div>

<div className="overflow-x-auto">
<table className="w-full text-left border-collapse">
<thead>
<tr className="bg-surface-container-low h-10 font-label-caps text-label-caps text-outline uppercase tracking-wider">
<th className="px-space-md">Contract Name</th>
<th className="px-space-md">Counterparty</th>
<th className="px-space-md">Milestone Stage</th>
<th className="px-space-md text-right">Amount (₦)</th>
<th className="px-space-md">Escrow Status</th>
<th className="px-space-md">Stellar Tx Hash</th>
<th className="px-space-md text-center">Action</th>
</tr>
</thead>
<tbody className="divide-y divide-transparent">

<tr className="hover:bg-surface-container-low/60 transition-colors h-14 font-body-sm text-body-sm text-on-surface">
<td className="px-space-md font-semibold text-primary">
<div className="flex items-center gap-space-xs">
<span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
<span>Website Development</span>
</div>
</td>
<td className="px-space-md">Kenechukwu Studio</td>
<td className="px-space-md font-medium">M2: Design Delivery</td>
<td className="px-space-md text-right font-tabular-ledger-md text-tabular-ledger-md font-bold text-on-surface">₦255,000</td>
<td className="px-space-md">
<span className="inline-flex items-center gap-1 px-space-xs py-0.5 rounded-full bg-amber-100 text-amber-800 font-label-caps text-label-caps font-semibold">
                In Review
              </span>
</td>
<td className="px-space-md font-tabular-ledger-md text-tabular-ledger-md">
<a className="inline-flex items-center gap-1 px-space-xs py-0.5 rounded bg-surface-container text-secondary hover:underline font-label-caps text-label-caps" href="#">
<span>0x8fa4..91a</span>
<span className="material-symbols-outlined text-[12px]">launch</span>
</a>
</td>
<td className="px-space-md text-center">
<button className="px-space-sm py-1 rounded bg-secondary text-on-secondary font-label-caps text-label-caps uppercase font-bold hover:bg-secondary-container transition-colors">
                Inspect
              </button>
</td>
</tr>

<tr className="hover:bg-surface-container-low/60 transition-colors h-14 font-body-sm text-body-sm text-on-surface">
<td className="px-space-md font-semibold text-primary">
<div className="flex items-center gap-space-xs">
<span className="w-2 h-2 rounded-full bg-emerald-500"></span>
<span>Website Development</span>
</div>
</td>
<td className="px-space-md">Kenechukwu Studio</td>
<td className="px-space-md">M1: Initial Payment</td>
<td className="px-space-md text-right font-tabular-ledger-md text-tabular-ledger-md font-semibold text-on-surface">₦340,000</td>
<td className="px-space-md">
<span className="inline-flex items-center gap-1 px-space-xs py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-label-caps text-label-caps font-semibold">
                Settled
              </span>
</td>
<td className="px-space-md font-tabular-ledger-md text-tabular-ledger-md">
<a className="inline-flex items-center gap-1 px-space-xs py-0.5 rounded bg-surface-container text-secondary hover:underline font-label-caps text-label-caps" href="#">
<span>0x31bf..00d</span>
<span className="material-symbols-outlined text-[12px]">launch</span>
</a>
</td>
<td className="px-space-md text-center">
<button className="p-1 rounded text-outline hover:text-on-surface">
<span className="material-symbols-outlined text-[18px]">receipt</span>
</button>
</td>
</tr>

<tr className="hover:bg-surface-container-low/60 transition-colors h-14 font-body-sm text-body-sm text-on-surface">
<td className="px-space-md font-semibold text-primary">
<div className="flex items-center gap-space-xs">
<span className="w-2 h-2 rounded-full bg-secondary"></span>
<span>iOS Security Hardening</span>
</div>
</td>
<td className="px-space-md">CipherLoom Ltd</td>
<td className="px-space-md">M3: Penetration Testing</td>
<td className="px-space-md text-right font-tabular-ledger-md text-tabular-ledger-md font-semibold text-on-surface">₦1,200,000</td>
<td className="px-space-md">
<span className="inline-flex items-center gap-1 px-space-xs py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-caps text-label-caps font-semibold">
                Escrow Locked
              </span>
</td>
<td className="px-space-md font-tabular-ledger-md text-tabular-ledger-md">
<a className="inline-flex items-center gap-1 px-space-xs py-0.5 rounded bg-surface-container text-secondary hover:underline font-label-caps text-label-caps" href="#">
<span>0x7a2c..55e</span>
<span className="material-symbols-outlined text-[12px]">launch</span>
</a>
</td>
<td className="px-space-md text-center">
<button className="p-1 rounded text-outline hover:text-on-surface">
<span className="material-symbols-outlined text-[18px]">more_horiz</span>
</button>
</td>
</tr>

<tr className="hover:bg-surface-container-low/60 transition-colors h-14 font-body-sm text-body-sm text-on-surface">
<td className="px-space-md font-semibold text-primary">
<div className="flex items-center gap-space-xs">
<span className="w-2 h-2 rounded-full bg-emerald-500"></span>
<span>Kubernetes Multi-Region</span>
</div>
</td>
<td className="px-space-md">NileTech Systems</td>
<td className="px-space-md">Final Handover</td>
<td className="px-space-md text-right font-tabular-ledger-md text-tabular-ledger-md font-semibold text-on-surface">₦1,880,000</td>
<td className="px-space-md">
<span className="inline-flex items-center gap-1 px-space-xs py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-label-caps text-label-caps font-semibold">
                Settled
              </span>
</td>
<td className="px-space-md font-tabular-ledger-md text-tabular-ledger-md">
<a className="inline-flex items-center gap-1 px-space-xs py-0.5 rounded bg-surface-container text-secondary hover:underline font-label-caps text-label-caps" href="#">
<span>0x99ea..441</span>
<span className="material-symbols-outlined text-[12px]">launch</span>
</a>
</td>
<td className="px-space-md text-center">
<button className="p-1 rounded text-outline hover:text-on-surface">
<span className="material-symbols-outlined text-[18px]">receipt</span>
</button>
</td>
</tr>
</tbody>
</table>
</div>

<div className="p-space-md bg-surface-container-low/40 flex items-center justify-between text-body-sm font-body-sm">
<span className="text-on-surface-variant font-label-caps text-label-caps uppercase">Showing 4 of 12 ledger transactions</span>
<div className="flex items-center gap-space-xs">
<button className="px-space-sm py-1 rounded bg-surface-container-lowest text-on-surface-variant hover:text-on-surface font-label-md text-label-md shadow-xs" disabled={true}>Previous</button>
<span className="px-space-xs font-tabular-ledger-md text-tabular-ledger-md font-semibold text-on-surface">1</span>
<button className="px-space-sm py-1 rounded bg-surface-container-lowest text-on-surface font-label-md text-label-md shadow-xs hover:bg-surface-container transition-colors">Next</button>
</div>
</div>
</div>
</div></div></main></div>
    </>
  );
}
