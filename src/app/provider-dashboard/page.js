import Link from "next/link";

export default function Page() {
  return (
    <>
      <aside className="fixed left-0 top-0 h-full w-64 bg-surface-container-lowest z-50 flex flex-col justify-between shadow-[0_1px_8px_rgba(0,0,0,0.04)]"><div className="flex flex-col"><div className="h-16 px-gutter flex items-center gap-space-sm bg-surface-container-lowest"><img alt="SettleFlow Brand Logo" className="h-8 w-auto object-contain" src="https://lh3.googleusercontent.com/aida/ALJJyrCqwws_8Dp9w_8_QMuvydU-bMg7z9elglcBYWHUHG_Qr5M7S57FhNw3mAZoie0xz_FIhCo06BeS__VpDOyZoH6c6MErAOV-aKwzEYo1dPIar7m8mSOzjkkV5MzPfRMr8hjSGTrTkOjElwu9kv4_lebKdCM5nTSbUKmZV8j-l-81iV7qs_BSBwz3dfEKY_VX7MSxqIX8ECcWe6GQLexNBgoB3ehaOsR4u1L6oSbAVFH4" /><div className="flex flex-col"><span className="font-title-sm text-title-sm text-on-surface tracking-tight leading-none">SettleFlow</span><span className="font-label-caps text-label-caps text-on-surface-variant font-medium mt-1">v2.4 Testnet</span></div></div><div className="px-space-md py-space-sm"><p className="font-label-caps text-label-caps uppercase tracking-wider text-outline px-space-sm mb-space-xs">Operations</p><nav className="space-y-space-xs flex flex-col" data-active-classes="bg-surface-container text-on-surface font-semibold"><Link aria-current="page" className="flex items-center justify-between px-space-md py-space-sm rounded-lg transition-colors bg-surface-container text-on-surface font-semibold" data-path="overview" href="/provider-dashboard"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">grid_view</span><span>Overview</span></div></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="contracts" href="/contract-details"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">description</span><span>Contracts</span></div></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="invoices" href="/invoices"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">receipt_long</span><span>Invoices</span></div></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="milestones" href="/milestones"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">flag</span><span>Milestones</span></div></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="payments" href="/payments"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">account_balance_wallet</span><span>Payments</span></div></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="notifications" href="/notifications"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">notifications</span><span>Notifications</span></div><span className="px-space-xs py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-caps text-label-caps">3</span></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="settings" href="/settings"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">settings</span><span>Settings</span></div></Link></nav></div></div><div className="p-space-md space-y-space-sm bg-surface-container-lowest"><div className="p-space-sm rounded-lg bg-surface-container-low flex flex-col gap-space-xs"><div className="flex items-center justify-between"><span className="font-label-caps text-label-caps uppercase text-outline tracking-wider">Stellar Escrow</span><span className="flex h-2 w-2 relative"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span></span></div><div className="flex items-center justify-between font-tabular-ledger-md text-tabular-ledger-md text-on-surface"><span className="truncate font-body-sm text-body-sm text-on-surface-variant">GDK3...4B82</span><span className="font-bold">1,420.50 XLM</span></div></div><div className="grid grid-cols-2 p-1 bg-surface-container-low rounded-lg"><Link className="py-1 text-center font-label-md text-label-md rounded bg-surface-container-lowest text-on-surface shadow-[0_1px_4px_rgba(0,0,0,0.04)] font-medium" href="/client-dashboard">Client View</Link><Link className="py-1 text-center font-label-md text-label-md rounded text-on-surface-variant hover:text-on-surface font-medium transition-colors" href="/provider-dashboard">Provider</Link></div></div></aside><div className="pl-64"><header className="fixed top-0 left-64 right-0 h-16 bg-surface/80 backdrop-blur-xl z-40 flex items-center justify-between px-gutter shadow-[0_1px_8px_rgba(0,0,0,0.04)]"><div className="flex items-center gap-space-md flex-1 max-w-lg"><div className="relative w-full"><span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[18px]">search</span><input className="w-full pl-9 pr-14 py-space-xs h-9 bg-surface-container-low rounded-lg font-body-sm text-body-sm text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest" placeholder="Search contracts, invoices, milestones..." type="text" /><kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 font-label-caps text-label-caps text-outline bg-surface-container-highest px-1.5 py-0.5 rounded">⌘K</kbd></div><div className="hidden xl:flex items-center gap-space-xs px-space-sm py-1 bg-tertiary-fixed text-on-tertiary-fixed rounded-full shrink-0"><span className="material-symbols-outlined text-[14px]">lock</span><span className="font-label-caps text-label-caps font-semibold">Soroban Testnet</span></div></div><div className="flex items-center gap-space-md"><Link className="h-9 px-space-md bg-primary-container text-on-primary font-title-sm text-title-sm rounded-lg flex items-center gap-space-xs shadow-[0_1px_4px_rgba(20,36,58,0.1)] hover:bg-primary transition-colors" href="/create-contract"><span className="material-symbols-outlined text-[18px]">add</span><span>New Contract</span></Link><button className="relative p-space-xs text-on-surface-variant hover:text-on-surface transition-colors rounded-lg hover:bg-surface-container-low"><span className="material-symbols-outlined text-[20px]">notifications</span><span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-error"></span></button><div className="h-6 w-px bg-surface-container-highest"></div><div className="flex items-center gap-space-sm cursor-pointer py-1 px-space-xs rounded-lg hover:bg-surface-container-low transition-colors"><img alt="Profile" className="w-8 h-8 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjPIGOGzGM1efTLRV6d-jxDaJRve0CX68Ive1W3pr-57fvtmz1vG59eik3Ivotd59VqO827wl-_DANhpuvzQOCe4DX_mzWk5DnQpHlQx3j46AXp0D8OBDBUB4dYQaRnkVjZrfGs944UkUeTsyAgcdUDfhUXACcz9Qfu3k4yg4ww5Ni9SG_1EAtfDtD9dahOgvi9ma54bEx9I8ziIrf8Ld5BzjnXiiR3td3FUF8p_c" /><div className="hidden md:flex flex-col text-left"><span className="font-title-sm text-title-sm text-on-surface leading-tight">Amara Okafor</span><span className="font-label-caps text-label-caps text-outline leading-tight">Enterprise Client</span></div><span className="material-symbols-outlined text-outline text-[16px]">expand_more</span></div></div></header><main className="w-full pt-16 bg-surface min-h-screen"><div className="w-full px-gutter py-space-lg max-w-[1440px] mx-auto"><div className="flex flex-col w-full gap-space-lg">

<div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-space-md p-space-lg rounded-xl bg-surface-container-lowest shadow-sm relative overflow-hidden">
<div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-secondary-fixed/40 blur-3xl pointer-events-none"></div>
<div className="flex items-center gap-space-md z-10">
<div className="relative">
<img className="w-14 h-14 rounded-xl object-cover shadow-sm" data-alt="Professional Nigerian design agency creative director in a sleek modern Lagos architectural studio with ambient moody lighting and dual monitor workstations" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCLRCTs_OVSKCN3Mf6NwDu5QOhMIvwqY05_9Wepqp6BMkqiZ6TRjmkuaWTlqVSwzKoKE4zUgxUTSfyPSxx3Gz7GR1Hf6TRbkvcCNtF1WeyNvz0qYpHLa28DMn9y7MN_lau9bNrHufejT-I2MsEGEdAwZLP6e0KqCYxF4r1AuOkxaG1nUEPTraLT0kmZLDV7AVGLr8rV6qYqrV1uo6QcpPo3n-PNsvjjrY4k9DCZvdk" />
<span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-surface-container-lowest flex items-center justify-center">
<span className="w-2.5 h-2.5 rounded-full bg-secondary"></span>
</span>
</div>
<div className="flex flex-col">
<div className="flex items-center gap-space-sm flex-wrap">
<h1 className="font-headline-sm text-headline-sm text-on-surface">Kenechukwu Studio</h1>
<span className="px-2 py-0.5 rounded-full bg-surface-container text-on-surface font-label-caps text-label-caps tracking-wider uppercase">Verified Tier 1 Provider</span>
<span className="px-2 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-caps text-label-caps flex items-center gap-1">
<span className="material-symbols-outlined text-[13px]">verified_user</span>
            Soroban Key: GD8N...9A21
          </span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">Primary Ledger: Stellar Public Testnet • Dual-Settlement Corridor (NGN / XLM Liquidity Pool)</p>
</div>
</div>
<div className="flex items-center gap-space-sm self-stretch md:self-auto z-10">
<Link className="flex-1 md:flex-none h-9 px-space-md rounded-lg bg-surface-container-low hover:bg-surface-container text-on-surface font-title-sm text-title-sm transition-colors flex items-center justify-center gap-space-xs" href="/settings">
<span className="material-symbols-outlined text-[18px]">tune</span>
<span>Payment Settings</span>
</Link>
<Link className="flex-1 md:flex-none h-9 px-space-md rounded-lg bg-primary-container hover:bg-primary text-on-primary font-title-sm text-title-sm transition-colors flex items-center justify-center gap-space-xs shadow-sm" href="/milestones">
<span className="material-symbols-outlined text-[18px]">add_task</span>
<span>Draft Milestone</span>
</Link>
</div>
</div>

<div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-space-md">

<div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-shadow">
<div className="flex items-start justify-between">
<div>
<span className="font-label-caps text-label-caps uppercase text-outline tracking-wider">Available for Withdrawal</span>
<div className="flex items-baseline gap-space-xs mt-1">
<span className="font-headline-md text-headline-md text-on-surface font-semibold tracking-tight">₦340,000</span>
<span className="font-tabular-ledger-md text-tabular-ledger-md text-outline font-normal">~472 XLM</span>
</div>
</div>
<div className="w-10 h-10 rounded-lg bg-secondary-fixed flex items-center justify-center text-secondary">
<span className="material-symbols-outlined text-[20px]">account_balance_wallet</span>
</div>
</div>
<div className="mt-4 pt-3 bg-surface-container-low -mx-space-lg -mb-space-lg px-space-lg pb-space-lg flex flex-col gap-space-xs">
<div className="flex items-center justify-between text-on-surface-variant">
<span className="font-body-sm text-body-sm">Released from Milestone 1</span>
<span className="font-label-caps text-label-caps text-secondary font-semibold">Ready</span>
</div>
<Link className="w-full h-8 mt-1 rounded bg-secondary hover:bg-secondary-container text-on-secondary font-title-sm text-title-sm flex items-center justify-center gap-space-xs transition-colors shadow-sm" id="withdraw-btn" href="/payments">
<span className="material-symbols-outlined text-[16px]">send_money</span>
<span>Withdraw to Bank / Stellar</span>
</Link>
</div>
</div>

<div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between group hover:shadow-md transition-shadow">
<div className="flex items-start justify-between">
<div>
<span className="font-label-caps text-label-caps uppercase text-outline tracking-wider">Escrow Locked Funds</span>
<div className="flex items-baseline gap-space-xs mt-1">
<span className="font-headline-md text-headline-md text-on-surface font-semibold tracking-tight">₦510,000</span>
<span className="font-tabular-ledger-md text-tabular-ledger-md text-outline font-normal">~708 XLM</span>
</div>
</div>
<div className="w-10 h-10 rounded-lg bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed-variant">
<span className="material-symbols-outlined text-[20px]">lock_clock</span>
</div>
</div>
<div className="mt-4 flex flex-col gap-1.5">
<div className="flex justify-between items-center text-body-sm font-body-sm">
<span className="text-on-surface-variant">Smart Contract Lock</span>
<span className="font-semibold text-on-surface">2 Milestones</span>
</div>
<div className="w-full h-1.5 rounded-full bg-surface-container-highest overflow-hidden">
<div className="h-full bg-secondary w-3/5 rounded-full"></div>
</div>
<p className="font-body-sm text-body-sm text-outline">Unlocks progressively upon client verification</p>
</div>
</div>

<div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between group hover:shadow-md transition-shadow">
<div className="flex items-start justify-between">
<div>
<span className="font-label-caps text-label-caps uppercase text-outline tracking-wider">Submitted Milestones</span>
<div className="flex items-baseline gap-space-xs mt-1">
<span className="font-headline-md text-headline-md text-on-surface font-semibold tracking-tight">1 Awaiting</span>
<span className="font-tabular-ledger-md text-tabular-ledger-md text-secondary font-semibold">₦255,000</span>
</div>
</div>
<div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-secondary">
<span className="material-symbols-outlined text-[20px]">pending_actions</span>
</div>
</div>
<div className="mt-4 flex flex-col gap-1">
<div className="flex items-center gap-space-xs">
<span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
<span className="font-title-sm text-title-sm text-on-surface truncate">Design Delivery</span>
</div>
<div className="flex items-center justify-between text-body-sm font-body-sm text-on-surface-variant">
<span>Submitted 4 hrs ago</span>
<span className="font-label-caps text-label-caps px-1.5 py-0.5 rounded bg-surface-container-high text-on-surface font-medium">In Review</span>
</div>
</div>
</div>

<div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between group hover:shadow-md transition-shadow">
<div className="flex items-start justify-between">
<div>
<span className="font-label-caps text-label-caps uppercase text-outline tracking-wider">Lifetime Settled</span>
<div className="flex items-baseline gap-space-xs mt-1">
<span className="font-headline-md text-headline-md text-on-surface font-semibold tracking-tight">₦4,150,000</span>
</div>
</div>
<div className="w-10 h-10 rounded-lg bg-surface-container-highest flex items-center justify-center text-on-surface">
<span className="material-symbols-outlined text-[20px]">auto_graph</span>
</div>
</div>
<div className="mt-4 flex items-center justify-between">
<div className="flex items-center gap-2">
<svg className="w-7 h-7 -rotate-90" viewBox="0 0 36 36">
<path className="text-surface-container-high stroke-current" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" strokeWidth="3.5"></path>
<path className="text-secondary stroke-current" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" strokeDasharray="100, 100" strokeLinecap="round" strokeWidth="3.5"></path>
</svg>
<div className="flex flex-col">
<span className="font-tabular-ledger-md text-tabular-ledger-md font-bold text-on-surface">100%</span>
<span className="font-label-caps text-label-caps text-outline">On-time Settle</span>
</div>
</div>
<div className="text-right">
<span className="font-tabular-ledger-md text-tabular-ledger-md font-semibold text-secondary">16 of 16</span>
<p className="font-label-caps text-label-caps text-on-surface-variant">Milestones Met</p>
</div>
</div>
</div>
</div>

<div className="p-space-md rounded-xl bg-gradient-to-r from-secondary/10 via-surface-container to-tertiary-fixed/40 shadow-sm flex items-center justify-between gap-space-md flex-wrap">
<div className="flex items-center gap-space-md min-w-0">
<div className="w-9 h-9 rounded-lg bg-surface-container-lowest flex items-center justify-center text-secondary shrink-0 shadow-sm">
<span className="material-symbols-outlined text-[20px]">smart_toy</span>
</div>
<div className="flex flex-col min-w-0">
<div className="flex items-center gap-space-sm">
<span className="font-title-sm text-title-sm text-on-surface font-semibold">Smart Settlement Assurance</span>
<span className="px-2 py-0.2 rounded-full bg-surface-container-lowest font-label-caps text-label-caps text-on-surface-variant font-medium">Algorithmic Check</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant truncate">
          Pro Tip: Contracts with AI-verified scope definitions experience <span className="font-semibold text-on-surface">94% fewer revision disputes</span> and 3.2x faster milestone approvals.
        </p>
</div>
</div>
<div className="flex items-center gap-space-sm shrink-0">
<Link className="h-8 px-space-md rounded bg-surface-container-lowest hover:bg-surface-bright text-on-surface font-title-sm text-title-sm transition-colors shadow-sm" href="/ai-review">
        Review Clause Engine
      </Link>
</div>
</div>

<div className="grid grid-cols-1 lg:grid-cols-3 gap-space-lg items-start">

<div className="lg:col-span-2 flex flex-col gap-space-lg">

<div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-space-md relative overflow-hidden">

<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm">
<div className="flex items-center gap-space-md">
<div className="w-12 h-12 rounded-xl bg-primary-container text-on-primary flex items-center justify-center font-bold text-title-md shrink-0">
              FT
            </div>
<div className="flex flex-col">
<div className="flex items-center gap-space-sm">
<h2 className="font-headline-sm text-headline-sm text-on-surface">Website Development</h2>
<span className="px-2 py-0.5 rounded-full bg-surface-container-high text-on-surface font-label-caps text-label-caps font-semibold">Active Escrow</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">
                Client: <span className="font-medium text-on-surface">Amara Okafor</span> • FinTech Labs West Africa • Contract #ST-2024-884
              </p>
</div>
</div>
<div className="text-right flex sm:flex-col items-center sm:items-end justify-between">
<span className="font-label-caps text-label-caps text-outline uppercase">Total Contract Value</span>
<span className="font-tabular-ledger-lg text-tabular-ledger-lg text-on-surface font-bold">₦850,000</span>
</div>
</div>

<div className="flex flex-col gap-1.5 pt-2">
<div className="flex justify-between items-center text-body-sm font-body-sm">
<span className="font-semibold text-on-surface">Contract Progress (40% Complete)</span>
<span className="font-tabular-ledger-md text-tabular-ledger-md text-outline">₦340k settled / ₦510k locked</span>
</div>
<div className="w-full h-2 rounded-full bg-surface-container-high overflow-hidden flex">
<div className="h-full bg-secondary w-[40%] rounded-l-full"></div>
<div className="h-full bg-secondary/30 w-[30%] animate-pulse"></div>
<div className="h-full bg-surface-container-high flex-1"></div>
</div>
<div className="flex justify-between text-label-caps font-label-caps text-outline mt-0.5">
<span>M1: Kickoff (Settled)</span>
<span className="text-secondary font-semibold">M2: Design Delivery (In Review)</span>
<span>M3: Soroban Contract</span>
</div>
</div>

<div className="p-space-md rounded-xl bg-surface-container-low shadow-sm flex flex-col gap-space-sm">
<div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-space-xs">
<div className="flex items-center gap-space-sm">
<span className="w-2.5 h-2.5 rounded-full bg-secondary animate-ping"></span>
<span className="font-title-md text-title-md text-on-surface font-semibold">Milestone 2 Submitted: Design System &amp; Wireframes</span>
</div>
<span className="px-2.5 py-1 rounded-full bg-surface-container-highest text-on-surface font-label-caps text-label-caps font-semibold flex items-center gap-1">
<span className="material-symbols-outlined text-[14px]">hourglass_top</span>
              Awaiting Client Approval
            </span>
</div>

<div className="p-space-sm rounded-lg bg-surface-container-lowest shadow-sm flex flex-col gap-space-xs">
<div className="flex items-center justify-between flex-wrap gap-2">
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-outline text-[18px]">link</span>
<span className="font-body-sm text-body-sm text-outline">Deliverable Preview:</span>
<a className="font-title-sm text-title-sm text-secondary hover:underline flex items-center gap-0.5" href="#">
                  figma.com/file/SF9024/FinTech-Labs-System-v2.1
                  <span className="material-symbols-outlined text-[14px]">open_in_new</span>
</a>
</div>
<span className="font-label-caps text-label-caps text-outline">Submission Hash: 0x82f...c49a</span>
</div>
<div className="flex flex-wrap items-center gap-space-sm pt-1">
<span className="font-label-caps text-label-caps uppercase text-outline">Submitted Assets:</span>
<span className="px-2 py-0.5 rounded bg-surface-container-low text-on-surface font-body-sm text-body-sm flex items-center gap-1">
<span className="material-symbols-outlined text-[14px] text-secondary">check_circle</span> 16 Responsive UI Pages (.fig)
              </span>
<span className="px-2 py-0.5 rounded bg-surface-container-low text-on-surface font-body-sm text-body-sm flex items-center gap-1">
<span className="material-symbols-outlined text-[14px] text-secondary">check_circle</span> Design Tokens Specification (JSON)
              </span>
<span className="px-2 py-0.5 rounded bg-surface-container-low text-on-surface font-body-sm text-body-sm flex items-center gap-1">
<span className="material-symbols-outlined text-[14px] text-secondary">check_circle</span> Interactive Prototype Flow
              </span>
</div>
</div>

<div className="flex items-center justify-between gap-space-md text-on-surface-variant pt-1 flex-wrap">
<div className="flex items-center gap-space-xs font-body-sm text-body-sm">
<span className="material-symbols-outlined text-[16px] text-secondary">schedule</span>
<span>Client has <span className="font-semibold text-on-surface">44 hours remaining</span> before automated reminder &amp; smart contract prompt</span>
</div>
<div className="flex items-center gap-space-xs">
<button className="h-7 px-space-sm rounded bg-surface-container hover:bg-surface-container-high text-on-surface font-title-sm text-title-sm transition-colors text-xs flex items-center gap-1">
<span className="material-symbols-outlined text-[14px]">chat</span>
                Message Amara
              </button>
<button className="h-7 px-space-sm rounded bg-surface-container hover:bg-surface-container-high text-on-surface font-title-sm text-title-sm transition-colors text-xs flex items-center gap-1">
<span className="material-symbols-outlined text-[14px]">edit_note</span>
                Amend Files
              </button>
</div>
</div>
</div>

<div className="p-space-md rounded-xl bg-surface-container-lowest shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-space-md">
<div className="flex items-start gap-space-md">
<div className="w-9 h-9 rounded-lg bg-surface-container-low flex items-center justify-center text-outline shrink-0 mt-0.5">
<span className="font-tabular-ledger-md text-tabular-ledger-md font-bold">M3</span>
</div>
<div className="flex flex-col">
<div className="flex items-center gap-space-sm">
<h3 className="font-title-md text-title-md text-on-surface">Full Stack Integration &amp; Soroban Deployment</h3>
<span className="px-2 py-0.2 rounded-full bg-surface-container text-on-surface-variant font-label-caps text-label-caps">Next Up</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">Stellar testnet smart contract binding + Next.js web application deployment.</p>
<div className="flex items-center gap-space-md mt-1 font-body-sm text-body-sm text-outline">
<span>Value: <strong className="text-on-surface">₦255,000</strong></span>
<span>•</span>
<span>Deadline: May 28, 2025</span>
</div>
</div>
</div>
<Link className="h-9 px-space-md rounded-lg bg-secondary hover:bg-secondary-container text-on-secondary font-title-sm text-title-sm flex items-center gap-space-xs transition-colors shrink-0 shadow-sm" id="submit-m3-btn" href="/milestones">
<span className="material-symbols-outlined text-[18px]">cloud_upload</span>
<span>Submit Deliverable</span>
</Link>
</div>
</div>

<div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-space-md">
<div className="flex items-center justify-between">
<div className="flex flex-col">
<h2 className="font-title-md text-title-md text-on-surface">Recent Disbursements &amp; Invoices</h2>
<p className="font-body-sm text-body-sm text-on-surface-variant">Immutable records verified via Stellar consensus ledger</p>
</div>
<button className="h-8 px-space-sm rounded bg-surface-container-low hover:bg-surface-container text-on-surface font-title-sm text-title-sm flex items-center gap-1 text-xs transition-colors">
<span className="material-symbols-outlined text-[16px]">file_download</span>
            Export CSV
          </button>
</div>

<div className="overflow-x-auto -mx-space-lg">
<table className="w-full text-left border-collapse">
<thead>
<tr className="bg-surface-container-low text-outline font-label-caps text-label-caps uppercase tracking-wider">
<th className="py-space-sm px-space-lg">Invoice ID</th>
<th className="py-space-sm px-space-md">Contract &amp; Milestone</th>
<th className="py-space-sm px-space-md">Ledger Hash</th>
<th className="py-space-sm px-space-md text-right">Amount</th>
<th className="py-space-sm px-space-md text-center">Status</th>
<th className="py-space-sm px-space-lg text-right">Receipt</th>
</tr>
</thead>
<tbody className="font-body-sm text-body-sm divide-y-0">

<tr className="hover:bg-surface-container-low transition-colors group">
<td className="py-space-sm px-space-lg font-tabular-ledger-md text-tabular-ledger-md font-semibold text-on-surface">
                  #INV-2025-091
                </td>
<td className="py-space-sm px-space-md">
<div className="flex flex-col">
<span className="font-title-sm text-title-sm text-on-surface">Website Development</span>
<span className="text-outline text-xs">Milestone 1: Project Kickoff &amp; Architecture</span>
</div>
</td>
<td className="py-space-sm px-space-md font-tabular-ledger-md text-tabular-ledger-md text-secondary">
<span className="flex items-center gap-1 cursor-pointer hover:underline" title="Stellar Horizon Transaction">
                    7d4e...3b19
                    <span className="material-symbols-outlined text-[13px]">arrow_outward</span>
</span>
</td>
<td className="py-space-sm px-space-md text-right font-tabular-ledger-md text-tabular-ledger-md font-semibold text-on-surface">
                  ₦340,000
                </td>
<td className="py-space-sm px-space-md text-center">
<span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-caps text-label-caps font-semibold">
<span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                    Settled (Testnet)
                  </span>
</td>
<td className="py-space-sm px-space-lg text-right">
<button className="p-1 rounded text-outline hover:text-on-surface hover:bg-surface-container transition-colors inline-flex items-center" title="Download PDF Invoice">
<span className="material-symbols-outlined text-[18px]">download</span>
</button>
</td>
</tr>

<tr className="hover:bg-surface-container-low transition-colors group">
<td className="py-space-sm px-space-lg font-tabular-ledger-md text-tabular-ledger-md font-semibold text-on-surface">
                  #INV-2025-044
                </td>
<td className="py-space-sm px-space-md">
<div className="flex flex-col">
<span className="font-title-sm text-title-sm text-on-surface">Mobile Pay App Audit</span>
<span className="text-outline text-xs">Final Deliverable: Penetration Report</span>
</div>
</td>
<td className="py-space-sm px-space-md font-tabular-ledger-md text-tabular-ledger-md text-secondary">
<span className="flex items-center gap-1 cursor-pointer hover:underline" title="Stellar Horizon Transaction">
                    fa18...99e4
                    <span className="material-symbols-outlined text-[13px]">arrow_outward</span>
</span>
</td>
<td className="py-space-sm px-space-md text-right font-tabular-ledger-md text-tabular-ledger-md font-semibold text-on-surface">
                  ₦1,200,000
                </td>
<td className="py-space-sm px-space-md text-center">
<span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-caps text-label-caps font-semibold">
<span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                    Settled (Testnet)
                  </span>
</td>
<td className="py-space-sm px-space-lg text-right">
<button className="p-1 rounded text-outline hover:text-on-surface hover:bg-surface-container transition-colors inline-flex items-center" title="Download PDF Invoice">
<span className="material-symbols-outlined text-[18px]">download</span>
</button>
</td>
</tr>

<tr className="hover:bg-surface-container-low transition-colors group">
<td className="py-space-sm px-space-lg font-tabular-ledger-md text-tabular-ledger-md font-semibold text-on-surface">
                  #INV-2024-819
                </td>
<td className="py-space-sm px-space-md">
<div className="flex flex-col">
<span className="font-title-sm text-title-sm text-on-surface">Smart Contract Security Audit</span>
<span className="text-outline text-xs">Milestone 2: Soroban Rust Verification</span>
</div>
</td>
<td className="py-space-sm px-space-md font-tabular-ledger-md text-tabular-ledger-md text-secondary">
<span className="flex items-center gap-1 cursor-pointer hover:underline" title="Stellar Horizon Transaction">
                    3e01...c822
                    <span className="material-symbols-outlined text-[13px]">arrow_outward</span>
</span>
</td>
<td className="py-space-sm px-space-md text-right font-tabular-ledger-md text-tabular-ledger-md font-semibold text-on-surface">
                  ₦2,610,000
                </td>
<td className="py-space-sm px-space-md text-center">
<span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-caps text-label-caps font-semibold">
<span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                    Settled (Testnet)
                  </span>
</td>
<td className="py-space-sm px-space-lg text-right">
<button className="p-1 rounded text-outline hover:text-on-surface hover:bg-surface-container transition-colors inline-flex items-center" title="Download PDF Invoice">
<span className="material-symbols-outlined text-[18px]">download</span>
</button>
</td>
</tr>
</tbody>
</table>
</div>
</div>
</div>

<div className="flex flex-col gap-space-lg">

<div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-space-md">
<div className="flex items-center justify-between">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-secondary text-[20px]">token</span>
<h2 className="font-title-md text-title-md text-on-surface">Escrow Smart Vault</h2>
</div>
<span className="font-label-caps text-label-caps px-2 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-semibold">Soroban v22</span>
</div>
<div className="p-space-md rounded-lg bg-surface-container-low flex flex-col gap-space-sm">
<div className="flex justify-between items-center text-body-sm font-body-sm">
<span className="text-on-surface-variant">Contract Address</span>
<span className="font-tabular-ledger-md text-tabular-ledger-md text-on-surface font-mono font-medium">CA7X...L92Q</span>
</div>
<div className="flex justify-between items-center text-body-sm font-body-sm">
<span className="text-on-surface-variant">Locked Collateral</span>
<span className="font-tabular-ledger-md text-tabular-ledger-md text-on-surface font-semibold">708.33 XLM</span>
</div>
<div className="flex justify-between items-center text-body-sm font-body-sm">
<span className="text-on-surface-variant">Auto-Disburse Timeout</span>
<span className="font-tabular-ledger-md text-tabular-ledger-md text-on-surface font-medium">48h 00m</span>
</div>
<div className="flex justify-between items-center text-body-sm font-body-sm">
<span className="text-on-surface-variant">Arbitration Oracle</span>
<span className="font-tabular-ledger-md text-tabular-ledger-md text-secondary font-medium">SettleFlow Protocol</span>
</div>
</div>

<div className="flex flex-col gap-space-xs">
<span className="font-label-caps text-label-caps uppercase text-outline">Designated Payout Rails</span>
<div className="p-space-sm rounded-lg bg-surface-container-lowest shadow-sm flex items-center justify-between">
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-outline text-[20px]">account_balance</span>
<div className="flex flex-col">
<span className="font-title-sm text-title-sm text-on-surface">Access Bank Nigeria</span>
<span className="font-body-sm text-body-sm text-outline">•••• 4892 (NGN Fast Rail)</span>
</div>
</div>
<span className="material-symbols-outlined text-secondary text-[18px]">radio_button_checked</span>
</div>
<div className="p-space-sm rounded-lg bg-surface-container-lowest shadow-sm flex items-center justify-between">
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-outline text-[20px]">currency_exchange</span>
<div className="flex flex-col">
<span className="font-title-sm text-title-sm text-on-surface">Stellar Custodial Key</span>
<span className="font-body-sm text-body-sm text-outline">GDK3...4B82 (Instant XLM)</span>
</div>
</div>
<span className="material-symbols-outlined text-outline text-[18px]">radio_button_unchecked</span>
</div>
</div>
<Link className="w-full h-9 rounded bg-primary-container hover:bg-primary text-on-primary font-title-sm text-title-sm transition-colors flex items-center justify-center gap-space-xs" href="/payments">
<span className="material-symbols-outlined text-[16px]">account_balance_wallet</span>
<span>Initiate Fast Withdrawal</span>
</Link>
</div>

<div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-space-md">
<div className="flex items-center justify-between">
<h2 className="font-title-md text-title-md text-on-surface">Contract Audit Log</h2>
<span className="flex h-2 w-2 relative">
<span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
<span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
</span>
</div>
<div className="flex flex-col gap-space-md relative">

<div className="flex items-start gap-space-sm">
<div className="w-7 h-7 rounded-full bg-secondary-fixed flex items-center justify-center text-secondary shrink-0 mt-0.5">
<span className="material-symbols-outlined text-[14px]">upload_file</span>
</div>
<div className="flex flex-col">
<p className="font-body-sm text-body-sm text-on-surface">
<strong>Milestone 2 Deliverables</strong> submitted to Amara Okafor.
              </p>
<span className="font-label-caps text-label-caps text-outline">4 hours ago • IPFS CID QmZ3...</span>
</div>
</div>

<div className="flex items-start gap-space-sm">
<div className="w-7 h-7 rounded-full bg-surface-container flex items-center justify-center text-on-surface shrink-0 mt-0.5">
<span className="material-symbols-outlined text-[14px]">lock_reset</span>
</div>
<div className="flex flex-col">
<p className="font-body-sm text-body-sm text-on-surface">
<strong>₦510,000 Escrow Locked</strong> in Soroban Contract for Milestones 2 &amp; 3.
              </p>
<span className="font-label-caps text-label-caps text-outline">Yesterday at 16:40 • Block #492812</span>
</div>
</div>

<div className="flex items-start gap-space-sm">
<div className="w-7 h-7 rounded-full bg-secondary-fixed flex items-center justify-center text-secondary shrink-0 mt-0.5">
<span className="material-symbols-outlined text-[14px]">price_check</span>
</div>
<div className="flex flex-col">
<p className="font-body-sm text-body-sm text-on-surface">
<strong>₦340,000 Released</strong> from Milestone 1 by Amara Okafor.
              </p>
<span className="font-label-caps text-label-caps text-outline">2 days ago • Verified 100% complete</span>
</div>
</div>
</div>
</div>

<div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-space-sm">
<span className="font-label-caps text-label-caps uppercase text-outline">Dispute Protection</span>
<div className="flex items-center gap-space-md">
<div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-secondary shrink-0">
<span className="material-symbols-outlined text-[22px]">shield</span>
</div>
<div className="flex flex-col">
<span className="font-title-sm text-title-sm text-on-surface">100% Escrow Protection</span>
<span className="font-body-sm text-body-sm text-outline">Funds guaranteed in Soroban testnet lockbox before work commences.</span>
</div>
</div>
</div>
</div>
</div>

<div className="fixed inset-0 bg-primary/40 backdrop-blur-sm z-50 flex items-center justify-center hidden p-space-md" id="submission-modal">
<div className="w-full max-w-lg rounded-xl bg-surface-container-lowest shadow-xl flex flex-col overflow-hidden animate-in fade-in duration-200">
<div className="p-space-lg bg-surface-container-low flex items-center justify-between">
<div className="flex items-center gap-space-sm">
<div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center text-on-secondary">
<span className="material-symbols-outlined text-[18px]">upload</span>
</div>
<div>
<h3 className="font-headline-sm text-headline-sm text-on-surface">Submit Milestone 3</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">Soroban Deployment Deliverables</p>
</div>
</div>
<button className="p-1 rounded text-outline hover:text-on-surface hover:bg-surface-container transition-colors" id="close-modal-btn">
<span className="material-symbols-outlined text-[20px]">close</span>
</button>
</div>
<div className="p-space-lg flex flex-col gap-space-md">
<div className="flex flex-col gap-1">
<label className="font-title-sm text-title-sm text-on-surface">Repository or Smart Contract Address</label>
<input className="w-full h-9 px-space-md rounded-lg bg-surface-container-low font-body-sm text-body-sm text-on-surface focus:outline-none focus:bg-surface-container-lowest" placeholder="https://github.com/... or Soroban Address" type="text" />
</div>
<div className="flex flex-col gap-1">
<label className="font-title-sm text-title-sm text-on-surface">Deliverable Notes &amp; Verification Proof</label>
<textarea className="w-full p-space-md rounded-lg bg-surface-container-low font-body-sm text-body-sm text-on-surface focus:outline-none focus:bg-surface-container-lowest resize-none" placeholder="Describe staging deployment URL, automated tests run, and Soroban key bindings..." rows="3"></textarea>
</div>
<div className="p-space-sm rounded-lg bg-surface-container-low flex items-center gap-space-sm text-body-sm font-body-sm text-on-surface-variant">
<span className="material-symbols-outlined text-secondary text-[18px]">verified</span>
<span>Will trigger 48-hour client inspection timer upon signature.</span>
</div>
</div>
<div className="p-space-md bg-surface-container-low flex items-center justify-end gap-space-sm">
<button className="h-9 px-space-md rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface font-title-sm text-title-sm transition-colors" id="cancel-modal-btn">
          Cancel
        </button>
<button className="h-9 px-space-md rounded-lg bg-secondary hover:bg-secondary-container text-on-secondary font-title-sm text-title-sm flex items-center gap-space-xs transition-colors shadow-sm" id="confirm-submit-btn">
<span className="material-symbols-outlined text-[16px]">fingerprint</span>
<span>Sign &amp; Submit ₦255,000</span>
</button>
</div>
</div>
</div>

</div></div></main></div>
    </>
  );
}
