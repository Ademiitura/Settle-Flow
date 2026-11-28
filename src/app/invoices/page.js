import Link from "next/link";

export default function Page() {
  return (
    <>
      <aside className="fixed left-0 top-0 h-full w-64 bg-surface-container-lowest z-50 flex flex-col justify-between shadow-[0_1px_8px_rgba(0,0,0,0.04)]"><div className="flex flex-col"><div className="h-16 px-gutter flex items-center gap-space-sm bg-surface-container-lowest"><img alt="SettleFlow Brand Logo" className="h-8 w-auto object-contain" src="https://lh3.googleusercontent.com/aida/ALJJyrCqwws_8Dp9w_8_QMuvydU-bMg7z9elglcBYWHUHG_Qr5M7S57FhNw3mAZoie0xz_FIhCo06BeS__VpDOyZoH6c6MErAOV-aKwzEYo1dPIar7m8mSOzjkkV5MzPfRMr8hjSGTrTkOjElwu9kv4_lebKdCM5nTSbUKmZV8j-l-81iV7qs_BSBwz3dfEKY_VX7MSxqIX8ECcWe6GQLexNBgoB3ehaOsR4u1L6oSbAVFH4" /><div className="flex flex-col"><span className="font-title-sm text-title-sm text-on-surface tracking-tight leading-none">SettleFlow</span><span className="font-label-caps text-label-caps text-on-surface-variant font-medium mt-1">v2.4 Testnet</span></div></div><div className="px-space-md py-space-sm"><p className="font-label-caps text-label-caps uppercase tracking-wider text-outline px-space-sm mb-space-xs">Operations</p><nav className="space-y-space-xs flex flex-col" data-active-classes="bg-surface-container text-on-surface font-semibold"><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="overview" href="/client-dashboard"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">grid_view</span><span>Overview</span></div></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="contracts" href="/contract-details"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">description</span><span>Contracts</span></div></Link><Link aria-current="page" className="flex items-center justify-between px-space-md py-space-sm rounded-lg transition-colors bg-surface-container text-on-surface font-semibold" data-path="invoices" href="/invoices"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">receipt_long</span><span>Invoices</span></div></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="milestones" href="/milestones"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">flag</span><span>Milestones</span></div></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="payments" href="/payments"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">account_balance_wallet</span><span>Payments</span></div></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="notifications" href="/notifications"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">notifications</span><span>Notifications</span></div><span className="px-space-xs py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-caps text-label-caps">3</span></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="settings" href="/settings"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">settings</span><span>Settings</span></div></Link></nav></div></div><div className="p-space-md space-y-space-sm bg-surface-container-lowest"><div className="p-space-sm rounded-lg bg-surface-container-low flex flex-col gap-space-xs"><div className="flex items-center justify-between"><span className="font-label-caps text-label-caps uppercase text-outline tracking-wider">Stellar Escrow</span><span className="flex h-2 w-2 relative"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span></span></div><div className="flex items-center justify-between font-tabular-ledger-md text-tabular-ledger-md text-on-surface"><span className="truncate font-body-sm text-body-sm text-on-surface-variant">GDK3...4B82</span><span className="font-bold">1,420.50 XLM</span></div></div><div className="grid grid-cols-2 p-1 bg-surface-container-low rounded-lg"><Link className="py-1 text-center font-label-md text-label-md rounded bg-surface-container-lowest text-on-surface shadow-[0_1px_4px_rgba(0,0,0,0.04)] font-medium" href="/client-dashboard">Client View</Link><Link className="py-1 text-center font-label-md text-label-md rounded text-on-surface-variant hover:text-on-surface font-medium transition-colors" href="/provider-dashboard">Provider</Link></div></div></aside><div className="pl-64"><header className="fixed top-0 left-64 right-0 h-16 bg-surface/80 backdrop-blur-xl z-40 flex items-center justify-between px-gutter shadow-[0_1px_8px_rgba(0,0,0,0.04)]"><div className="flex items-center gap-space-md flex-1 max-w-lg"><div className="relative w-full"><span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[18px]">search</span><input className="w-full pl-9 pr-14 py-space-xs h-9 bg-surface-container-low rounded-lg font-body-sm text-body-sm text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest" placeholder="Search contracts, invoices, milestones..." type="text" /><kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 font-label-caps text-label-caps text-outline bg-surface-container-highest px-1.5 py-0.5 rounded">⌘K</kbd></div><div className="hidden xl:flex items-center gap-space-xs px-space-sm py-1 bg-tertiary-fixed text-on-tertiary-fixed rounded-full shrink-0"><span className="material-symbols-outlined text-[14px]">lock</span><span className="font-label-caps text-label-caps font-semibold">Soroban Testnet</span></div></div><div className="flex items-center gap-space-md"><Link className="h-9 px-space-md bg-primary-container text-on-primary font-title-sm text-title-sm rounded-lg flex items-center gap-space-xs shadow-[0_1px_4px_rgba(20,36,58,0.1)] hover:bg-primary transition-colors" href="/create-contract"><span className="material-symbols-outlined text-[18px]">add</span><span>New Contract</span></Link><button className="relative p-space-xs text-on-surface-variant hover:text-on-surface transition-colors rounded-lg hover:bg-surface-container-low"><span className="material-symbols-outlined text-[20px]">notifications</span><span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-error"></span></button><div className="h-6 w-px bg-surface-container-highest"></div><div className="flex items-center gap-space-sm cursor-pointer py-1 px-space-xs rounded-lg hover:bg-surface-container-low transition-colors"><img alt="Profile" className="w-8 h-8 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjPIGOGzGM1efTLRV6d-jxDaJRve0CX68Ive1W3pr-57fvtmz1vG59eik3Ivotd59VqO827wl-_DANhpuvzQOCe4DX_mzWk5DnQpHlQx3j46AXp0D8OBDBUB4dYQaRnkVjZrfGs944UkUeTsyAgcdUDfhUXACcz9Qfu3k4yg4ww5Ni9SG_1EAtfDtD9dahOgvi9ma54bEx9I8ziIrf8Ld5BzjnXiiR3td3FUF8p_c" /><div className="hidden md:flex flex-col text-left"><span className="font-title-sm text-title-sm text-on-surface leading-tight">Amara Okafor</span><span className="font-label-caps text-label-caps text-outline leading-tight">Enterprise Client</span></div><span className="material-symbols-outlined text-outline text-[16px]">expand_more</span></div></div></header><main className="w-full pt-16 bg-surface min-h-screen"><div className="w-full px-gutter py-space-lg max-w-[1440px] mx-auto"><div className="flex flex-col w-full space-y-space-lg">

<div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
<div className="space-y-space-xs">
<div className="flex items-center gap-space-xs text-secondary font-label-caps text-label-caps uppercase tracking-wider">
<span className="material-symbols-outlined text-[14px]">receipt_long</span>
<span>Financial Operations</span>
<span className="text-outline">/</span>
<span className="text-on-surface-variant">Billing Pipeline</span>
</div>
<h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">Invoices &amp; Milestone Billing</h1>
<p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">Automated invoice generation tied to milestone deliveries and smart contract releases.</p>
</div>

<div className="flex items-center gap-space-sm shrink-0">
<button className="h-9 px-space-md bg-surface-container-low hover:bg-surface-container text-on-surface font-title-sm text-title-sm rounded-lg flex items-center gap-space-xs shadow-sm transition-all duration-200" id="exportBtn">
<span className="material-symbols-outlined text-[18px] text-outline">download</span>
<span>Export CSV/Tax Summary</span>
</button>
<Link className="h-9 px-space-md bg-primary-container text-on-primary font-title-sm text-title-sm rounded-lg flex items-center gap-space-xs shadow-md hover:bg-primary transition-all duration-200" href="/invoices">
<span className="material-symbols-outlined text-[18px]">add_circle</span>
<span>Create Manual Invoice</span>
</Link>
</div>
</div>

<div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-space-md">

<div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm hover:shadow-md transition-shadow relative overflow-hidden flex flex-col justify-between">
<div className="flex items-start justify-between">
<div>
<span className="font-label-caps text-label-caps uppercase text-outline tracking-wider block">Total Invoiced</span>
<div className="font-tabular-ledger-lg text-tabular-ledger-lg text-on-surface mt-1">₦5,280,000</div>
</div>
<div className="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-primary-container">
<span className="material-symbols-outlined text-[20px]">account_balance</span>
</div>
</div>
<div className="mt-space-md flex items-center justify-between text-body-sm text-on-surface-variant">
<span className="font-medium text-on-surface">14 Invoices</span>
<span className="text-secondary font-label-caps text-label-caps flex items-center gap-0.5">
<span className="material-symbols-outlined text-[14px]">north_east</span> 100% Soroban tracked
        </span>
</div>
<div className="absolute -right-6 -bottom-6 w-24 h-24 bg-surface-container-low/40 rounded-full blur-xl pointer-events-none"></div>
</div>

<div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm hover:shadow-md transition-shadow relative overflow-hidden flex flex-col justify-between">
<div className="flex items-start justify-between">
<div>
<span className="font-label-caps text-label-caps uppercase text-outline tracking-wider block">Paid &amp; Settled</span>
<div className="font-tabular-ledger-lg text-tabular-ledger-lg text-on-surface mt-1 text-secondary">₦4,430,000</div>
</div>
<div className="w-10 h-10 rounded-lg bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed">
<span className="material-symbols-outlined text-[20px]">verified</span>
</div>
</div>
<div className="mt-space-md flex items-center justify-between text-body-sm text-on-surface-variant">
<span className="font-medium text-on-surface">12 Invoices</span>
<div className="flex items-center gap-1 font-tabular-ledger-md text-tabular-ledger-md text-on-surface-variant">
<span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
<span>83.9% Settlement Rate</span>
</div>
</div>
<div className="absolute -right-6 -bottom-6 w-24 h-24 bg-secondary/5 rounded-full blur-xl pointer-events-none"></div>
</div>

<div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm hover:shadow-md transition-shadow relative overflow-hidden flex flex-col justify-between">
<div className="flex items-start justify-between">
<div>
<span className="font-label-caps text-label-caps uppercase text-outline tracking-wider block">Pending Approval</span>
<div className="font-tabular-ledger-lg text-tabular-ledger-lg text-on-surface mt-1">₦255,000</div>
</div>
<div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-secondary-container">
<span className="material-symbols-outlined text-[20px]">hourglass_top</span>
</div>
</div>
<div className="mt-space-md flex items-center justify-between text-body-sm text-on-surface-variant">
<span className="font-medium text-on-surface truncate max-w-[130px]">M2 - Website Dev</span>
<span className="px-space-xs py-0.5 rounded-full bg-surface-container text-on-surface font-label-caps text-label-caps font-semibold">1 Review</span>
</div>
<div className="absolute -right-6 -bottom-6 w-24 h-24 bg-surface-container/60 rounded-full blur-xl pointer-events-none"></div>
</div>

<div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm hover:shadow-md transition-shadow relative overflow-hidden flex flex-col justify-between">
<div className="flex items-start justify-between">
<div>
<span className="font-label-caps text-label-caps uppercase text-outline tracking-wider block">Upcoming Scheduled</span>
<div className="font-tabular-ledger-lg text-tabular-ledger-lg text-on-surface mt-1">₦595,000</div>
</div>
<div className="w-10 h-10 rounded-lg bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed">
<span className="material-symbols-outlined text-[20px]">event_repeat</span>
</div>
</div>
<div className="mt-space-md flex items-center justify-between text-body-sm text-on-surface-variant">
<span className="font-medium text-on-surface">Milestone 3 &amp; Final</span>
<span className="text-on-surface-variant font-label-caps text-label-caps">Est. 14 Days</span>
</div>
<div className="absolute -right-6 -bottom-6 w-24 h-24 bg-tertiary-fixed/30 rounded-full blur-xl pointer-events-none"></div>
</div>
</div>

<div className="bg-gradient-to-r from-surface-container-lowest via-surface-container-low to-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col lg:flex-row items-start lg:items-center justify-between gap-space-md">
<div className="flex items-center gap-space-md">
<div className="w-12 h-12 rounded-xl bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed shrink-0 shadow-inner">
<span className="material-symbols-outlined text-[24px]">token</span>
</div>
<div className="space-y-0.5">
<div className="flex items-center gap-space-xs">
<span className="font-title-sm text-title-sm text-on-surface">Stellar Horizon Smart Ledger Synchronizer</span>
<span className="px-space-xs py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-caps text-label-caps">Auto-Release Active</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">Invoices auto-reconcile within 1 block ledger finality once proof of work artifact passes SHA-256 validation.</p>
</div>
</div>
<div className="flex items-center gap-space-lg w-full lg:w-auto justify-between lg:justify-end">
<div className="text-right">
<div className="font-label-caps text-label-caps text-outline uppercase">Gas / Consensus Fee</div>
<div className="font-tabular-ledger-md text-tabular-ledger-md text-on-surface font-semibold">0.00001 XLM (Free Tier)</div>
</div>
<div className="h-8 w-px bg-surface-container-highest hidden sm:block"></div>
<button className="px-space-md py-1.5 bg-surface-container hover:bg-surface-container-high rounded-lg text-on-surface font-title-sm text-title-sm flex items-center gap-space-xs transition-colors">
<span className="material-symbols-outlined text-[16px] text-secondary">tune</span>
<span>Contract Thresholds</span>
</button>
</div>
</div>

<div className="bg-surface-container-lowest rounded-xl shadow-sm flex flex-col overflow-hidden">

<div className="p-space-md flex flex-col md:flex-row items-stretch md:items-center justify-between gap-space-md bg-surface-container-lowest">

<div className="flex items-center p-1 bg-surface-container-low rounded-lg overflow-x-auto">
<button className="filter-tab px-space-md py-1.5 rounded font-title-sm text-title-sm text-on-surface bg-surface-container-lowest shadow-sm font-semibold transition-all" data-filter="all">
          All Invoices <span className="ml-1 text-on-surface-variant font-label-caps text-label-caps">14</span>
</button>
<button className="filter-tab px-space-md py-1.5 rounded font-title-sm text-title-sm text-on-surface-variant hover:text-on-surface transition-all" data-filter="paid">
          Paid &amp; Released <span className="ml-1 text-outline font-label-caps text-label-caps">12</span>
</button>
<button className="filter-tab px-space-md py-1.5 rounded font-title-sm text-title-sm text-on-surface-variant hover:text-on-surface transition-all" data-filter="pending">
          Pending Release <span className="ml-1 text-outline font-label-caps text-label-caps">1</span>
</button>
<button className="filter-tab px-space-md py-1.5 rounded font-title-sm text-title-sm text-on-surface-variant hover:text-on-surface transition-all" data-filter="draft">
          Draft <span className="ml-1 text-outline font-label-caps text-label-caps">1</span>
</button>
</div>

<div className="flex items-center gap-space-sm flex-1 md:max-w-md justify-end">
<div className="relative w-full">
<span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[18px]">filter_list</span>
<input className="w-full pl-9 pr-4 py-1.5 h-9 bg-surface-container-low rounded-lg font-body-sm text-body-sm text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest shadow-inner transition-colors" id="invoiceSearch" placeholder="Search by ID, client, or milestone..." type="text" />
</div>
<button className="h-9 px-space-sm bg-surface-container-low hover:bg-surface-container text-on-surface-variant rounded-lg flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-[18px]">calendar_today</span>
</button>
</div>
</div>

<div className="overflow-x-auto w-full">
<table className="w-full text-left border-collapse">
<thead>
<tr className="bg-surface-container-low/70 h-10">
<th className="px-space-md font-label-caps text-label-caps text-outline uppercase tracking-wider">Invoice ID</th>
<th className="px-space-md font-label-caps text-label-caps text-outline uppercase tracking-wider">Contract / Milestone</th>
<th className="px-space-md font-label-caps text-label-caps text-outline uppercase tracking-wider">Client / Payee</th>
<th className="px-space-md font-label-caps text-label-caps text-outline uppercase tracking-wider">Issue Date</th>
<th className="px-space-md font-label-caps text-label-caps text-outline uppercase tracking-wider">Due Date</th>
<th className="px-space-md font-label-caps text-label-caps text-outline uppercase tracking-wider text-right">Amount (₦ / XLM)</th>
<th className="px-space-md font-label-caps text-label-caps text-outline uppercase tracking-wider text-center">Escrow Status</th>
<th className="px-space-md font-label-caps text-label-caps text-outline uppercase tracking-wider text-right">Actions</th>
</tr>
</thead>
<tbody className="divide-y-0" id="invoiceTableBody">

<tr className="invoice-row bg-surface-container-lowest hover:bg-surface-container-low/50 transition-colors h-14 group" data-search="inv-2024-098-m2 website development kenechukwu studio design delivery" data-status="pending">
<td className="px-space-md font-tabular-ledger-md text-tabular-ledger-md font-semibold text-on-surface whitespace-nowrap">
<div className="flex items-center gap-space-xs">
<span className="w-2 h-2 rounded-full bg-secondary-container animate-pulse"></span>
<span className="text-secondary font-bold">#INV-2024-098-M2</span>
</div>
</td>
<td className="px-space-md whitespace-nowrap">
<div className="flex flex-col">
<span className="font-title-sm text-title-sm text-on-surface">Website Development</span>
<span className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1">
<span className="material-symbols-outlined text-[14px] text-outline">flag</span>
                  Milestone 2: Design Delivery
                </span>
</div>
</td>
<td className="px-space-md whitespace-nowrap">
<div className="flex items-center gap-space-xs">
<div className="w-7 h-7 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-label-caps text-label-caps">KS</div>
<div className="flex flex-col">
<span className="font-title-sm text-title-sm text-on-surface leading-tight">Kenechukwu Studio</span>
<span className="font-body-sm text-body-sm text-outline leading-tight">Vendor Verified</span>
</div>
</div>
</td>
<td className="px-space-md font-body-sm text-body-sm text-on-surface-variant whitespace-nowrap">Oct 24, 2024</td>
<td className="px-space-md font-body-sm text-body-sm text-on-surface-variant whitespace-nowrap">
<span className="text-error font-medium">Nov 04, 2024 (In 4d)</span>
</td>
<td className="px-space-md text-right whitespace-nowrap">
<div className="flex flex-col items-end">
<span className="font-tabular-ledger-md text-tabular-ledger-md text-on-surface font-bold">₦255,000</span>
<span className="font-label-caps text-label-caps text-outline flex items-center gap-0.5">
<span className="text-tertiary-container font-medium">≈ 1,847.82 XLM</span>
</span>
</div>
</td>
<td className="px-space-md text-center whitespace-nowrap">
<span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface font-label-caps text-label-caps font-semibold shadow-xs">
<span className="w-1.5 h-1.5 rounded-full bg-secondary-container"></span>
<span>Awaiting Verification</span>
</span>
</td>
<td className="px-space-md text-right whitespace-nowrap">
<div className="flex items-center justify-end gap-space-xs">
<button className="h-8 px-space-sm bg-primary-container text-on-primary hover:bg-primary rounded font-label-md text-label-md flex items-center gap-1 transition-colors">
<span className="material-symbols-outlined text-[16px]">visibility</span>
<span>Inspect</span>
</button>
<button className="h-8 w-8 rounded text-outline hover:text-on-surface hover:bg-surface-container flex items-center justify-center transition-colors" title="Download PDF">
<span className="material-symbols-outlined text-[18px]">download</span>
</button>
</div>
</td>
</tr>

<tr className="invoice-row bg-surface-container-lowest hover:bg-surface-container-low/50 transition-colors h-14 group" data-search="inv-2024-098-m1 website development kenechukwu studio kickoff 0x8f2c" data-status="paid">
<td className="px-space-md font-tabular-ledger-md text-tabular-ledger-md font-semibold text-on-surface whitespace-nowrap">
<div className="flex items-center gap-space-xs">
<span className="w-2 h-2 rounded-full bg-secondary"></span>
<span>#INV-2024-098-M1</span>
</div>
</td>
<td className="px-space-md whitespace-nowrap">
<div className="flex flex-col">
<span className="font-title-sm text-title-sm text-on-surface">Website Development</span>
<span className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1">
<span className="material-symbols-outlined text-[14px] text-outline">flag</span>
                  Milestone 1: Project Kickoff &amp; Arch
                </span>
</div>
</td>
<td className="px-space-md whitespace-nowrap">
<div className="flex items-center gap-space-xs">
<div className="w-7 h-7 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-label-caps text-label-caps">KS</div>
<div className="flex flex-col">
<span className="font-title-sm text-title-sm text-on-surface leading-tight">Kenechukwu Studio</span>
<span className="font-body-sm text-body-sm text-outline leading-tight">Vendor Verified</span>
</div>
</div>
</td>
<td className="px-space-md font-body-sm text-body-sm text-on-surface-variant whitespace-nowrap">Oct 02, 2024</td>
<td className="px-space-md font-body-sm text-body-sm text-on-surface-variant whitespace-nowrap">Oct 12, 2024</td>
<td className="px-space-md text-right whitespace-nowrap">
<div className="flex flex-col items-end">
<span className="font-tabular-ledger-md text-tabular-ledger-md text-on-surface font-bold">₦340,000</span>
<span className="font-label-caps text-label-caps text-outline flex items-center gap-0.5">
<span className="text-tertiary-container font-medium">2,463.76 XLM</span>
</span>
</div>
</td>
<td className="px-space-md text-center whitespace-nowrap">
<span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-caps text-label-caps font-semibold">
<span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
<span>Settled on Testnet</span>
</span>
</td>
<td className="px-space-md text-right whitespace-nowrap">
<div className="flex items-center justify-end gap-space-xs">
<a className="h-8 px-space-xs text-on-tertiary-fixed-variant hover:bg-tertiary-fixed/30 rounded font-label-caps text-label-caps flex items-center gap-1 transition-colors" href="#hash-modal" title="View Stellar Consensus">
<span className="material-symbols-outlined text-[15px]">lock_clock</span>
<span>0x8f2c...4a</span>
</a>
<button className="h-8 w-8 rounded text-outline hover:text-on-surface hover:bg-surface-container flex items-center justify-center transition-colors" title="Download PDF Receipt">
<span className="material-symbols-outlined text-[18px]">receipt</span>
</button>
</div>
</td>
</tr>

<tr className="invoice-row bg-surface-container-lowest hover:bg-surface-container-low/50 transition-colors h-14 group" data-search="inv-2024-089-m3 cross-border logistics api logistics lab smart contract" data-status="paid">
<td className="px-space-md font-tabular-ledger-md text-tabular-ledger-md font-semibold text-on-surface whitespace-nowrap">
<div className="flex items-center gap-space-xs">
<span className="w-2 h-2 rounded-full bg-secondary"></span>
<span>#INV-2024-089-M3</span>
</div>
</td>
<td className="px-space-md whitespace-nowrap">
<div className="flex flex-col">
<span className="font-title-sm text-title-sm text-on-surface">Cross-Border Logistics API</span>
<span className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1">
<span className="material-symbols-outlined text-[14px] text-outline">flag</span>
                  Milestone 3: Final Production Deploy
                </span>
</div>
</td>
<td className="px-space-md whitespace-nowrap">
<div className="flex items-center gap-space-xs">
<div className="w-7 h-7 rounded-full bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center font-label-caps text-label-caps">LL</div>
<div className="flex flex-col">
<span className="font-title-sm text-title-sm text-on-surface leading-tight">Logistics Lab Ltd</span>
<span className="font-body-sm text-body-sm text-outline leading-tight">Contract ID: #4401</span>
</div>
</div>
</td>
<td className="px-space-md font-body-sm text-body-sm text-on-surface-variant whitespace-nowrap">Sep 19, 2024</td>
<td className="px-space-md font-body-sm text-body-sm text-on-surface-variant whitespace-nowrap">Sep 28, 2024</td>
<td className="px-space-md text-right whitespace-nowrap">
<div className="flex flex-col items-end">
<span className="font-tabular-ledger-md text-tabular-ledger-md text-on-surface font-bold">₦1,850,000</span>
<span className="font-label-caps text-label-caps text-outline flex items-center gap-0.5">
<span className="text-tertiary-container font-medium">13,405.80 XLM</span>
</span>
</div>
</td>
<td className="px-space-md text-center whitespace-nowrap">
<span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-caps text-label-caps font-semibold">
<span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
<span>Settled on Testnet</span>
</span>
</td>
<td className="px-space-md text-right whitespace-nowrap">
<div className="flex items-center justify-end gap-space-xs">
<a className="h-8 px-space-xs text-on-tertiary-fixed-variant hover:bg-tertiary-fixed/30 rounded font-label-caps text-label-caps flex items-center gap-1 transition-colors" href="#hash-modal" title="View Stellar Consensus">
<span className="material-symbols-outlined text-[15px]">lock_clock</span>
<span>0x31bb...9c</span>
</a>
<button className="h-8 w-8 rounded text-outline hover:text-on-surface hover:bg-surface-container flex items-center justify-center transition-colors" title="Download PDF Receipt">
<span className="material-symbols-outlined text-[18px]">receipt</span>
</button>
</div>
</td>
</tr>

<tr className="invoice-row bg-surface-container-lowest hover:bg-surface-container-low/50 transition-colors h-14 group" data-search="inv-2024-072-m1 security audit report chained security testnet" data-status="paid">
<td className="px-space-md font-tabular-ledger-md text-tabular-ledger-md font-semibold text-on-surface whitespace-nowrap">
<div className="flex items-center gap-space-xs">
<span className="w-2 h-2 rounded-full bg-secondary"></span>
<span>#INV-2024-072-M1</span>
</div>
</td>
<td className="px-space-md whitespace-nowrap">
<div className="flex flex-col">
<span className="font-title-sm text-title-sm text-on-surface">Security Audit &amp; Pentest</span>
<span className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1">
<span className="material-symbols-outlined text-[14px] text-outline">flag</span>
                  Milestone 1: Smart Contract Threat Model
                </span>
</div>
</td>
<td className="px-space-md whitespace-nowrap">
<div className="flex items-center gap-space-xs">
<div className="w-7 h-7 rounded-full bg-surface-container-highest text-on-surface flex items-center justify-center font-label-caps text-label-caps">CS</div>
<div className="flex flex-col">
<span className="font-title-sm text-title-sm text-on-surface leading-tight">Chained Security Org</span>
<span className="font-body-sm text-body-sm text-outline leading-tight">Contract ID: #1092</span>
</div>
</div>
</td>
<td className="px-space-md font-body-sm text-body-sm text-on-surface-variant whitespace-nowrap">Aug 14, 2024</td>
<td className="px-space-md font-body-sm text-body-sm text-on-surface-variant whitespace-nowrap">Aug 22, 2024</td>
<td className="px-space-md text-right whitespace-nowrap">
<div className="flex flex-col items-end">
<span className="font-tabular-ledger-md text-tabular-ledger-md text-on-surface font-bold">₦2,240,000</span>
<span className="font-label-caps text-label-caps text-outline flex items-center gap-0.5">
<span className="text-tertiary-container font-medium">16,231.88 XLM</span>
</span>
</div>
</td>
<td className="px-space-md text-center whitespace-nowrap">
<span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-caps text-label-caps font-semibold">
<span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
<span>Settled on Testnet</span>
</span>
</td>
<td className="px-space-md text-right whitespace-nowrap">
<div className="flex items-center justify-end gap-space-xs">
<a className="h-8 px-space-xs text-on-tertiary-fixed-variant hover:bg-tertiary-fixed/30 rounded font-label-caps text-label-caps flex items-center gap-1 transition-colors" href="#hash-modal" title="View Stellar Consensus">
<span className="material-symbols-outlined text-[15px]">lock_clock</span>
<span>0x9a83...01</span>
</a>
<button className="h-8 w-8 rounded text-outline hover:text-on-surface hover:bg-surface-container flex items-center justify-center transition-colors" title="Download PDF Receipt">
<span className="material-symbols-outlined text-[18px]">receipt</span>
</button>
</div>
</td>
</tr>

<tr className="invoice-row bg-surface-container-lowest hover:bg-surface-container-low/50 transition-colors h-14 group" data-search="inv-2024-104-d mobile banking app flutter wave draft milestone 3" data-status="draft">
<td className="px-space-md font-tabular-ledger-md text-tabular-ledger-md font-semibold text-on-surface-variant whitespace-nowrap">
<div className="flex items-center gap-space-xs">
<span className="w-2 h-2 rounded-full bg-outline"></span>
<span>#INV-2024-104-D</span>
</div>
</td>
<td className="px-space-md whitespace-nowrap">
<div className="flex flex-col">
<span className="font-title-sm text-title-sm text-on-surface">Mobile Banking App Redesign</span>
<span className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1">
<span className="material-symbols-outlined text-[14px] text-outline">pending_actions</span>
                  Milestone 3: Beta Testing Delivery
                </span>
</div>
</td>
<td className="px-space-md whitespace-nowrap">
<div className="flex items-center gap-space-xs">
<div className="w-7 h-7 rounded-full bg-surface-container-low text-on-surface-variant flex items-center justify-center font-label-caps text-label-caps">NA</div>
<div className="flex flex-col">
<span className="font-title-sm text-title-sm text-on-surface leading-tight">Nexus Analytics</span>
<span className="font-body-sm text-body-sm text-outline leading-tight">Drafting Terms</span>
</div>
</div>
</td>
<td className="px-space-md font-body-sm text-body-sm text-on-surface-variant whitespace-nowrap">Oct 28, 2024</td>
<td className="px-space-md font-body-sm text-body-sm text-on-surface-variant whitespace-nowrap">Nov 18, 2024</td>
<td className="px-space-md text-right whitespace-nowrap">
<div className="flex flex-col items-end">
<span className="font-tabular-ledger-md text-tabular-ledger-md text-on-surface font-bold">₦595,000</span>
<span className="font-label-caps text-label-caps text-outline flex items-center gap-0.5">
<span className="text-on-surface-variant font-medium">≈ 4,311.59 XLM</span>
</span>
</div>
</td>
<td className="px-space-md text-center whitespace-nowrap">
<span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label-caps text-label-caps font-semibold">
<span className="w-1.5 h-1.5 rounded-full bg-outline"></span>
<span>Unpublished Draft</span>
</span>
</td>
<td className="px-space-md text-right whitespace-nowrap">
<div className="flex items-center justify-end gap-space-xs">
<button className="h-8 px-space-sm bg-surface-container hover:bg-surface-container-high rounded text-on-surface font-label-md text-label-md flex items-center gap-1 transition-colors">
<span className="material-symbols-outlined text-[16px]">edit</span>
<span>Edit Draft</span>
</button>
</div>
</td>
</tr>
</tbody>
</table>
</div>

<div className="p-space-md bg-surface-container-low/40 flex flex-col sm:flex-row items-center justify-between gap-space-sm">
<div className="flex items-center gap-space-md">
<span className="font-body-sm text-body-sm text-on-surface-variant">Showing <span className="font-semibold text-on-surface">5</span> of <span className="font-semibold text-on-surface">14</span> milestone releases</span>
<div className="hidden sm:flex items-center gap-1 text-on-surface-variant font-label-caps text-label-caps">
<span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
<span>Ledger Index: #492,084,102</span>
</div>
</div>
<div className="flex items-center gap-space-xs">
<button className="h-8 px-space-sm rounded bg-surface-container-lowest text-on-surface-variant hover:text-on-surface font-title-sm text-title-sm disabled:opacity-40 transition-colors shadow-xs" disabled={true}>
          Previous
        </button>
<span className="h-8 px-3 rounded bg-primary-container text-on-primary font-title-sm text-title-sm flex items-center justify-center">1</span>
<button className="h-8 px-3 rounded bg-surface-container-lowest text-on-surface-variant hover:text-on-surface font-title-sm text-title-sm transition-colors shadow-xs">2</button>
<button className="h-8 px-3 rounded bg-surface-container-lowest text-on-surface-variant hover:text-on-surface font-title-sm text-title-sm transition-colors shadow-xs">3</button>
<button className="h-8 px-space-sm rounded bg-surface-container-lowest text-on-surface-variant hover:text-on-surface font-title-sm text-title-sm transition-colors shadow-xs">
          Next
        </button>
</div>
</div>
</div>

<div className="hidden fixed inset-0 z-50 bg-primary/40 backdrop-blur-sm flex items-center justify-end" id="inspectDrawer">
<div className="w-full max-w-xl h-full bg-surface-container-lowest shadow-2xl p-space-lg flex flex-col justify-between overflow-y-auto animate-in slide-in-from-right duration-200">
<div className="space-y-space-md">
<div className="flex items-center justify-between">
<div className="flex items-center gap-space-xs">
<span className="px-space-xs py-0.5 rounded-full bg-surface-container-high text-on-surface font-label-caps text-label-caps font-semibold">Under Inspection</span>
<span className="font-tabular-ledger-lg text-tabular-ledger-lg font-bold text-on-surface" id="inspectModalId">#INV-2024-098-M2</span>
</div>
<button className="w-8 h-8 rounded-full hover:bg-surface-container-low flex items-center justify-center text-outline hover:text-on-surface">
<span className="material-symbols-outlined text-[20px]">close</span>
</button>
</div>

<div className="p-space-md rounded-xl bg-surface-container-low space-y-space-sm">
<div className="flex items-center justify-between">
<span className="font-label-caps text-label-caps uppercase text-outline">Smart Escrow Vault</span>
<span className="text-tertiary-container font-label-caps text-label-caps font-semibold flex items-center gap-1">
<span className="material-symbols-outlined text-[14px]">lock</span> Locked in Soroban Testnet
            </span>
</div>
<div className="font-tabular-ledger-lg text-tabular-ledger-lg text-on-surface font-bold">₦255,000 <span className="font-normal text-on-surface-variant text-body-md">(1,847.82 XLM)</span></div>
<div className="text-body-sm text-on-surface-variant">Contract ID: <span className="font-tabular-ledger-md text-tabular-ledger-md text-on-surface">CDLZ4...X991A04</span></div>
</div>

<div className="space-y-space-xs">
<h3 className="font-title-md text-title-md text-on-surface">Milestone Deliverable Verification</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">Kenechukwu Studio uploaded 4 design artifacts for Milestone 2: Design Delivery.</p>
<div className="p-space-sm rounded-lg bg-surface-container-low/70 flex items-center justify-between mt-space-sm">
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-secondary text-[24px]">folder_zip</span>
<div className="flex flex-col">
<span className="font-title-sm text-title-sm text-on-surface">Figma_Design_System_v2.fig</span>
<span className="font-label-caps text-label-caps text-outline">48.2 MB • SHA256: 7f83...bc01</span>
</div>
</div>
<button className="h-8 px-space-sm bg-surface-container-lowest hover:bg-surface-container text-on-surface font-label-md text-label-md rounded shadow-xs">Inspect File</button>
</div>
</div>

<div className="space-y-space-sm">
<h4 className="font-title-sm text-title-sm text-on-surface">Sign-off Checklist</h4>
<div className="space-y-space-xs">
<label className="flex items-center gap-space-sm p-space-xs rounded hover:bg-surface-container-low cursor-pointer">
<input defaultChecked={true} className="w-4 h-4 rounded text-secondary focus:ring-0" type="checkbox" />
<span className="font-body-sm text-body-sm text-on-surface">Component libraries and responsive tokens validated</span>
</label>
<label className="flex items-center gap-space-sm p-space-xs rounded hover:bg-surface-container-low cursor-pointer">
<input defaultChecked={true} className="w-4 h-4 rounded text-secondary focus:ring-0" type="checkbox" />
<span className="font-body-sm text-body-sm text-on-surface">WCAG 2.1 AAA Accessibility contrast audit cleared</span>
</label>
<label className="flex items-center gap-space-sm p-space-xs rounded hover:bg-surface-container-low cursor-pointer">
<input className="w-4 h-4 rounded text-secondary focus:ring-0" id="clientApprovalCheck" type="checkbox" />
<span className="font-body-sm text-body-sm text-on-surface font-medium text-secondary">Authorize milestone completion &amp; initiate smart contract settlement</span>
</label>
</div>
</div>
</div>

<div className="pt-space-lg space-y-space-sm">
<button className="w-full h-10 bg-primary-container text-on-primary font-title-sm text-title-sm rounded-lg flex items-center justify-center gap-space-xs shadow-md hover:bg-primary transition-all" id="releaseFundsBtn">
<span className="material-symbols-outlined text-[18px]">verified</span>
<span>Approve Milestone &amp; Release ₦255,000</span>
</button>
<Link className="w-full h-9 bg-surface-container-low hover:bg-surface-container text-on-surface-variant font-title-sm text-title-sm rounded-lg transition-colors" href="/milestones">
          Hold Release / Request Revisions
        </Link>
</div>
</div>
</div>

<div className="hidden fixed inset-0 z-50 bg-primary/40 backdrop-blur-sm flex items-center justify-center p-space-md" id="hashPopup">
<div className="bg-surface-container-lowest rounded-xl max-w-lg w-full p-space-lg shadow-2xl space-y-space-md animate-in fade-in zoom-in-95 duration-150">
<div className="flex items-center justify-between">
<div className="flex items-center gap-space-xs text-on-tertiary-fixed-variant">
<span className="material-symbols-outlined text-[22px]">lock_open</span>
<span className="font-title-md text-title-md font-bold text-on-surface">Stellar Ledger Receipt</span>
</div>
<button className="w-8 h-8 rounded-full hover:bg-surface-container-low flex items-center justify-center text-outline">
<span className="material-symbols-outlined text-[20px]">close</span>
</button>
</div>
<div className="p-space-md rounded-lg bg-surface-container-low space-y-space-xs">
<span className="font-label-caps text-label-caps text-outline uppercase">Transaction Hash (Horizon Testnet)</span>
<div className="font-tabular-ledger-md text-tabular-ledger-md text-on-surface break-all font-mono font-semibold" id="fullLedgerHash">0x8f2c...</div>
</div>
<div className="grid grid-cols-2 gap-space-sm text-body-sm">
<div className="p-space-sm rounded bg-surface-container-lowest shadow-xs">
<span className="font-label-caps text-label-caps text-outline block">Consensus Status</span>
<span className="text-secondary font-semibold">Confirmed (1.2s finality)</span>
</div>
<div className="p-space-sm rounded bg-surface-container-lowest shadow-xs">
<span className="font-label-caps text-label-caps text-outline block">Escrow Contract Type</span>
<span className="text-on-surface font-semibold">Soroban Multi-Sig v2</span>
</div>
</div>
<div className="flex justify-end gap-space-xs pt-space-xs">
<button className="px-space-md h-9 bg-primary-container text-on-primary rounded-lg font-title-sm text-title-sm">
          Done
        </button>
</div>
</div>
</div>
</div>
</div></main></div>
    </>
  );
}
