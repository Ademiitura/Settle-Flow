import Link from "next/link";

export default function Page() {
  return (
    <>
      <aside className="fixed left-0 top-0 h-full w-64 bg-surface-container-lowest z-50 flex flex-col justify-between shadow-[0_1px_8px_rgba(0,0,0,0.04)]"><div className="flex flex-col"><div className="h-16 px-gutter flex items-center gap-space-sm bg-surface-container-lowest"><img alt="SettleFlow Brand Logo" className="h-8 w-auto object-contain" src="https://lh3.googleusercontent.com/aida/ALJJyrCqwws_8Dp9w_8_QMuvydU-bMg7z9elglcBYWHUHG_Qr5M7S57FhNw3mAZoie0xz_FIhCo06BeS__VpDOyZoH6c6MErAOV-aKwzEYo1dPIar7m8mSOzjkkV5MzPfRMr8hjSGTrTkOjElwu9kv4_lebKdCM5nTSbUKmZV8j-l-81iV7qs_BSBwz3dfEKY_VX7MSxqIX8ECcWe6GQLexNBgoB3ehaOsR4u1L6oSbAVFH4" /><div className="flex flex-col"><span className="font-title-sm text-title-sm text-on-surface tracking-tight leading-none">SettleFlow</span><span className="font-label-caps text-label-caps text-on-surface-variant font-medium mt-1">v2.4 Testnet</span></div></div><div className="px-space-md py-space-sm"><p className="font-label-caps text-label-caps uppercase tracking-wider text-outline px-space-sm mb-space-xs">Operations</p><nav className="space-y-space-xs flex flex-col" data-active-classes="bg-surface-container text-on-surface font-semibold"><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="overview" href="/client-dashboard"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">grid_view</span><span>Overview</span></div></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="contracts" href="/contract-details"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">description</span><span>Contracts</span></div></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="invoices" href="/invoices"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">receipt_long</span><span>Invoices</span></div></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="milestones" href="/milestones"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">flag</span><span>Milestones</span></div></Link><Link aria-current="page" className="flex items-center justify-between px-space-md py-space-sm rounded-lg transition-colors bg-surface-container text-on-surface font-semibold" data-path="payments" href="/payments"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">account_balance_wallet</span><span>Payments</span></div></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="notifications" href="/notifications"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">notifications</span><span>Notifications</span></div><span className="px-space-xs py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-caps text-label-caps">3</span></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="settings" href="/settings"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">settings</span><span>Settings</span></div></Link></nav></div></div><div className="p-space-md space-y-space-sm bg-surface-container-lowest"><div className="p-space-sm rounded-lg bg-surface-container-low flex flex-col gap-space-xs"><div className="flex items-center justify-between"><span className="font-label-caps text-label-caps uppercase text-outline tracking-wider">Stellar Escrow</span><span className="flex h-2 w-2 relative"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span></span></div><div className="flex items-center justify-between font-tabular-ledger-md text-tabular-ledger-md text-on-surface"><span className="truncate font-body-sm text-body-sm text-on-surface-variant">GDK3...4B82</span><span className="font-bold">1,420.50 XLM</span></div></div><div className="grid grid-cols-2 p-1 bg-surface-container-low rounded-lg"><Link className="py-1 text-center font-label-md text-label-md rounded bg-surface-container-lowest text-on-surface shadow-[0_1px_4px_rgba(0,0,0,0.04)] font-medium" href="/client-dashboard">Client View</Link><Link className="py-1 text-center font-label-md text-label-md rounded text-on-surface-variant hover:text-on-surface font-medium transition-colors" href="/provider-dashboard">Provider</Link></div></div></aside><div className="pl-64"><header className="fixed top-0 left-64 right-0 h-16 bg-surface/80 backdrop-blur-xl z-40 flex items-center justify-between px-gutter shadow-[0_1px_8px_rgba(0,0,0,0.04)]"><div className="flex items-center gap-space-md flex-1 max-w-lg"><div className="relative w-full"><span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[18px]">search</span><input className="w-full pl-9 pr-14 py-space-xs h-9 bg-surface-container-low rounded-lg font-body-sm text-body-sm text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest" placeholder="Search contracts, invoices, milestones..." type="text" /><kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 font-label-caps text-label-caps text-outline bg-surface-container-highest px-1.5 py-0.5 rounded">⌘K</kbd></div><div className="hidden xl:flex items-center gap-space-xs px-space-sm py-1 bg-tertiary-fixed text-on-tertiary-fixed rounded-full shrink-0"><span className="material-symbols-outlined text-[14px]">lock</span><span className="font-label-caps text-label-caps font-semibold">Soroban Testnet</span></div></div><div className="flex items-center gap-space-md"><Link className="h-9 px-space-md bg-primary-container text-on-primary font-title-sm text-title-sm rounded-lg flex items-center gap-space-xs shadow-[0_1px_4px_rgba(20,36,58,0.1)] hover:bg-primary transition-colors" href="/create-contract"><span className="material-symbols-outlined text-[18px]">add</span><span>New Contract</span></Link><button className="relative p-space-xs text-on-surface-variant hover:text-on-surface transition-colors rounded-lg hover:bg-surface-container-low"><span className="material-symbols-outlined text-[20px]">notifications</span><span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-error"></span></button><div className="h-6 w-px bg-surface-container-highest"></div><div className="flex items-center gap-space-sm cursor-pointer py-1 px-space-xs rounded-lg hover:bg-surface-container-low transition-colors"><img alt="Profile" className="w-8 h-8 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjPIGOGzGM1efTLRV6d-jxDaJRve0CX68Ive1W3pr-57fvtmz1vG59eik3Ivotd59VqO827wl-_DANhpuvzQOCe4DX_mzWk5DnQpHlQx3j46AXp0D8OBDBUB4dYQaRnkVjZrfGs944UkUeTsyAgcdUDfhUXACcz9Qfu3k4yg4ww5Ni9SG_1EAtfDtD9dahOgvi9ma54bEx9I8ziIrf8Ld5BzjnXiiR3td3FUF8p_c" /><div className="hidden md:flex flex-col text-left"><span className="font-title-sm text-title-sm text-on-surface leading-tight">Amara Okafor</span><span className="font-label-caps text-label-caps text-outline leading-tight">Enterprise Client</span></div><span className="material-symbols-outlined text-outline text-[16px]">expand_more</span></div></div></header><main className="w-full pt-16 bg-surface min-h-screen"><div className="w-full px-gutter py-space-lg max-w-[1440px] mx-auto"><div className="flex flex-col w-full space-y-space-lg">

<div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
<div className="space-y-space-xs">
<div className="flex items-center gap-space-sm">
<span className="font-label-caps text-label-caps uppercase tracking-wider text-secondary font-semibold bg-secondary-fixed/50 px-2 py-0.5 rounded-full">Protocol Audit Ledger</span>
<span className="font-body-sm text-body-sm text-outline">/</span>
<span className="font-body-sm text-body-sm text-outline">Settlement Sequence 2024-Q3</span>
</div>
<h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">Payment History &amp; Stellar Consensus Ledger</h1>
<p className="font-body-md text-body-md text-on-surface-variant max-w-3xl">Cryptographically verifiable audit log of all deposits, milestone releases, and withdrawals on the Stellar Soroban network.</p>
</div>

<div className="flex items-center gap-space-sm shrink-0">
<button className="h-9 px-space-md bg-surface-container-low text-on-surface font-title-sm text-title-sm rounded-lg flex items-center gap-space-xs hover:bg-surface-container shadow-sm transition-colors" id="exportBtn">
<span className="material-symbols-outlined text-[18px]">download</span>
<span>Export CSV &amp; Proofs</span>
</button>
<Link className="h-9 px-space-md bg-primary-container text-on-primary font-title-sm text-title-sm rounded-lg flex items-center gap-space-xs shadow-sm hover:bg-primary transition-colors" href="/payments">
<span className="material-symbols-outlined text-[18px]">account_balance_wallet</span>
<span>Reconcile Vault</span>
</Link>
</div>
</div>

<div className="relative overflow-hidden rounded-xl bg-surface-container-lowest p-space-md shadow-sm">
<div className="absolute -right-16 -top-16 w-56 h-56 rounded-full bg-secondary-fixed/40 blur-3xl pointer-events-none"></div>
<div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md relative z-10">
<div className="flex items-center gap-space-md">
<div className="w-10 h-10 rounded-lg bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed shadow-sm">
<span className="material-symbols-outlined text-[22px]">hub</span>
</div>
<div>
<div className="flex items-center gap-space-sm">
<span className="font-title-sm text-title-sm text-on-surface">Connected to Stellar Testnet Core v20.2</span>
<span className="inline-flex items-center px-2 py-0.5 rounded-full text-label-caps font-label-caps bg-secondary/10 text-secondary font-semibold">
<span className="w-1.5 h-1.5 rounded-full bg-secondary mr-1 animate-pulse"></span>
              LIVE SCP SYNC
            </span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant font-tabular-ledger-md">
            Consensus Protocol SCP Synchronized · Block Height #<span className="text-on-surface font-semibold">49,281,410</span> · Finality Latency: <span className="text-on-surface font-semibold">3.8s</span>
</p>
</div>
</div>
<div className="flex items-center gap-space-md bg-surface-container-low px-space-md py-space-xs rounded-lg font-tabular-ledger-md text-body-sm">
<div className="flex flex-col text-right">
<span className="font-label-caps text-label-caps text-outline uppercase">Active Escrow Contract</span>
<span className="text-on-surface font-mono text-[13px]">CC2L...V79Z (Soroban Wasm)</span>
</div>
<a className="p-1 rounded text-secondary hover:bg-surface-container-highest transition-colors" href="https://stellar.expert" rel="noopener noreferrer" target="_blank" title="Inspect Contract in StellarExpert">
<span className="material-symbols-outlined text-[18px]">open_in_new</span>
</a>
</div>
</div>
</div>

<div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">

<div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col justify-between relative overflow-hidden">
<div className="flex items-center justify-between mb-space-sm">
<span className="font-label-caps text-label-caps uppercase text-outline tracking-wider">Total Disbursed Volume</span>
<span className="p-1.5 rounded-md bg-surface-container-low text-secondary">
<span className="material-symbols-outlined text-[18px]">payments</span>
</span>
</div>
<div className="space-y-space-xs">
<div className="font-display-hero text-display-hero text-on-surface font-bold tracking-tight">₦3,420,000</div>
<div className="flex items-center justify-between">
<span className="font-tabular-ledger-md text-body-sm text-on-surface-variant">≈ 12,840.24 XLM Locked / Settled</span>
<span className="inline-flex items-center font-label-caps text-label-caps text-secondary font-semibold bg-secondary-fixed/40 px-1.5 py-0.5 rounded">
            +18.4% MoM
          </span>
</div>
</div>
<div className="w-full pt-space-md">

<svg className="w-full h-8 text-secondary overflow-visible" fill="none" preserveAspectRatio="none" viewBox="0 0 240 32">
<path d="M0,28 L35,26 L70,22 L105,24 L140,16 L175,14 L210,6 L240,2" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
<path d="M0,28 L35,26 L70,22 L105,24 L140,16 L175,14 L210,6 L240,2 L240,32 L0,32 Z" fill="currentColor" fillOpacity="0.08"></path>
</svg>
</div>
</div>

<div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col justify-between">
<div className="flex items-center justify-between mb-space-sm">
<span className="font-label-caps text-label-caps uppercase text-outline tracking-wider">Stellar Consensus Fees</span>
<span className="p-1.5 rounded-md bg-tertiary-fixed text-on-tertiary-fixed">
<span className="material-symbols-outlined text-[18px]">electric_bolt</span>
</span>
</div>
<div className="space-y-space-xs">
<div className="font-display-hero text-display-hero text-on-surface font-bold tracking-tight flex items-baseline gap-1">
<span>0.00042</span>
<span className="font-title-md text-title-md text-outline font-normal">XLM</span>
</div>
<div className="flex items-center justify-between">
<span className="font-tabular-ledger-md text-body-sm text-on-surface-variant">&lt; ₦0.11 Total Base Gas Fees</span>
<span className="font-label-caps text-label-caps px-2 py-0.5 rounded bg-surface-container-low text-on-surface-variant">
            42 ops · Testnet
          </span>
</div>
</div>

<div className="pt-space-md space-y-1">
<div className="flex justify-between font-label-caps text-label-caps text-outline">
<span>Gas Efficiency</span>
<span className="text-on-surface font-semibold">99.98% under quota</span>
</div>
<div className="w-full bg-surface-container-highest h-1.5 rounded-full overflow-hidden">
<div className="bg-secondary h-full rounded-full" style={{"width": "14%"}}></div>
</div>
</div>
</div>

<div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col justify-between">
<div className="flex items-center justify-between mb-space-sm">
<span className="font-label-caps text-label-caps uppercase text-outline tracking-wider">Escrow Settlement Health</span>
<span className="p-1.5 rounded-md bg-surface-container-low text-secondary">
<span className="material-symbols-outlined text-[18px]">verified_user</span>
</span>
</div>
<div className="space-y-space-xs">
<div className="font-display-hero text-display-hero text-on-surface font-bold tracking-tight">100%</div>
<div className="flex items-center justify-between">
<span className="font-tabular-ledger-md text-body-sm text-on-surface-variant">Zero-Dispute Escrow Fulfillment</span>
<span className="inline-flex items-center font-label-caps text-label-caps text-on-secondary bg-secondary px-2 py-0.5 rounded-full font-semibold">
            Institutional
          </span>
</div>
</div>

<div className="pt-space-md flex items-center justify-between gap-1">
<div className="h-2 flex-1 rounded bg-secondary"></div>
<div className="h-2 flex-1 rounded bg-secondary"></div>
<div className="h-2 flex-1 rounded bg-secondary"></div>
<div className="h-2 flex-1 rounded bg-secondary"></div>
<div className="h-2 flex-1 rounded bg-secondary"></div>
<div className="h-2 flex-1 rounded bg-secondary"></div>
<div className="h-2 flex-1 rounded bg-secondary"></div>
<div className="h-2 flex-1 rounded bg-secondary"></div>
</div>
</div>
</div>

<div className="flex flex-col md:flex-row md:items-center justify-between gap-space-md pt-space-xs">

<div className="inline-flex p-1 bg-surface-container-low rounded-xl self-start md:self-auto shadow-sm">
<button className="px-space-md py-1.5 text-center font-title-sm text-title-sm rounded-lg bg-surface-container-lowest text-on-surface shadow-sm font-semibold flex items-center gap-space-xs transition-all" id="viewFiatBtn">
<span className="material-symbols-outlined text-[18px] text-secondary">account_balance</span>
<span>Fiat Valuation View (NGN ₦)</span>
</button>
<button className="px-space-md py-1.5 text-center font-title-sm text-title-sm rounded-lg text-on-surface-variant hover:text-on-surface font-medium flex items-center gap-space-xs transition-all" id="viewCryptoBtn">
<span className="material-symbols-outlined text-[18px]">currency_exchange</span>
<span>Blockchain Ledger View (Stellar XLM)</span>
</button>
</div>

<div className="flex flex-wrap items-center gap-space-xs">
<div className="relative">
<span className="material-symbols-outlined absolute left-2.5 top-1/2 -translate-y-1/2 text-outline text-[16px]">filter_list</span>
<select className="pl-8 pr-8 py-1.5 h-9 bg-surface-container-lowest text-on-surface font-body-sm text-body-sm rounded-lg shadow-sm focus:outline-none focus:bg-surface-container-low appearance-none cursor-pointer" id="typeFilter">
<option value="all">All Operations</option>
<option value="deposit">Escrow Deposit</option>
<option value="payout">Milestone Payout</option>
<option value="staking">Contract Staking</option>
<option value="buffer">Arbitration Hold</option>
</select>
<span className="material-symbols-outlined absolute right-2 top-1/2 -translate-y-1/2 text-outline text-[16px] pointer-events-none">expand_more</span>
</div>
<div className="relative">
<span className="material-symbols-outlined absolute left-2.5 top-1/2 -translate-y-1/2 text-outline text-[16px]">calendar_month</span>
<select className="pl-8 pr-8 py-1.5 h-9 bg-surface-container-lowest text-on-surface font-body-sm text-body-sm rounded-lg shadow-sm focus:outline-none focus:bg-surface-container-low appearance-none cursor-pointer">
<option>Past 30 Days</option>
<option>Q3 2024</option>
<option>Q2 2024</option>
<option>All Historical</option>
</select>
<span className="material-symbols-outlined absolute right-2 top-1/2 -translate-y-1/2 text-outline text-[16px] pointer-events-none">expand_more</span>
</div>
<button className="h-9 px-space-sm bg-surface-container-lowest text-on-surface-variant hover:text-on-surface font-title-sm text-title-sm rounded-lg shadow-sm flex items-center justify-center hover:bg-surface-container-low transition-colors" title="Refresh Consensus Ledger">
<span className="material-symbols-outlined text-[18px]">sync</span>
</button>
</div>
</div>

<div className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden">
<div className="overflow-x-auto">
<table className="w-full text-left border-collapse" id="ledgerTable">
<thead>
<tr className="bg-surface-container-low/70 h-10 text-on-surface-variant font-label-caps text-label-caps tracking-wider uppercase">
<th className="py-2 px-space-md w-8"></th>
<th className="py-2 px-space-md">Timestamp</th>
<th className="py-2 px-space-md">Transaction Type</th>
<th className="py-2 px-space-md">Contract Reference</th>
<th className="py-2 px-space-md">Counterparty</th>
<th className="py-2 px-space-md text-right">Settled Value</th>
<th className="py-2 px-space-md font-mono">Ledger Seq</th>
<th className="py-2 px-space-md">Consensus Hash</th>
<th className="py-2 px-space-md text-center">Receipt</th>
</tr>
</thead>
<tbody className="divide-y-0 text-on-surface font-body-sm text-body-sm">

<tr className="ledger-row hover:bg-surface-container-low/40 transition-colors cursor-pointer group">
<td className="py-3.5 px-space-md text-center text-outline">
<span className="material-symbols-outlined text-[18px] transition-transform duration-200 group-hover:text-on-surface" id="icon-row-1">chevron_right</span>
</td>
<td className="py-3.5 px-space-md whitespace-nowrap font-tabular-ledger-md">
<div className="font-medium text-on-surface">Sep 28, 2024</div>
<div className="text-[11px] text-outline font-mono">14:32:08 UTC</div>
</td>
<td className="py-3.5 px-space-md whitespace-nowrap">
<div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-label-caps text-label-caps bg-secondary-fixed/50 text-on-secondary-fixed font-semibold">
<span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                Escrow Deposit
              </div>
</td>
<td className="py-3.5 px-space-md whitespace-nowrap">
<div className="font-title-sm text-title-sm text-on-surface">Website Development</div>
<div className="text-[11px] text-outline font-mono">#SF-098 · Milestone Escrow</div>
</td>
<td className="py-3.5 px-space-md whitespace-nowrap">
<div className="flex items-center gap-2">
<div className="w-6 h-6 rounded-full bg-surface-container flex items-center justify-center text-on-surface text-[11px] font-semibold">
                  AO
                </div>
<div>
<div className="font-medium">Amara Okafor</div>
<div className="text-[10px] text-outline font-mono truncate max-w-[120px]">GDK3...4B82</div>
</div>
</div>
</td>
<td className="py-3.5 px-space-md whitespace-nowrap text-right font-tabular-ledger-md font-semibold">
<div className="val-fiat text-on-surface">₦1,500,000</div>
<div className="val-crypto text-secondary hidden">5,639.10 XLM</div>
<div className="text-[10px] text-outline font-mono">Gas: 0.00010 XLM</div>
</td>
<td className="py-3.5 px-space-md whitespace-nowrap font-mono text-[12px] text-on-surface-variant">
              #49,281,390
            </td>
<td className="py-3.5 px-space-md whitespace-nowrap">
<a className="inline-flex items-center gap-1 font-mono text-[12px] text-secondary hover:underline bg-surface-container-low px-2 py-0.5 rounded" href="https://stellar.expert" rel="noopener noreferrer" target="_blank">
<span>9f1a...48b3</span>
<span className="material-symbols-outlined text-[13px]">north_east</span>
</a>
</td>
<td className="py-3.5 px-space-md whitespace-nowrap text-center">
<button className="p-1 rounded text-outline hover:text-on-surface hover:bg-surface-container-low transition-colors" title="Download Cryptographic Certificate">
<span className="material-symbols-outlined text-[18px]">receipt_long</span>
</button>
</td>
</tr>

<tr className="hidden bg-surface-container-low/30" id="details-row-1">
<td className="p-space-md" colSpan="9">
<div className="rounded-xl bg-surface-container-lowest p-space-md shadow-sm space-y-space-md ml-8 mr-4">
<div className="flex flex-col lg:flex-row lg:items-center justify-between pb-space-xs gap-space-sm">
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-secondary text-[20px]">lock_clock</span>
<span className="font-title-sm text-title-sm text-on-surface font-semibold">Soroban Threshold Consensus: 2 of 3 Multi-Signature Quorum Satisfied</span>
</div>
<span className="font-label-caps text-label-caps text-outline font-mono">Contract: CC2L...V79Z</span>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">

<div className="p-space-sm rounded-lg bg-surface-container-low space-y-1">
<div className="flex items-center justify-between">
<span className="font-label-caps text-label-caps uppercase text-outline">Signer 1 · Depositor</span>
<span className="flex items-center text-secondary font-label-caps text-label-caps font-semibold gap-0.5">
<span className="material-symbols-outlined text-[14px]">check_circle</span> Approved
                      </span>
</div>
<div className="font-title-sm text-title-sm text-on-surface font-medium">Amara Okafor (Client)</div>
<div className="font-mono text-[11px] text-on-surface-variant truncate">GDK3A746...8W4B82</div>
<div className="font-mono text-[10px] text-outline">Weight: 1/1 · Ed25519 Verified</div>
</div>

<div className="p-space-sm rounded-lg bg-surface-container-low space-y-1">
<div className="flex items-center justify-between">
<span className="font-label-caps text-label-caps uppercase text-outline">Signer 2 · SettleFlow Oracle</span>
<span className="flex items-center text-secondary font-label-caps text-label-caps font-semibold gap-0.5">
<span className="material-symbols-outlined text-[14px]">check_circle</span> Automated Attestation
                      </span>
</div>
<div className="font-title-sm text-title-sm text-on-surface font-medium">SettleFlow Protocol Vault #04</div>
<div className="font-mono text-[11px] text-on-surface-variant truncate">GCK9N57...K9917L</div>
<div className="font-mono text-[10px] text-outline">Weight: 1/1 · Timelock Anchor Active</div>
</div>

<div className="p-space-sm rounded-lg bg-surface-container-low space-y-1">
<div className="flex items-center justify-between">
<span className="font-label-caps text-label-caps uppercase text-outline">Beneficiary Provider</span>
<span className="flex items-center text-on-surface-variant font-label-caps text-label-caps gap-0.5">
<span className="material-symbols-outlined text-[14px]">hourglass_empty</span> Locked
                      </span>
</div>
<div className="font-title-sm text-title-sm text-on-surface font-medium">Studio Zenith Labs</div>
<div className="font-mono text-[11px] text-on-surface-variant truncate">GB892XZ...230PQ</div>
<div className="font-mono text-[10px] text-outline">Subject to Milestone 1 Acceptance</div>
</div>
</div>
<div className="flex flex-wrap items-center justify-between pt-space-xs font-mono text-[11px] text-outline gap-space-sm">
<span>Soroban Transaction XDR: AAAAAG5Yk...3L99P002 (Size: 842 Bytes)</span>
<div className="flex gap-space-md">
<span className="hover:text-secondary cursor-pointer">Copy Raw Payload</span>
<span className="hover:text-secondary cursor-pointer">Verify Signature Tree</span>
</div>
</div>
</div>
</td>
</tr>

<tr className="ledger-row hover:bg-surface-container-low/40 transition-colors cursor-pointer group">
<td className="py-3.5 px-space-md text-center text-outline">
<span className="material-symbols-outlined text-[18px] transition-transform duration-200 group-hover:text-on-surface" id="icon-row-2">chevron_right</span>
</td>
<td className="py-3.5 px-space-md whitespace-nowrap font-tabular-ledger-md">
<div className="font-medium text-on-surface">Sep 25, 2024</div>
<div className="text-[11px] text-outline font-mono">09:14:52 UTC</div>
</td>
<td className="py-3.5 px-space-md whitespace-nowrap">
<div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-label-caps text-label-caps bg-surface-container text-on-surface font-semibold">
<span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                Milestone 1 Payout
              </div>
</td>
<td className="py-3.5 px-space-md whitespace-nowrap">
<div className="font-title-sm text-title-sm text-on-surface">Brand Architecture Engine</div>
<div className="text-[11px] text-outline font-mono">#SF-092 · Release: UI Systems</div>
</td>
<td className="py-3.5 px-space-md whitespace-nowrap">
<div className="flex items-center gap-2">
<div className="w-6 h-6 rounded-full bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed text-[11px] font-semibold">
                  SZ
                </div>
<div>
<div className="font-medium">Studio Zenith Labs</div>
<div className="text-[10px] text-outline font-mono truncate max-w-[120px]">GB89...30PQ</div>
</div>
</div>
</td>
<td className="py-3.5 px-space-md whitespace-nowrap text-right font-tabular-ledger-md font-semibold">
<div className="val-fiat text-on-surface">₦920,000</div>
<div className="val-crypto text-secondary hidden">3,458.64 XLM</div>
<div className="text-[10px] text-outline font-mono">Gas: 0.00012 XLM</div>
</td>
<td className="py-3.5 px-space-md whitespace-nowrap font-mono text-[12px] text-on-surface-variant">
              #49,279,812
            </td>
<td className="py-3.5 px-space-md whitespace-nowrap">
<a className="inline-flex items-center gap-1 font-mono text-[12px] text-secondary hover:underline bg-surface-container-low px-2 py-0.5 rounded" href="https://stellar.expert" rel="noopener noreferrer" target="_blank">
<span>3b88...c491</span>
<span className="material-symbols-outlined text-[13px]">north_east</span>
</a>
</td>
<td className="py-3.5 px-space-md whitespace-nowrap text-center">
<button className="p-1 rounded text-outline hover:text-on-surface hover:bg-surface-container-low transition-colors" title="Download Cryptographic Certificate">
<span className="material-symbols-outlined text-[18px]">receipt_long</span>
</button>
</td>
</tr>

<tr className="hidden bg-surface-container-low/30" id="details-row-2">
<td className="p-space-md" colSpan="9">
<div className="rounded-xl bg-surface-container-lowest p-space-md shadow-sm space-y-space-md ml-8 mr-4">
<div className="flex flex-col lg:flex-row lg:items-center justify-between pb-space-xs gap-space-sm">
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-secondary text-[20px]">verified</span>
<span className="font-title-sm text-title-sm text-on-surface font-semibold">Smart Contract Settlement Executed: 3 of 3 Multi-Sig Signatures Registered</span>
</div>
<span className="font-label-caps text-label-caps text-outline font-mono">Contract: CB88...K21X</span>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
<div className="p-space-sm rounded-lg bg-surface-container-low space-y-1">
<div className="flex items-center justify-between">
<span className="font-label-caps text-label-caps uppercase text-outline">Client Approval</span>
<span className="flex items-center text-secondary font-label-caps text-label-caps font-semibold gap-0.5">
<span className="material-symbols-outlined text-[14px]">check_circle</span> Confirmed
                      </span>
</div>
<div className="font-title-sm text-title-sm text-on-surface font-medium">Amara Okafor</div>
<div className="font-mono text-[11px] text-on-surface-variant truncate">GDK3A746...8W4B82</div>
<div className="font-mono text-[10px] text-outline">Release Milestone Authorization</div>
</div>
<div className="p-space-sm rounded-lg bg-surface-container-low space-y-1">
<div className="flex items-center justify-between">
<span className="font-label-caps text-label-caps uppercase text-outline">Provider Claim</span>
<span className="flex items-center text-secondary font-label-caps text-label-caps font-semibold gap-0.5">
<span className="material-symbols-outlined text-[14px]">check_circle</span> Disbursed
                      </span>
</div>
<div className="font-title-sm text-title-sm text-on-surface font-medium">Studio Zenith Labs</div>
<div className="font-mono text-[11px] text-on-surface-variant truncate">GB892XZ...230PQ</div>
<div className="font-mono text-[10px] text-outline">Recipient Account Credited</div>
</div>
<div className="p-space-sm rounded-lg bg-surface-container-low space-y-1">
<div className="flex items-center justify-between">
<span className="font-label-caps text-label-caps uppercase text-outline">Oracle Witness</span>
<span className="flex items-center text-secondary font-label-caps text-label-caps font-semibold gap-0.5">
<span className="material-symbols-outlined text-[14px]">check_circle</span> Consensus Verified
                      </span>
</div>
<div className="font-title-sm text-title-sm text-on-surface font-medium">SettleFlow Node Core #01</div>
<div className="font-mono text-[11px] text-on-surface-variant truncate">GA76V...982QA</div>
<div className="font-mono text-[10px] text-outline">Autonomous Release Trigger</div>
</div>
</div>
<div className="flex flex-wrap items-center justify-between pt-space-xs font-mono text-[11px] text-outline gap-space-sm">
<span>Settlement Hash: 3b88a91f5e884e...0118ac (Finalized in 3.4 seconds)</span>
<div className="flex gap-space-md">
<span className="hover:text-secondary cursor-pointer">Download Merkle Receipt</span>
<span className="hover:text-secondary cursor-pointer">View Stellar Horizon JSON</span>
</div>
</div>
</div>
</td>
</tr>

<tr className="ledger-row hover:bg-surface-container-low/40 transition-colors cursor-pointer group">
<td className="py-3.5 px-space-md text-center text-outline">
<span className="material-symbols-outlined text-[18px] transition-transform duration-200 group-hover:text-on-surface" id="icon-row-3">chevron_right</span>
</td>
<td className="py-3.5 px-space-md whitespace-nowrap font-tabular-ledger-md">
<div className="font-medium text-on-surface">Sep 20, 2024</div>
<div className="text-[11px] text-outline font-mono">18:02:11 UTC</div>
</td>
<td className="py-3.5 px-space-md whitespace-nowrap">
<div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-label-caps text-label-caps bg-tertiary-fixed text-on-tertiary-fixed font-semibold">
<span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span>
                Contract Staking
              </div>
</td>
<td className="py-3.5 px-space-md whitespace-nowrap">
<div className="font-title-sm text-title-sm text-on-surface">Security Audit Protocol</div>
<div className="text-[11px] text-outline font-mono">#SF-084 · Bond Lock</div>
</td>
<td className="py-3.5 px-space-md whitespace-nowrap">
<div className="flex items-center gap-2">
<div className="w-6 h-6 rounded-full bg-surface-container-highest flex items-center justify-center text-on-surface text-[11px] font-semibold">
                  CA
                </div>
<div>
<div className="font-medium">CipherArmor Security</div>
<div className="text-[10px] text-outline font-mono truncate max-w-[120px]">GAP4...71MK</div>
</div>
</div>
</td>
<td className="py-3.5 px-space-md whitespace-nowrap text-right font-tabular-ledger-md font-semibold">
<div className="val-fiat text-on-surface">₦600,000</div>
<div className="val-crypto text-secondary hidden">2,255.60 XLM</div>
<div className="text-[10px] text-outline font-mono">Gas: 0.00010 XLM</div>
</td>
<td className="py-3.5 px-space-md whitespace-nowrap font-mono text-[12px] text-on-surface-variant">
              #49,271,040
            </td>
<td className="py-3.5 px-space-md whitespace-nowrap">
<a className="inline-flex items-center gap-1 font-mono text-[12px] text-secondary hover:underline bg-surface-container-low px-2 py-0.5 rounded" href="https://stellar.expert" rel="noopener noreferrer" target="_blank">
<span>7c99...e280</span>
<span className="material-symbols-outlined text-[13px]">north_east</span>
</a>
</td>
<td className="py-3.5 px-space-md whitespace-nowrap text-center">
<button className="p-1 rounded text-outline hover:text-on-surface hover:bg-surface-container-low transition-colors" title="Download Cryptographic Certificate">
<span className="material-symbols-outlined text-[18px]">receipt_long</span>
</button>
</td>
</tr>

<tr className="hidden bg-surface-container-low/30" id="details-row-3">
<td className="p-space-md" colSpan="9">
<div className="rounded-xl bg-surface-container-lowest p-space-md shadow-sm space-y-space-md ml-8 mr-4">
<div className="flex flex-col lg:flex-row lg:items-center justify-between pb-space-xs gap-space-sm">
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-tertiary text-[20px]">shield</span>
<span className="font-title-sm text-title-sm text-on-surface font-semibold">Collateral Staking Reserve: Soroban Locked Smart Vault</span>
</div>
<span className="font-label-caps text-label-caps text-outline font-mono">Bond Lock Expiry: Nov 20, 2024</span>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
<div className="p-space-sm rounded-lg bg-surface-container-low space-y-1">
<div className="flex items-center justify-between">
<span className="font-label-caps text-label-caps uppercase text-outline">Staking Depositor</span>
<span className="flex items-center text-secondary font-label-caps text-label-caps font-semibold gap-0.5">
<span className="material-symbols-outlined text-[14px]">check_circle</span> Bond Locked
                      </span>
</div>
<div className="font-title-sm text-title-sm text-on-surface font-medium">CipherArmor Security</div>
<div className="font-mono text-[11px] text-on-surface-variant truncate">GAP4QY2...71MK</div>
<div className="font-mono text-[10px] text-outline">Good Faith Performance Bond</div>
</div>
<div className="p-space-sm rounded-lg bg-surface-container-low space-y-1">
<div className="flex items-center justify-between">
<span className="font-label-caps text-label-caps uppercase text-outline">Smart Escrow Vault</span>
<span className="flex items-center text-secondary font-label-caps text-label-caps font-semibold gap-0.5">
<span className="material-symbols-outlined text-[14px]">check_circle</span> Stellar Custody
                      </span>
</div>
<div className="font-title-sm text-title-sm text-on-surface font-medium">SettleFlow Protocol Vault #02</div>
<div className="font-mono text-[11px] text-on-surface-variant truncate">GCD94L1...100V</div>
<div className="font-mono text-[10px] text-outline">Cryptographic Reserve Pool</div>
</div>
<div className="p-space-sm rounded-lg bg-surface-container-low space-y-1">
<div className="flex items-center justify-between">
<span className="font-label-caps text-label-caps uppercase text-outline">Signer 3 · Client Witness</span>
<span className="flex items-center text-secondary font-label-caps text-label-caps font-semibold gap-0.5">
<span className="material-symbols-outlined text-[14px]">check_circle</span> Verified
                      </span>
</div>
<div className="font-title-sm text-title-sm text-on-surface font-medium">Amara Okafor</div>
<div className="font-mono text-[11px] text-on-surface-variant truncate">GDK3A746...8W4B82</div>
<div className="font-mono text-[10px] text-outline">Protected by SLA Timelock</div>
</div>
</div>
<div className="flex flex-wrap items-center justify-between pt-space-xs font-mono text-[11px] text-outline gap-space-sm">
<span>Ledger Sequence Anchor: #49,271,040 · Consensus Finalized</span>
<div className="flex gap-space-md">
<span className="hover:text-secondary cursor-pointer">Inspect Bond Terms</span>
<span className="hover:text-secondary cursor-pointer">Export Cryptographic Witness</span>
</div>
</div>
</div>
</td>
</tr>

<tr className="ledger-row hover:bg-surface-container-low/40 transition-colors cursor-pointer group">
<td className="py-3.5 px-space-md text-center text-outline">
<span className="material-symbols-outlined text-[18px] transition-transform duration-200 group-hover:text-on-surface" id="icon-row-4">chevron_right</span>
</td>
<td className="py-3.5 px-space-md whitespace-nowrap font-tabular-ledger-md">
<div className="font-medium text-on-surface">Sep 15, 2024</div>
<div className="text-[11px] text-outline font-mono">11:45:00 UTC</div>
</td>
<td className="py-3.5 px-space-md whitespace-nowrap">
<div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-label-caps text-label-caps bg-surface-container-highest text-on-surface-variant font-semibold">
<span className="w-1.5 h-1.5 rounded-full bg-outline"></span>
                Arbitration Buffer Hold
              </div>
</td>
<td className="py-3.5 px-space-md whitespace-nowrap">
<div className="font-title-sm text-title-sm text-on-surface">Cloud Migration Infra</div>
<div className="text-[11px] text-outline font-mono">#SF-076 · Contingency Liquidity</div>
</td>
<td className="py-3.5 px-space-md whitespace-nowrap">
<div className="flex items-center gap-2">
<div className="w-6 h-6 rounded-full bg-surface-container flex items-center justify-center text-on-surface text-[11px] font-semibold">
                  NT
                </div>
<div>
<div className="font-medium">Nexus Tech Africa</div>
<div className="text-[10px] text-outline font-mono truncate max-w-[120px]">GBC2...919K</div>
</div>
</div>
</td>
<td className="py-3.5 px-space-md whitespace-nowrap text-right font-tabular-ledger-md font-semibold">
<div className="val-fiat text-on-surface">₦400,000</div>
<div className="val-crypto text-secondary hidden">1,503.73 XLM</div>
<div className="text-[10px] text-outline font-mono">Gas: 0.00010 XLM</div>
</td>
<td className="py-3.5 px-space-md whitespace-nowrap font-mono text-[12px] text-on-surface-variant">
              #49,264,198
            </td>
<td className="py-3.5 px-space-md whitespace-nowrap">
<a className="inline-flex items-center gap-1 font-mono text-[12px] text-secondary hover:underline bg-surface-container-low px-2 py-0.5 rounded" href="https://stellar.expert" rel="noopener noreferrer" target="_blank">
<span>1a44...8df0</span>
<span className="material-symbols-outlined text-[13px]">north_east</span>
</a>
</td>
<td className="py-3.5 px-space-md whitespace-nowrap text-center">
<button className="p-1 rounded text-outline hover:text-on-surface hover:bg-surface-container-low transition-colors" title="Download Cryptographic Certificate">
<span className="material-symbols-outlined text-[18px]">receipt_long</span>
</button>
</td>
</tr>

<tr className="hidden bg-surface-container-low/30" id="details-row-4">
<td className="p-space-md" colSpan="9">
<div className="rounded-xl bg-surface-container-lowest p-space-md shadow-sm space-y-space-md ml-8 mr-4">
<div className="flex flex-col lg:flex-row lg:items-center justify-between pb-space-xs gap-space-sm">
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-outline text-[20px]">account_tree</span>
<span className="font-title-sm text-title-sm text-on-surface font-semibold">Arbitration Contingency Reserve: Multi-Sig Quorum Active</span>
</div>
<span className="font-label-caps text-label-caps text-outline font-mono">Escrow Vault: CC09...LL23</span>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
<div className="p-space-sm rounded-lg bg-surface-container-low space-y-1">
<div className="flex items-center justify-between">
<span className="font-label-caps text-label-caps uppercase text-outline">Signer 1 · Client</span>
<span className="flex items-center text-secondary font-label-caps text-label-caps font-semibold gap-0.5">
<span className="material-symbols-outlined text-[14px]">check_circle</span> Approved
                      </span>
</div>
<div className="font-title-sm text-title-sm text-on-surface font-medium">Amara Okafor</div>
<div className="font-mono text-[11px] text-on-surface-variant truncate">GDK3A746...8W4B82</div>
<div className="font-mono text-[10px] text-outline">Buffer Deposit Verified</div>
</div>
<div className="p-space-sm rounded-lg bg-surface-container-low space-y-1">
<div className="flex items-center justify-between">
<span className="font-label-caps text-label-caps uppercase text-outline">Signer 2 · Contractor</span>
<span className="flex items-center text-secondary font-label-caps text-label-caps font-semibold gap-0.5">
<span className="material-symbols-outlined text-[14px]">check_circle</span> Acknowledged
                      </span>
</div>
<div className="font-title-sm text-title-sm text-on-surface font-medium">Nexus Tech Africa</div>
<div className="font-mono text-[11px] text-on-surface-variant truncate">GBC2V09...919K</div>
<div className="font-mono text-[10px] text-outline">Delivery Timeline Accepted</div>
</div>
<div className="p-space-sm rounded-lg bg-surface-container-low space-y-1">
<div className="flex items-center justify-between">
<span className="font-label-caps text-label-caps uppercase text-outline">SettleFlow Protocol Escrow</span>
<span className="flex items-center text-secondary font-label-caps text-label-caps font-semibold gap-0.5">
<span className="material-symbols-outlined text-[14px]">verified</span> Active Hold
                      </span>
</div>
<div className="font-title-sm text-title-sm text-on-surface font-medium">Stellar Soroban Arbitrator</div>
<div className="font-mono text-[11px] text-on-surface-variant truncate">GDS789...441P</div>
<div className="font-mono text-[10px] text-outline">Automatic Reversion on Oct 15</div>
</div>
</div>
<div className="flex flex-wrap items-center justify-between pt-space-xs font-mono text-[11px] text-outline gap-space-sm">
<span>Ledger Hash: 1a44e99f...8df0 (Stellar Consensus Protocol Verified)</span>
<div className="flex gap-space-md">
<span className="hover:text-secondary cursor-pointer">View On-chain Buffer Contract</span>
<span className="hover:text-secondary cursor-pointer">Audit Timeline Log</span>
</div>
</div>
</div>
</td>
</tr>
</tbody>
</table>
</div>

<div className="flex flex-col sm:flex-row items-center justify-between px-space-md py-space-sm bg-surface-container-low/50 font-body-sm text-body-sm text-on-surface-variant">
<div className="flex items-center gap-space-xs">
<span className="font-tabular-ledger-md">Showing <span className="font-semibold text-on-surface">4</span> of <span className="font-semibold text-on-surface">42</span> finalized cryptographic operations</span>
</div>
<div className="flex items-center gap-space-xs mt-2 sm:mt-0">
<button className="h-8 px-space-sm bg-surface-container-lowest rounded text-outline hover:text-on-surface disabled:opacity-40 transition-colors" disabled={true}>
<span className="material-symbols-outlined text-[16px]">chevron_left</span>
</button>
<span className="px-2 py-0.5 bg-surface-container-lowest font-tabular-ledger-md text-[13px] rounded text-on-surface font-semibold shadow-sm">1</span>
<span className="px-2 py-0.5 text-outline font-tabular-ledger-md text-[13px] hover:text-on-surface cursor-pointer">2</span>
<span className="px-2 py-0.5 text-outline font-tabular-ledger-md text-[13px] hover:text-on-surface cursor-pointer">3</span>
<button className="h-8 px-space-sm bg-surface-container-lowest rounded text-on-surface hover:bg-surface-container transition-colors shadow-sm">
<span className="material-symbols-outlined text-[16px]">chevron_right</span>
</button>
</div>
</div>
</div>

<div className="rounded-xl bg-surface-container-lowest p-space-md shadow-sm flex flex-col md:flex-row items-center justify-between gap-space-md">
<div className="flex items-center gap-space-md">
<div className="w-10 h-10 rounded-full bg-secondary-fixed/50 flex items-center justify-center text-secondary shrink-0">
<span className="material-symbols-outlined text-[20px]">security</span>
</div>
<div className="space-y-0.5">
<div className="font-title-sm text-title-sm text-on-surface">Institutional Ledger Audit Guarantee</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">
          Every entry is anchored into Stellar Testnet ledger slots. Historical state proofs can be independently confirmed using any standard Stellar Horizon RPC endpoint.
        </p>
</div>
</div>
<div className="flex items-center gap-space-sm shrink-0">
<a className="h-9 px-space-md bg-surface-container-low text-on-surface font-title-sm text-title-sm rounded-lg flex items-center gap-space-xs hover:bg-surface-container transition-colors" href="https://developers.stellar.org/docs" rel="noopener noreferrer" target="_blank">
<span className="material-symbols-outlined text-[16px]">terminal</span>
<span>Developer API</span>
</a>
<button className="h-9 px-space-md bg-surface-container-low text-on-surface font-title-sm text-title-sm rounded-lg flex items-center gap-space-xs hover:bg-surface-container transition-colors">
<span className="material-symbols-outlined text-[16px]">content_copy</span>
<span>Copy Horizon RPC</span>
</button>
</div>
</div>
</div>

</div></main></div>
    </>
  );
}
