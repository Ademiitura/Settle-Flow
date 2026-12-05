"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Page() {
  const [dismissed, setDismissed] = useState([]);
  const [notificationId, setNotificationId] = useState(null);

  useEffect(() => {
    let active = true;
    fetch("/api/notifications")
      .then((response) => {
        if (!response.ok) throw new Error("Unable to load notifications.");
        return response.json();
      })
      .then((notifications) => {
        if (!active || !Array.isArray(notifications)) return;
        const demoNotification = notifications.find(
          (item) => item.category === "action" && item.title?.includes("Milestone 2 Deliverables"),
        );
        if (demoNotification) setNotificationId(demoNotification.id);
      })
      .catch(() => {});
    return () => { active = false; };
  }, []);

  async function dismissNotification(id) {
    setDismissed((items) => [...items, id]);
    await fetch("/api/notifications", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, read: true }),
    }).catch(() => {});
  }

  return (
    <>
      <aside className="fixed left-0 top-9 h-[calc(100vh-36px)] w-64 bg-surface-container-lowest z-50 flex flex-col justify-between shadow-[0_1px_8px_rgba(0,0,0,0.04)]"><div className="flex flex-col"><div className="h-16 px-gutter flex items-center gap-space-sm bg-surface-container-lowest"><img alt="SettleFlow Brand Logo" className="h-8 w-auto object-contain" src="/settleflow-logo.svg" /><div className="flex flex-col"><span className="font-title-sm text-title-sm text-on-surface tracking-tight leading-none">SettleFlow</span><span className="font-label-caps text-label-caps text-on-surface-variant font-medium mt-1">v2.4 Testnet</span></div></div><div className="px-space-md py-space-sm"><p className="font-label-caps text-label-caps uppercase tracking-wider text-outline px-space-sm mb-space-xs">Operations</p><nav className="space-y-space-xs flex flex-col" data-active-classes="bg-surface-container text-on-surface font-semibold"><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="overview" href="/client-dashboard"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">grid_view</span><span>Overview</span></div></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="contracts" href="/contract-details"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">description</span><span>Contracts</span></div></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="invoices" href="/invoices"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">receipt_long</span><span>Invoices</span></div></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="milestones" href="/milestones"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">flag</span><span>Milestones</span></div></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="payments" href="/payments"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">account_balance_wallet</span><span>Payments</span></div></Link><Link aria-current="page" className="flex items-center justify-between px-space-md py-space-sm rounded-lg transition-colors bg-surface-container text-on-surface font-semibold" data-path="notifications" href="/notifications"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">notifications</span><span>Notifications</span></div><span className="px-space-xs py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-caps text-label-caps">3</span></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="settings" href="/settings"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">settings</span><span>Settings</span></div></Link></nav></div></div><div className="p-space-md space-y-space-sm bg-surface-container-lowest"><div className="p-space-sm rounded-lg bg-surface-container-low flex flex-col gap-space-xs"><div className="flex items-center justify-between"><span className="font-label-caps text-label-caps uppercase text-outline tracking-wider">Stellar Escrow</span><span className="flex h-2 w-2 relative"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span></span></div><div className="flex items-center justify-between font-tabular-ledger-md text-tabular-ledger-md text-on-surface"><span className="truncate font-body-sm text-body-sm text-on-surface-variant">GDK3...4B82</span><span className="font-bold">1,420.50 XLM</span></div></div><div className="grid grid-cols-2 p-1 bg-surface-container-low rounded-lg"><Link className="py-1 text-center font-label-md text-label-md rounded bg-surface-container-lowest text-on-surface shadow-[0_1px_4px_rgba(0,0,0,0.04)] font-medium" href="/client-dashboard">Client View</Link><Link className="py-1 text-center font-label-md text-label-md rounded text-on-surface-variant hover:text-on-surface font-medium transition-colors" href="/provider-dashboard">Provider</Link></div></div></aside><div className="pl-64"><header className="fixed top-9 left-64 right-0 h-16 bg-surface/80 backdrop-blur-xl z-40 flex items-center justify-between px-gutter shadow-[0_1px_8px_rgba(0,0,0,0.04)]"><div className="flex items-center gap-space-md flex-1 max-w-lg"><div className="relative w-full"><span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[18px]">search</span><input className="w-full pl-9 pr-14 py-space-xs h-9 bg-surface-container-low rounded-lg font-body-sm text-body-sm text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest" placeholder="Search contracts, invoices, milestones..." type="text" /><kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 font-label-caps text-label-caps text-outline bg-surface-container-highest px-1.5 py-0.5 rounded">⌘K</kbd></div><div className="hidden xl:flex items-center gap-space-xs px-space-sm py-1 bg-tertiary-fixed text-on-tertiary-fixed rounded-full shrink-0"><span className="material-symbols-outlined text-[14px]">lock</span><span className="font-label-caps text-label-caps font-semibold">Soroban Testnet</span></div></div><div className="flex items-center gap-space-md"><Link className="h-9 px-space-md bg-primary-container text-on-primary font-title-sm text-title-sm rounded-lg flex items-center gap-space-xs shadow-[0_1px_4px_rgba(20,36,58,0.1)] hover:bg-primary transition-colors" href="/create-contract"><span className="material-symbols-outlined text-[18px]">add</span><span>New Contract</span></Link><button className="relative p-space-xs text-on-surface-variant hover:text-on-surface transition-colors rounded-lg hover:bg-surface-container-low"><span className="material-symbols-outlined text-[20px]">notifications</span><span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-error"></span></button><div className="h-6 w-px bg-surface-container-highest"></div><div className="flex items-center gap-space-sm cursor-pointer py-1 px-space-xs rounded-lg hover:bg-surface-container-low transition-colors"><img alt="Profile" className="w-8 h-8 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjPIGOGzGM1efTLRV6d-jxDaJRve0CX68Ive1W3pr-57fvtmz1vG59eik3Ivotd59VqO827wl-_DANhpuvzQOCe4DX_mzWk5DnQpHlQx3j46AXp0D8OBDBUB4dYQaRnkVjZrfGs944UkUeTsyAgcdUDfhUXACcz9Qfu3k4yg4ww5Ni9SG_1EAtfDtD9dahOgvi9ma54bEx9I8ziIrf8Ld5BzjnXiiR3td3FUF8p_c" /><div className="hidden md:flex flex-col text-left"><span className="font-title-sm text-title-sm text-on-surface leading-tight">Amara Okafor</span><span className="font-label-caps text-label-caps text-outline leading-tight">Enterprise Client</span></div><span className="material-symbols-outlined text-outline text-[16px]">expand_more</span></div></div></header><main className="w-full pt-16 bg-surface min-h-screen"><div className="w-full px-gutter py-space-lg max-w-[1440px] mx-auto"><div className="flex flex-col w-full">
<div className="flex flex-col gap-space-lg">

<div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md">
<div className="flex flex-col max-w-2xl">
<div className="flex items-center gap-space-xs text-secondary mb-space-xs">
<span className="inline-block w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
<span className="font-label-caps text-label-caps tracking-widest uppercase text-secondary font-semibold">Live Soroban Event Stream</span>
</div>
<h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">Notifications &amp; Event Stream</h1>
<p className="font-body-md text-body-md text-on-surface-variant mt-1">Real-time updates across contract agreements, milestone submissions, AI audit alerts, and Stellar testnet escrow events.</p>
</div>

<div className="flex items-center gap-space-sm shrink-0">
<button className="h-9 px-space-md rounded-lg bg-surface-container-lowest text-on-surface font-title-sm text-title-sm hover:bg-surface-container-low transition-colors shadow-sm flex items-center gap-space-xs" id="markAllReadBtn">
<span className="material-symbols-outlined text-[18px]">done_all</span>
<span>Mark All as Read</span>
</button>
<Link className="h-9 px-space-md rounded-lg bg-primary-container text-on-primary font-title-sm text-title-sm hover:bg-primary transition-colors shadow-sm flex items-center gap-space-xs" href="/notifications">
<span className="material-symbols-outlined text-[18px]">tune</span>
<span>Notification Preferences</span>
</Link>
</div>
</div>

<div className="grid grid-cols-2 md:grid-cols-4 gap-space-sm">
<div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col justify-between">
<div className="flex items-center justify-between">
<span className="font-label-caps text-label-caps uppercase text-outline">Action Queue</span>
<span className="material-symbols-outlined text-[18px] text-error">priority_high</span>
</div>
<div className="flex items-baseline gap-space-xs mt-space-sm">
<span className="font-tabular-ledger-lg text-tabular-ledger-lg text-on-surface">3</span>
<span className="font-body-sm text-body-sm text-error font-medium">Approval Pending</span>
</div>
</div>
<div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col justify-between">
<div className="flex items-center justify-between">
<span className="font-label-caps text-label-caps uppercase text-outline">Settled Escrow</span>
<span className="material-symbols-outlined text-[18px] text-secondary">verified</span>
</div>
<div className="flex items-baseline gap-space-xs mt-space-sm">
<span className="font-tabular-ledger-lg text-tabular-ledger-lg text-on-surface">₦595,000</span>
<span className="font-body-sm text-body-sm text-outline font-medium">Past 48h</span>
</div>
</div>
<div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col justify-between">
<div className="flex items-center justify-between">
<span className="font-label-caps text-label-caps uppercase text-outline">AI Verifications</span>
<span className="material-symbols-outlined text-[18px] text-tertiary-container">psychology</span>
</div>
<div className="flex items-baseline gap-space-xs mt-space-sm">
<span className="font-tabular-ledger-lg text-tabular-ledger-lg text-on-surface">98.4%</span>
<span className="font-body-sm text-body-sm text-secondary font-medium">Audit Confidence</span>
</div>
</div>
<div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col justify-between">
<div className="flex items-center justify-between">
<span className="font-label-caps text-label-caps uppercase text-outline">Stellar Consensus</span>
<span className="material-symbols-outlined text-[18px] text-secondary">bolt</span>
</div>
<div className="flex items-baseline gap-space-xs mt-space-sm">
<span className="font-tabular-ledger-lg text-tabular-ledger-lg text-on-surface">#4918204</span>
<span className="font-body-sm text-body-sm text-outline font-medium">Testnet Block</span>
</div>
</div>
</div>

<div className="flex items-center justify-between bg-surface-container-low p-1 rounded-xl">
<div className="flex items-center gap-1 overflow-x-auto" id="filterTabs">
<button className="filter-tab active-tab px-space-md py-1.5 rounded-lg font-title-sm text-title-sm bg-surface-container-lowest text-on-surface shadow-sm font-semibold transition-all" data-filter="all">
          All <span className="ml-1 text-outline font-normal">12</span>
</button>
<button className="filter-tab px-space-md py-1.5 rounded-lg font-title-sm text-title-sm text-on-surface-variant hover:text-on-surface transition-all flex items-center gap-1" data-filter="action">
<span>Action Required</span>
<span className="px-1.5 py-0.2 rounded-full bg-error-container text-on-error-container font-label-caps text-label-caps font-semibold">3</span>
</button>
<button className="filter-tab px-space-md py-1.5 rounded-lg font-title-sm text-title-sm text-on-surface-variant hover:text-on-surface transition-all" data-filter="escrow">
          Smart Escrow &amp; Payouts <span className="ml-1 text-outline font-normal">5</span>
</button>
<button className="filter-tab px-space-md py-1.5 rounded-lg font-title-sm text-title-sm text-on-surface-variant hover:text-on-surface transition-all" data-filter="ai">
          AI Audit Insights <span className="ml-1 text-outline font-normal">2</span>
</button>
<button className="filter-tab px-space-md py-1.5 rounded-lg font-title-sm text-title-sm text-on-surface-variant hover:text-on-surface transition-all" data-filter="security">
          System &amp; Security <span className="ml-1 text-outline font-normal">2</span>
</button>
</div>
<div className="hidden sm:flex items-center gap-space-xs px-space-sm text-outline">
<span className="material-symbols-outlined text-[16px]">sync</span>
<span className="font-label-caps text-label-caps uppercase tracking-wider">WebSocket: Active</span>
</div>
</div>

<div className="grid grid-cols-1 xl:grid-cols-12 gap-space-lg items-start">

<div className="xl:col-span-8 flex flex-col gap-space-md" id="notificationStream">

<div className={`${!notificationId || dismissed.includes(notificationId) ? "hidden " : ""}notification-item bg-surface-container-lowest rounded-xl p-space-md md:p-space-lg shadow-sm transition-all hover:shadow-md relative overflow-hidden`} data-category="action">
<div className="absolute left-0 top-0 bottom-0 w-1.5 bg-error"></div>
<div className="flex flex-col gap-space-sm pl-2">

<div className="flex flex-wrap items-center justify-between gap-space-xs">
<div className="flex items-center gap-space-sm">
<span className="px-2 py-0.5 rounded-full bg-error-container text-on-error-container font-label-caps text-label-caps font-semibold flex items-center gap-1">
<span className="inline-block w-1.5 h-1.5 rounded-full bg-error animate-ping"></span>
                  Action Required
                </span>
<span className="font-label-caps text-label-caps text-outline uppercase">Milestone Verification</span>
<span className="text-outline text-body-sm">•</span>
<span className="font-label-caps text-label-caps text-outline">Contract #SF-092</span>
</div>
<span className="font-label-caps text-label-caps text-outline">18m ago</span>
</div>

<div className="flex flex-col sm:flex-row sm:items-start justify-between gap-space-md mt-1">
<div className="flex gap-space-md">
<img className="w-10 h-10 rounded-lg object-cover shrink-0 mt-0.5" data-alt="Modern studio design logo with geometric dark blue and cyan monogram against high-contrast clean surface, neo-corporate tech branding" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxSf7H-xF6HSft5FUyBYqTZVAC3UwdgacKfb36aKcxlAFdlIBrZNOYQiZBaAbiBz1NiMMpMqih_jRTvMNN4OXFp3jlCgXxypKfiW0bZeE4b2r4ZGnUy94r8vT3t87nTITwqb2Vk-9muRrr3iWPfgIjio-8qqL4io64TMXqTml53k0TERrAp2DWeB-EkxgZj4hG92zEtT7yOEm5VJJIlA1oEElx2YR6EDSLuYBQSjQ" />
<div className="flex flex-col">
<h2 className="font-title-md text-title-md text-on-surface leading-snug">Milestone 2 Deliverables Submitted by Kenechukwu Studio</h2>
<p className="font-body-md text-body-md text-on-surface-variant mt-1">Website Development • <span className="font-semibold text-on-surface">Deliverable:</span> Complete Responsive Figma Export + Staging Branch Deployment.</p>

<div className="mt-space-sm p-space-sm rounded-lg bg-surface-container-low flex flex-col sm:flex-row sm:items-center justify-between gap-space-xs">
<div className="flex items-center gap-space-xs text-on-surface">
<span className="material-symbols-outlined text-[18px] text-error">timer</span>
<span className="font-body-sm text-body-sm font-medium">Client review period active: <strong className="text-error">44 hours remaining</strong></span>
</div>
<span className="font-tabular-ledger-md text-tabular-ledger-md text-on-surface font-semibold">₦255,000 Payout</span>
</div>
</div>
</div>
</div>

<div className="flex items-center justify-end gap-space-sm pt-space-xs mt-space-xs">
<button onClick={() => notificationId && dismissNotification(notificationId)} disabled={!notificationId} className="dismiss-btn h-8 px-space-md rounded-lg font-title-sm text-title-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors" type="button">
                Dismiss
              </button>
<Link className="h-8 px-space-md rounded-lg bg-primary-container text-on-primary font-title-sm text-title-sm hover:bg-primary transition-colors flex items-center gap-1.5 shadow-sm" href="/milestones">
<span className="material-symbols-outlined text-[16px]">visibility</span>
<span>Review Deliverables</span>
</Link>
</div>
</div>
</div>

<div className="notification-item bg-surface-container-lowest rounded-xl p-space-md md:p-space-lg shadow-sm transition-all hover:shadow-md relative overflow-hidden" data-category="escrow">
<div className="absolute left-0 top-0 bottom-0 w-1.5 bg-secondary"></div>
<div className="flex flex-col gap-space-sm pl-2">
<div className="flex flex-wrap items-center justify-between gap-space-xs">
<div className="flex items-center gap-space-sm">
<span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-caps text-label-caps font-semibold flex items-center gap-1">
<span className="material-symbols-outlined text-[12px]">lock_open</span>
                  Smart Escrow Event
                </span>
<span className="font-label-caps text-label-caps text-outline uppercase">Multi-Sig Consensus</span>
<span className="text-outline text-body-sm">•</span>
<span className="font-label-caps text-label-caps text-secondary font-mono">Testnet Block #4918204</span>
</div>
<span className="font-label-caps text-label-caps text-outline">1h ago</span>
</div>
<div className="flex items-start justify-between gap-space-md mt-1">
<div className="flex gap-space-md">
<div className="w-10 h-10 rounded-lg bg-secondary-fixed/50 text-secondary flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-[20px]">account_balance_wallet</span>
</div>
<div className="flex flex-col">
<div className="flex items-baseline gap-space-sm">
<h2 className="font-title-md text-title-md text-on-surface leading-snug">₦340,000 Released for Milestone 1 Kickoff</h2>
</div>
<p className="font-body-md text-body-md text-on-surface-variant mt-1">Soroban smart contract multi-sig execution confirmed on Stellar Testnet Block #4918204. Disbursed via Anchor NGN off-ramp to Providus Settlement account.</p>
<div className="mt-space-sm flex flex-wrap items-center gap-space-md text-outline">
<div className="flex items-center gap-1 font-body-sm text-body-sm">
<span className="font-label-caps text-label-caps">GAS FEE:</span>
<span className="font-tabular-ledger-md text-tabular-ledger-md text-on-surface">0.00012 XLM</span>
</div>
<div className="flex items-center gap-1 font-body-sm text-body-sm">
<span className="font-label-caps text-label-caps">DEST:</span>
<span className="font-mono text-on-surface">GD8F...N73A</span>
</div>
</div>
</div>
</div>
</div>
<div className="flex items-center justify-end gap-space-sm pt-space-xs mt-space-xs">
<button className="h-8 px-space-md rounded-lg bg-surface-container-low text-on-surface font-title-sm text-title-sm hover:bg-surface-container transition-colors flex items-center gap-1.5">
<span className="material-symbols-outlined text-[16px]">open_in_new</span>
<span>View Ledger Tx</span>
</button>
</div>
</div>
</div>

<div className="notification-item bg-surface-container-lowest rounded-xl p-space-md md:p-space-lg shadow-sm transition-all hover:shadow-md relative overflow-hidden" data-category="ai">
<div className="absolute left-0 top-0 bottom-0 w-1.5 bg-tertiary-container"></div>
<div className="flex flex-col gap-space-sm pl-2">
<div className="flex flex-wrap items-center justify-between gap-space-xs">
<div className="flex items-center gap-space-sm">
<span className="px-2 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-caps text-label-caps font-semibold flex items-center gap-1">
<span className="material-symbols-outlined text-[12px]">auto_awesome</span>
                  AI Agreement Audit
                </span>
<span className="font-label-caps text-label-caps text-outline uppercase">NLP Heuristic Scan</span>
<span className="text-outline text-body-sm">•</span>
<span className="font-label-caps text-label-caps text-outline">Risk Level: Moderate</span>
</div>
<span className="font-label-caps text-label-caps text-outline">3h ago</span>
</div>
<div className="flex items-start justify-between gap-space-md mt-1">
<div className="flex gap-space-md">
<div className="w-10 h-10 rounded-lg bg-tertiary-fixed/40 text-tertiary-container flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-[20px]">smart_toy</span>
</div>
<div className="flex flex-col">
<h2 className="font-title-md text-title-md text-on-surface leading-snug">AI Audit Complete for New Contract #SF-104</h2>
<p className="font-body-md text-body-md text-on-surface-variant mt-1">1 ambiguity detected regarding revision rounds in Section 4 (Terms of Modification). Human review suggested prior to escrow lock.</p>

<div className="mt-space-sm p-space-sm rounded-lg bg-surface-container-low font-body-sm text-body-sm flex flex-col gap-1">
<div className="flex items-center justify-between text-outline font-label-caps text-label-caps">
<span>CLAUSE 4.2 FLAGGED CONFLICT</span>
<span className="text-error font-medium">Vagueness Index: 82%</span>
</div>
<p className="text-on-surface-variant italic">“Contractor shall make reasonable adjustments upon reasonable request without additional charge.”</p>
<span className="text-secondary font-medium mt-0.5">→ Recommendation: Replace “reasonable adjustments” with “up to two (2) iterations within 14 calendar days.”</span>
</div>
</div>
</div>
</div>
<div className="flex items-center justify-end gap-space-sm pt-space-xs mt-space-xs">
<button className="h-8 px-space-md rounded-lg bg-primary-container text-on-primary font-title-sm text-title-sm hover:bg-primary transition-colors flex items-center gap-1.5 shadow-sm">
<span className="material-symbols-outlined text-[16px]">article</span>
<span>Open Audit Dossier</span>
</button>
</div>
</div>
</div>

<div className="notification-item bg-surface-container-lowest rounded-xl p-space-md md:p-space-lg shadow-sm transition-all hover:shadow-md relative overflow-hidden" data-category="security">
<div className="absolute left-0 top-0 bottom-0 w-1.5 bg-outline"></div>
<div className="flex flex-col gap-space-sm pl-2">
<div className="flex flex-wrap items-center justify-between gap-space-xs">
<div className="flex items-center gap-space-sm">
<span className="px-2 py-0.5 rounded-full bg-surface-container-highest text-on-surface font-label-caps text-label-caps font-semibold flex items-center gap-1">
<span className="material-symbols-outlined text-[12px]">shield</span>
                  Security Alert
                </span>
<span className="font-label-caps text-label-caps text-outline uppercase">Key Authorization</span>
</div>
<span className="font-label-caps text-label-caps text-outline">5h ago</span>
</div>
<div className="flex items-start justify-between gap-space-md mt-1">
<div className="flex gap-space-md">
<div className="w-10 h-10 rounded-lg bg-surface-container text-on-surface flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-[20px]">key</span>
</div>
<div className="flex flex-col">
<h2 className="font-title-md text-title-md text-on-surface leading-snug">New Freighter Wallet Connected (GDK3...4B82)</h2>
<p className="font-body-md text-body-md text-on-surface-variant mt-1">Authorized for Stellar testnet contract interactions. Signature profile matches primary enterprise signing policy.</p>
<div className="mt-space-sm flex items-center gap-space-md text-outline">
<span className="font-label-caps text-label-caps">ORIGIN: CHROME EXTENSION 5.12.0</span>
<span className="font-label-caps text-label-caps">IP: 102.89.41.*** (LAGOS, NG)</span>
</div>
</div>
</div>
</div>
<div className="flex items-center justify-end gap-space-sm pt-space-xs mt-space-xs">
<button className="h-8 px-space-md rounded-lg bg-surface-container-low text-on-surface font-title-sm text-title-sm hover:bg-surface-container transition-colors flex items-center gap-1.5">
<span className="material-symbols-outlined text-[16px]">lock_reset</span>
<span>Manage Signers</span>
</button>
</div>
</div>
</div>

<div className="notification-item bg-surface-container-lowest rounded-xl p-space-md md:p-space-lg shadow-sm transition-all hover:shadow-md relative overflow-hidden" data-category="escrow">
<div className="absolute left-0 top-0 bottom-0 w-1.5 bg-secondary-container"></div>
<div className="flex flex-col gap-space-sm pl-2">
<div className="flex flex-wrap items-center justify-between gap-space-xs">
<div className="flex items-center gap-space-sm">
<span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-caps text-label-caps font-semibold flex items-center gap-1">
<span className="material-symbols-outlined text-[12px]">schedule</span>
                  Milestone Reminder
                </span>
<span className="font-label-caps text-label-caps text-outline uppercase">Schedule Tracker</span>
<span className="text-outline text-body-sm">•</span>
<span className="font-label-caps text-label-caps text-outline">Contract #SF-088</span>
</div>
<span className="font-label-caps text-label-caps text-outline">Yesterday</span>
</div>
<div className="flex items-start justify-between gap-space-md mt-1">
<div className="flex gap-space-md">
<img className="w-10 h-10 rounded-lg object-cover shrink-0 mt-0.5" data-alt="Minimalist avatar portrait of a cybersecurity engineer with soft geometric lighting in deep obsidian and steel gray corporate environment" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD1t351wbT0LXnkVwEhAV8-WS1tn3vu4EGJ8em8xKRhETi-TgwGeyLvS3GgDatsi5uXNPCy93EAgq0wL4qZTZQn0mUd3TZMwIniD2ypqceUuW9xex1ZgOmm2I8xOV68AyuDvty-SGUj5ubEi6NSsOK-qzugYFSezNDBrHWmO1VhE8uTDU9_FkWXueO8Y5BtjZW7-Hos5KDuP_hQ9JRyj5az9OWs0Lt8PXexxG_-F8k" />
<div className="flex flex-col">
<h2 className="font-title-md text-title-md text-on-surface leading-snug">Upcoming Milestone 3 Due in 14 Days</h2>
<p className="font-body-md text-body-md text-on-surface-variant mt-1">Project: <span className="font-semibold text-on-surface">iOS Security Hardening</span> with Lead Engineer Tariq Mansoor. Escrow vault currently holding ₦480,000 in smart lock.</p>
<div className="mt-space-sm flex items-center gap-space-md">
<div className="flex items-center gap-1.5 text-on-surface-variant font-body-sm text-body-sm">
<span className="material-symbols-outlined text-[16px] text-secondary">verified_user</span>
<span>Penetration Testing &amp; Keychain Audit</span>
</div>
</div>
</div>
</div>
</div>
<div className="flex items-center justify-end gap-space-sm pt-space-xs mt-space-xs">
<button className="h-8 px-space-md rounded-lg bg-surface-container-low text-on-surface font-title-sm text-title-sm hover:bg-surface-container transition-colors flex items-center gap-1.5">
<span className="material-symbols-outlined text-[16px]">folder_open</span>
<span>Track Progress</span>
</button>
</div>
</div>
</div>
</div>

<div className="xl:col-span-4 flex flex-col gap-space-md">

<div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm">
<div className="flex items-center justify-between pb-space-sm">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-secondary text-[20px]">hub</span>
<h3 className="font-title-sm text-title-sm text-on-surface font-semibold">Soroban Escrow State</h3>
</div>
<span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-caps text-label-caps font-semibold">Online</span>
</div>
<div className="space-y-space-sm pt-space-xs">
<div className="flex justify-between items-center text-body-sm">
<span className="text-on-surface-variant">Active Smart Escrows</span>
<span className="font-tabular-ledger-md text-tabular-ledger-md text-on-surface font-semibold">6 Vaults</span>
</div>
<div className="flex justify-between items-center text-body-sm">
<span className="text-on-surface-variant">Total Value Locked (TVL)</span>
<span className="font-tabular-ledger-md text-tabular-ledger-md text-on-surface font-semibold">₦1,920,000</span>
</div>
<div className="flex justify-between items-center text-body-sm">
<span className="text-on-surface-variant">Avg Consensus Latency</span>
<span className="font-tabular-ledger-md text-tabular-ledger-md text-secondary font-semibold">3.8s</span>
</div>

<div className="pt-space-sm">
<div className="flex justify-between items-center mb-1">
<span className="font-label-caps text-label-caps uppercase text-outline">Hourly Events Throughput</span>
<span className="font-label-caps text-label-caps text-on-surface font-mono">42 ops/min</span>
</div>
<svg className="w-full h-12 text-secondary" fill="none" preserveAspectRatio="none" viewBox="0 0 200 40">
<path d="M0,32 Q25,35 50,18 T100,24 T150,8 T200,16" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2"></path>
<path d="M0,32 Q25,35 50,18 T100,24 T150,8 T200,16 L200,40 L0,40 Z" fill="currentColor" fillOpacity="0.08"></path>
</svg>
</div>
</div>
</div>

<div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm">
<div className="flex items-center justify-between pb-space-sm">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-tertiary-container text-[20px]">psychology_alt</span>
<h3 className="font-title-sm text-title-sm text-on-surface font-semibold">Autonomous Guard</h3>
</div>
<span className="font-label-caps text-label-caps text-outline">v3.1 Engine</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">
            Continuous NLP monitoring parses milestone submission text, GitHub pull request hashes, and deliverables against legal contract schedules.
          </p>
<div className="mt-space-md space-y-space-xs">
<div className="p-space-sm rounded-lg bg-surface-container-low flex items-center justify-between">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-[16px] text-secondary">verified</span>
<span className="font-body-sm text-body-sm text-on-surface font-medium">Deliverable Integrity</span>
</div>
<span className="font-label-caps text-label-caps text-secondary font-bold">PASS</span>
</div>
<div className="p-space-sm rounded-lg bg-surface-container-low flex items-center justify-between">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-[16px] text-error">flag</span>
<span className="font-body-sm text-body-sm text-on-surface font-medium">Scope Creep Flag</span>
</div>
<span className="font-label-caps text-label-caps text-error font-bold">1 REVISED</span>
</div>
</div>
</div>

<div className="bg-surface-container-low rounded-xl p-space-md flex flex-col gap-space-sm">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-[18px] text-on-surface">tune</span>
<span className="font-title-sm text-title-sm text-on-surface font-semibold">Feed Preferences</span>
</div>
<div className="space-y-space-xs">
<label className="flex items-center justify-between p-space-xs rounded hover:bg-surface-container-lowest cursor-pointer transition-colors">
<span className="font-body-sm text-body-sm text-on-surface">Notify on Instant Disbursal</span>
<input defaultChecked={true} className="w-4 h-4 accent-secondary rounded" type="checkbox" />
</label>
<label className="flex items-center justify-between p-space-xs rounded hover:bg-surface-container-lowest cursor-pointer transition-colors">
<span className="font-body-sm text-body-sm text-on-surface">AI Ambiguity Warning Alerts</span>
<input defaultChecked={true} className="w-4 h-4 accent-secondary rounded" type="checkbox" />
</label>
<label className="flex items-center justify-between p-space-xs rounded hover:bg-surface-container-lowest cursor-pointer transition-colors">
<span className="font-body-sm text-body-sm text-on-surface">Escrow Multi-sig Sign Requests</span>
<input defaultChecked={true} className="w-4 h-4 accent-secondary rounded" type="checkbox" />
</label>
</div>
</div>
</div>
</div>
</div>
</div>
</div></main></div>
    </>
  );
}
