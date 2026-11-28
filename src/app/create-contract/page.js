"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Page() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  async function saveContract(proceed) {
    setSaving(true);
    setMessage("");
    try {
      const title = document.getElementById("agreement-title")?.value?.trim();
      const providerEmail = document.getElementById("provider-email")?.value?.trim();
      if (!title || !providerEmail) throw new Error("Agreement title and provider email are required.");
      const response = await fetch("/api/contracts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, providerEmail, amount: 850000 }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not save contract.");
      setMessage("Agreement saved successfully.");
      if (proceed) router.push("/ai-review");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <aside className="fixed left-0 top-0 h-full w-64 bg-surface-container-lowest z-50 flex flex-col justify-between shadow-[0_1px_8px_rgba(0,0,0,0.04)]"><div className="flex flex-col"><div className="h-16 px-gutter flex items-center gap-space-sm bg-surface-container-lowest"><img alt="SettleFlow Brand Logo" className="h-8 w-auto object-contain" src="/settleflow-logo.svg" /><div className="flex flex-col"><span className="font-title-sm text-title-sm text-on-surface tracking-tight leading-none">SettleFlow</span><span className="font-label-caps text-label-caps text-on-surface-variant font-medium mt-1">v2.4 Testnet</span></div></div><div className="px-space-md py-space-sm"><p className="font-label-caps text-label-caps uppercase tracking-wider text-outline px-space-sm mb-space-xs">Operations</p><nav className="space-y-space-xs flex flex-col" data-active-classes="bg-surface-container text-on-surface font-semibold"><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="overview" href="/client-dashboard"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">grid_view</span><span>Overview</span></div></Link><Link aria-current="page" className="flex items-center justify-between px-space-md py-space-sm rounded-lg transition-colors bg-surface-container text-on-surface font-semibold" data-path="contracts" href="/contract-details"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">description</span><span>Contracts</span></div></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="invoices" href="/invoices"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">receipt_long</span><span>Invoices</span></div></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="milestones" href="/milestones"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">flag</span><span>Milestones</span></div></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="payments" href="/payments"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">account_balance_wallet</span><span>Payments</span></div></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="notifications" href="/notifications"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">notifications</span><span>Notifications</span></div><span className="px-space-xs py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-caps text-label-caps">3</span></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="settings" href="/settings"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">settings</span><span>Settings</span></div></Link></nav></div></div><div className="p-space-md space-y-space-sm bg-surface-container-lowest"><div className="p-space-sm rounded-lg bg-surface-container-low flex flex-col gap-space-xs"><div className="flex items-center justify-between"><span className="font-label-caps text-label-caps uppercase text-outline tracking-wider">Stellar Escrow</span><span className="flex h-2 w-2 relative"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span></span></div><div className="flex items-center justify-between font-tabular-ledger-md text-tabular-ledger-md text-on-surface"><span className="truncate font-body-sm text-body-sm text-on-surface-variant">GDK3...4B82</span><span className="font-bold">1,420.50 XLM</span></div></div><div className="grid grid-cols-2 p-1 bg-surface-container-low rounded-lg"><Link className="py-1 text-center font-label-md text-label-md rounded bg-surface-container-lowest text-on-surface shadow-[0_1px_4px_rgba(0,0,0,0.04)] font-medium" href="/client-dashboard">Client View</Link><Link className="py-1 text-center font-label-md text-label-md rounded text-on-surface-variant hover:text-on-surface font-medium transition-colors" href="/provider-dashboard">Provider</Link></div></div></aside><div className="pl-64"><header className="fixed top-0 left-64 right-0 h-16 bg-surface/80 backdrop-blur-xl z-40 flex items-center justify-between px-gutter shadow-[0_1px_8px_rgba(0,0,0,0.04)]"><div className="flex items-center gap-space-md flex-1 max-w-lg"><div className="relative w-full"><span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[18px]">search</span><input className="w-full pl-9 pr-14 py-space-xs h-9 bg-surface-container-low rounded-lg font-body-sm text-body-sm text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest" placeholder="Search contracts, invoices, milestones..." type="text" /><kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 font-label-caps text-label-caps text-outline bg-surface-container-highest px-1.5 py-0.5 rounded">⌘K</kbd></div><div className="hidden xl:flex items-center gap-space-xs px-space-sm py-1 bg-tertiary-fixed text-on-tertiary-fixed rounded-full shrink-0"><span className="material-symbols-outlined text-[14px]">lock</span><span className="font-label-caps text-label-caps font-semibold">Soroban Testnet</span></div></div><div className="flex items-center gap-space-md"><Link className="h-9 px-space-md bg-primary-container text-on-primary font-title-sm text-title-sm rounded-lg flex items-center gap-space-xs shadow-[0_1px_4px_rgba(20,36,58,0.1)] hover:bg-primary transition-colors" href="/create-contract"><span className="material-symbols-outlined text-[18px]">add</span><span>New Contract</span></Link><button className="relative p-space-xs text-on-surface-variant hover:text-on-surface transition-colors rounded-lg hover:bg-surface-container-low"><span className="material-symbols-outlined text-[20px]">notifications</span><span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-error"></span></button><div className="h-6 w-px bg-surface-container-highest"></div><div className="flex items-center gap-space-sm cursor-pointer py-1 px-space-xs rounded-lg hover:bg-surface-container-low transition-colors"><img alt="Profile" className="w-8 h-8 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjPIGOGzGM1efTLRV6d-jxDaJRve0CX68Ive1W3pr-57fvtmz1vG59eik3Ivotd59VqO827wl-_DANhpuvzQOCe4DX_mzWk5DnQpHlQx3j46AXp0D8OBDBUB4dYQaRnkVjZrfGs944UkUeTsyAgcdUDfhUXACcz9Qfu3k4yg4ww5Ni9SG_1EAtfDtD9dahOgvi9ma54bEx9I8ziIrf8Ld5BzjnXiiR3td3FUF8p_c" /><div className="hidden md:flex flex-col text-left"><span className="font-title-sm text-title-sm text-on-surface leading-tight">Amara Okafor</span><span className="font-label-caps text-label-caps text-outline leading-tight">Enterprise Client</span></div><span className="material-symbols-outlined text-outline text-[16px]">expand_more</span></div></div></header><main className="w-full pt-16 bg-surface min-h-screen"><div className="w-full px-gutter py-space-lg max-w-[1440px] mx-auto"><div className="flex flex-col w-full">

<div className="flex flex-col md:flex-row md:items-end justify-between pb-space-lg gap-space-md">
<div className="flex flex-col gap-space-xs">
<div className="flex items-center gap-space-xs font-label-caps text-label-caps uppercase tracking-wider text-outline">
<a className="hover:text-primary transition-colors" href="#">Contracts</a>
<span className="material-symbols-outlined text-[12px]">chevron_right</span>
<span className="text-secondary font-semibold">New Agreement</span>
<span className="mx-space-xs text-outline-variant">•</span>
<span className="font-tabular-ledger-md text-outline">DRAFT-2025-089A</span>
</div>
<div className="flex items-center gap-space-md">
{message ? <span className="font-body-sm text-body-sm text-secondary" role="status">{message}</span> : null}
<h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">Create Smart Agreement &amp; Escrow Setup</h1>
<span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-caps text-label-caps">
<span className="material-symbols-outlined text-[13px]">shield_with_heart</span> Verified Template
        </span>
</div>
</div>

<div className="flex items-center gap-space-sm bg-surface-container-lowest px-space-md py-space-xs rounded-xl shadow-sm self-start md:self-auto">
<div className="flex h-2.5 w-2.5 relative">
<span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
<span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-secondary"></span>
</div>
<div className="flex flex-col">
<span className="font-label-caps text-label-caps text-outline uppercase tracking-wider">Soroban Protocol</span>
<span className="font-tabular-ledger-md text-tabular-ledger-md font-semibold text-on-surface">Testnet v21.4</span>
</div>
</div>
</div>

<div className="w-full bg-surface-container-lowest rounded-xl p-space-md shadow-sm mb-space-xl">
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md relative">

<div className="flex items-center gap-space-md p-space-sm rounded-lg bg-surface-container-low">
<div className="w-9 h-9 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-tabular-ledger-md text-tabular-ledger-md font-bold shadow-sm shrink-0">
          1
        </div>
<div className="flex flex-col min-w-0">
<span className="font-label-caps text-label-caps uppercase text-secondary font-bold tracking-wider">Step 01</span>
<span className="font-title-sm text-title-sm text-on-surface font-semibold truncate">Parties &amp; Overview</span>
</div>
<span className="material-symbols-outlined text-secondary ml-auto text-[18px]">radio_button_checked</span>
</div>

<div className="flex items-center gap-space-md p-space-sm rounded-lg bg-surface-container-lowest hover:bg-surface-container-low/50 transition-colors">
<div className="w-9 h-9 rounded-full bg-surface-container-highest text-on-surface-variant flex items-center justify-center font-tabular-ledger-md text-tabular-ledger-md font-semibold shrink-0">
          2
        </div>
<div className="flex flex-col min-w-0">
<span className="font-label-caps text-label-caps uppercase text-outline tracking-wider">Step 02</span>
<span className="font-title-sm text-title-sm text-on-surface-variant truncate">Scope &amp; Milestones</span>
</div>
</div>

<div className="flex items-center gap-space-md p-space-sm rounded-lg bg-surface-container-lowest hover:bg-surface-container-low/50 transition-colors">
<div className="w-9 h-9 rounded-full bg-surface-container-highest text-on-surface-variant flex items-center justify-center font-tabular-ledger-md text-tabular-ledger-md font-semibold shrink-0">
          3
        </div>
<div className="flex flex-col min-w-0">
<span className="font-label-caps text-label-caps uppercase text-outline tracking-wider">Step 03</span>
<span className="font-title-sm text-title-sm text-on-surface-variant truncate">AI Contract Audit</span>
</div>
</div>

<div className="flex items-center gap-space-md p-space-sm rounded-lg bg-surface-container-lowest hover:bg-surface-container-low/50 transition-colors">
<div className="w-9 h-9 rounded-full bg-surface-container-highest text-on-surface-variant flex items-center justify-center font-tabular-ledger-md text-tabular-ledger-md font-semibold shrink-0">
          4
        </div>
<div className="flex flex-col min-w-0">
<span className="font-label-caps text-label-caps uppercase text-outline tracking-wider">Step 04</span>
<span className="font-title-sm text-title-sm text-on-surface-variant truncate">Escrow Funding</span>
</div>
</div>
</div>
</div>

<div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg mb-space-xl">

<div className="lg:col-span-8 flex flex-col gap-space-lg">

<div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
<div className="flex items-center justify-between">
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-secondary text-[22px]">assignment</span>
<h2 className="font-title-md text-title-md text-on-surface font-semibold">Agreement Foundation</h2>
</div>
<span className="font-label-caps text-label-caps px-space-sm py-0.5 rounded-full bg-surface-container text-on-surface-variant">Immutable On-Chain</span>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
<div className="md:col-span-2 flex flex-col gap-space-xs">
<label className="font-label-md text-label-md text-on-surface font-medium">Agreement Title</label>
<input id="agreement-title" className="h-10 px-space-md bg-surface-container-low text-on-surface font-body-md text-body-md rounded-lg focus:outline-none focus:bg-surface-container-lowest shadow-sm" type="text" defaultValue="Website Development & Design System Implementation" />
</div>
<div className="flex flex-col gap-space-xs">
<label className="font-label-md text-label-md text-on-surface font-medium">Project Category</label>
<div className="relative">
<select className="w-full h-10 px-space-md pr-8 appearance-none bg-surface-container-low text-on-surface font-body-md text-body-md rounded-lg focus:outline-none focus:bg-surface-container-lowest shadow-sm cursor-pointer" defaultValue={"Web & Mobile Development"}>
<option>Web &amp; Mobile Development</option>
<option>Smart Contract Audit &amp; Protocol</option>
<option>Brand Identity &amp; Digital Design</option>
<option>Cloud Infrastructure Ops</option>
</select>
<span className="material-symbols-outlined absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-outline text-[18px]">expand_more</span>
</div>
</div>
</div>
</div>

<div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
<div className="flex items-center justify-between">
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-secondary text-[22px]">group</span>
<h2 className="font-title-md text-title-md text-on-surface font-semibold">Counterparty Signatories</h2>
</div>
<span className="font-label-caps text-label-caps text-outline">Multi-Sig Compatible</span>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-space-lg">

<div className="p-space-md rounded-xl bg-surface-container-low flex flex-col gap-space-sm">
<div className="flex items-center justify-between">
<span className="font-label-caps text-label-caps uppercase text-outline tracking-wider font-semibold">Principal / Client</span>
<span className="material-symbols-outlined text-secondary text-[18px]">verified_user</span>
</div>
<div className="flex flex-col gap-space-xs">
<label className="font-label-md text-label-md text-on-surface-variant">Client Legal Name</label>
<input className="h-9 px-space-sm bg-surface-container-lowest text-on-surface font-body-md text-body-md rounded-lg focus:outline-none shadow-sm" type="text" defaultValue="Amara Okafor (Okafor Capital Partners)" />
</div>
<div className="flex flex-col gap-space-xs">
<label className="font-label-md text-label-md text-on-surface-variant">Signer Email</label>
<input className="h-9 px-space-sm bg-surface-container-lowest text-on-surface font-body-md text-body-md rounded-lg focus:outline-none shadow-sm" type="email" defaultValue="amara@okaforcapital.ng" />
</div>
<div className="pt-space-xs flex items-center justify-between font-label-caps text-label-caps text-outline">
<span>Stellar Custody Escrow:</span>
<span className="font-tabular-ledger-md text-on-surface">GDK3...4B82</span>
</div>
</div>

<div className="p-space-md rounded-xl bg-surface-container-low flex flex-col gap-space-sm">
<div className="flex items-center justify-between">
<span className="font-label-caps text-label-caps uppercase text-outline tracking-wider font-semibold">Contractor / Provider</span>
<span className="material-symbols-outlined text-tertiary-container text-[18px]">engineering</span>
</div>
<div className="flex flex-col gap-space-xs">
<label className="font-label-md text-label-md text-on-surface-variant">Provider Official Email</label>
<input id="provider-email" className="h-9 px-space-sm bg-surface-container-lowest text-on-surface font-body-md text-body-md rounded-lg focus:outline-none shadow-sm" type="email" defaultValue="dev@stellarforge.tech" />
</div>
<div className="flex flex-col gap-space-xs">
<label className="font-label-md text-label-md text-on-surface-variant">Payout Stellar Address / Fed ID</label>
<div className="relative">
<input className="h-9 w-full px-space-sm pr-8 bg-surface-container-lowest text-on-surface font-tabular-ledger-md text-tabular-ledger-md rounded-lg focus:outline-none shadow-sm" type="text" defaultValue="GDQP...7LKM*stellarforge.tech" />
<span className="material-symbols-outlined absolute right-2 top-1/2 -translate-y-1/2 text-secondary text-[16px]">check_circle</span>
</div>
</div>
<div className="pt-space-xs flex items-center justify-between font-label-caps text-label-caps text-outline">
<span>KYB Verification:</span>
<span className="text-on-surface font-semibold">Tier 3 Cleared</span>
</div>
</div>
</div>
</div>

<div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
<div className="flex items-center justify-between">
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-secondary text-[22px]">payments</span>
<h2 className="font-title-md text-title-md text-on-surface font-semibold">Escrow Valuation &amp; Currency</h2>
</div>
<span className="font-label-caps text-label-caps px-space-sm py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed">Oracle Pegged</span>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
<div className="flex flex-col gap-space-xs">
<label className="font-label-md text-label-md text-on-surface font-medium">Settlement Currency</label>
<div className="relative">
<select className="w-full h-10 px-space-md pr-8 appearance-none bg-surface-container-low text-on-surface font-body-md text-body-md rounded-lg focus:outline-none focus:bg-surface-container-lowest shadow-sm cursor-pointer" defaultValue={"Nigerian Naira (NGN / ₦)"}>
<option>Nigerian Naira (NGN / ₦)</option>
<option>US Dollar (USD / $)</option>
<option>Stellar Lumens (XLM)</option>
<option>Circle USD (USDC on Stellar)</option>
</select>
<span className="material-symbols-outlined absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-outline text-[18px]">expand_more</span>
</div>
</div>
<div className="flex flex-col gap-space-xs">
<label className="font-label-md text-label-md text-on-surface font-medium">Total Contract Value</label>
<div className="relative">
<input className="w-full h-10 px-space-md bg-surface-container-low text-on-surface font-tabular-ledger-lg text-tabular-ledger-lg font-bold rounded-lg focus:outline-none focus:bg-surface-container-lowest shadow-sm" type="text" defaultValue="₦850,000" />
<div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 font-label-caps text-label-caps text-outline bg-surface-container-highest px-2 py-0.5 rounded">
<span>EST: 3,420 XLM</span>
</div>
</div>
</div>
</div>

<div className="p-space-md rounded-lg bg-surface-container-low flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm">
<div className="flex items-center gap-space-sm">
<div className="p-2 rounded-lg bg-tertiary-fixed text-on-tertiary-fixed">
<span className="material-symbols-outlined text-[20px]">lock_clock</span>
</div>
<div className="flex flex-col">
<span className="font-title-sm text-title-sm text-on-surface">Auto-Locked Testnet Escrow Account</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">Funds are isolated in a non-custodial Soroban multi-signature contract.</span>
</div>
</div>
<div className="font-tabular-ledger-md text-tabular-ledger-md text-right">
<div className="text-on-surface font-bold">100% Guaranteed</div>
<div className="font-label-caps text-label-caps text-secondary font-semibold">Zero Counterparty Risk</div>
</div>
</div>
</div>

<div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
<div className="flex items-center justify-between">
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-secondary text-[22px]">flag</span>
<h2 className="font-title-md text-title-md text-on-surface font-semibold">Milestone Breakdown &amp; Triggers</h2>
</div>
<span className="font-tabular-ledger-md text-tabular-ledger-md font-semibold text-secondary">3 Stages Total</span>
</div>

<div className="space-y-space-md">

<div className="p-space-md rounded-xl bg-surface-container-low flex flex-col gap-space-sm shadow-sm">
<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-xs">
<div className="flex items-center gap-space-sm">
<span className="w-6 h-6 rounded-full bg-secondary text-on-secondary flex items-center justify-center font-label-caps text-label-caps font-bold">01</span>
<span className="font-title-sm text-title-sm text-on-surface font-semibold">Initial Payment / Kickoff</span>
</div>
<div className="flex items-center gap-space-sm">
<span className="px-space-xs py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-caps text-label-caps font-semibold">
                  Immediate Escrow Lock
                </span>
<span className="font-tabular-ledger-md text-tabular-ledger-md font-bold text-on-surface">₦340,000 (40%)</span>
</div>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md pt-space-xs">
<div className="flex flex-col gap-space-xs">
<span className="font-label-caps text-label-caps uppercase text-outline">Trigger / Condition</span>
<span className="font-body-sm text-body-sm text-on-surface">Mutual digital contract signing + Initial deposit proof</span>
</div>
<div className="flex flex-col gap-space-xs">
<span className="font-label-caps text-label-caps uppercase text-outline">Due Timeline</span>
<span className="font-body-sm text-body-sm text-on-surface font-medium">On Contract Execution (T+0)</span>
</div>
</div>
</div>

<div className="p-space-md rounded-xl bg-surface-container-low flex flex-col gap-space-sm shadow-sm">
<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-xs">
<div className="flex items-center gap-space-sm">
<span className="w-6 h-6 rounded-full bg-surface-container-highest text-on-surface-variant flex items-center justify-center font-label-caps text-label-caps font-bold">02</span>
<span className="font-title-sm text-title-sm text-on-surface font-semibold">Design Delivery &amp; Interactive Prototypes</span>
</div>
<div className="flex items-center gap-space-sm">
<span className="px-space-xs py-0.5 rounded-full bg-surface-container-highest text-on-surface-variant font-label-caps text-label-caps">
                  Deliverable Required
                </span>
<span className="font-tabular-ledger-md text-tabular-ledger-md font-bold text-on-surface">₦255,000 (30%)</span>
</div>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md pt-space-xs">
<div className="flex flex-col gap-space-xs">
<span className="font-label-caps text-label-caps uppercase text-outline">Required Proof Artifacts</span>
<span className="font-body-sm text-body-sm text-on-surface">Figma production prototype URL + Design token export repo</span>
</div>
<div className="flex flex-col gap-space-xs">
<span className="font-label-caps text-label-caps uppercase text-outline">Settlement Deadline</span>
<span className="font-body-sm text-body-sm text-on-surface font-medium">14 Business Days from Kickoff</span>
</div>
</div>
</div>

<div className="p-space-md rounded-xl bg-surface-container-low flex flex-col gap-space-sm shadow-sm">
<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-xs">
<div className="flex items-center gap-space-sm">
<span className="w-6 h-6 rounded-full bg-surface-container-highest text-on-surface-variant flex items-center justify-center font-label-caps text-label-caps font-bold">03</span>
<span className="font-title-sm text-title-sm text-on-surface font-semibold">Final Delivery, QA Testing &amp; Code Handoff</span>
</div>
<div className="flex items-center gap-space-sm">
<span className="px-space-xs py-0.5 rounded-full bg-surface-container-highest text-on-surface-variant font-label-caps text-label-caps">
                  Final Signoff
                </span>
<span className="font-tabular-ledger-md text-tabular-ledger-md font-bold text-on-surface">₦255,000 (30%)</span>
</div>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md pt-space-xs">
<div className="flex flex-col gap-space-xs">
<span className="font-label-caps text-label-caps uppercase text-outline">Required Proof Artifacts</span>
<span className="font-body-sm text-body-sm text-on-surface">Production staging deployment + GitHub repository transfer</span>
</div>
<div className="flex flex-col gap-space-xs">
<span className="font-label-caps text-label-caps uppercase text-outline">Settlement Deadline</span>
<span className="font-body-sm text-body-sm text-on-surface font-medium">30 Business Days from Kickoff</span>
</div>
</div>
</div>
</div>

<button className="w-full py-space-sm rounded-lg bg-surface-container-low hover:bg-surface-container text-secondary font-title-sm text-title-sm font-semibold flex items-center justify-center gap-space-xs transition-colors">
<span className="material-symbols-outlined text-[18px]">add_circle</span>
<span>Add Custom Milestone Stage</span>
</button>
</div>

<div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
<div className="flex items-center justify-between">
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-secondary text-[22px]">smart_toy</span>
<h2 className="font-title-md text-title-md text-on-surface font-semibold">Contract Terms &amp; AI Guardian</h2>
</div>

<div className="flex items-center gap-space-sm">
<span className="font-label-md text-label-md text-on-surface-variant font-medium">Auto-Audit with SettleFlow AI</span>
<label className="relative inline-flex items-center cursor-pointer">
<input defaultChecked={true} className="sr-only peer" type="checkbox" />
<div className="w-11 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-secondary"></div>
</label>
</div>
</div>

<div className="flex flex-col gap-space-xs">
<div className="flex items-center justify-between">
<label className="font-label-md text-label-md text-on-surface font-medium">Paste Agreement Terms or Milestone Conditions</label>
<button className="font-label-caps text-label-caps text-secondary font-semibold hover:underline flex items-center gap-1">
<span className="material-symbols-outlined text-[14px]">upload_file</span> Upload PDF / DOCX
            </button>
</div>
<textarea className="w-full p-space-md bg-surface-container-low text-on-surface font-body-sm text-body-sm rounded-lg focus:outline-none focus:bg-surface-container-lowest shadow-sm placeholder:text-outline leading-relaxed" placeholder="Paste your standard terms of service, SLA clauses, or acceptance criteria. SettleFlow AI will cross-reference milestone payment gates against clear objective deliverables to prevent ambiguities..." rows="5" defaultValue={"1. Intellectual Property: Upon release of the final milestone payment (₦255,000), all copyrights, design assets, and source code ownership unconditionally transfer to the Principal.\n2. Acceptance Criteria: Deliverables submitted under Milestone 2 and 3 shall have an explicit inspection window of 5 business days. Lack of formal rejection within this period constitutes automated consensus.\n3. Network Fees: All Stellar protocol Soroban gas fees for escrow deployment and liquidation are subsidized via SettleFlow Relayer."}></textarea>
</div>

<div className="p-space-md rounded-xl bg-surface-container-low flex flex-col md:flex-row md:items-center justify-between gap-space-md">
<div className="flex flex-col gap-space-xs max-w-md">
<span className="font-title-sm text-title-sm text-on-surface font-semibold">Automated Dispute Resolution Clause</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">Default review turnaround before escrow auto-disburses to the contractor upon delivery submission.</span>
</div>
<div className="flex items-center gap-space-sm shrink-0">
<span className="font-label-caps text-label-caps uppercase text-outline">Auto-Release Period:</span>
<div className="relative">
<select className="h-9 px-space-md pr-8 appearance-none bg-surface-container-lowest text-on-surface font-title-sm text-title-sm font-semibold rounded-lg focus:outline-none shadow-sm cursor-pointer" defaultValue={"5 Business Days"}>
<option>3 Business Days</option>
<option>5 Business Days</option>
<option>7 Business Days</option>
<option>10 Business Days</option>
</select>
<span className="material-symbols-outlined absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-outline text-[16px]">expand_more</span>
</div>
</div>
</div>
</div>
</div>

<div className="lg:col-span-4 flex flex-col gap-space-lg">

<div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
<div className="flex items-center justify-between">
<span className="font-label-caps text-label-caps uppercase text-outline tracking-wider font-semibold">Allocation Ledger</span>
<span className="font-label-caps text-label-caps px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed">Live Simulation</span>
</div>

<div className="flex flex-col items-center justify-center py-space-sm relative">
<svg className="w-44 h-44 -rotate-90 transform" viewBox="0 0 120 120">

<circle className="text-surface-container" cx="60" cy="60" fill="none" r="50" stroke="currentColor" strokeWidth="12"></circle>

<circle className="text-primary-container" cx="60" cy="60" fill="none" r="50" stroke="currentColor" strokeDasharray="314" strokeDashoffset="188.4" strokeLinecap="round" strokeWidth="12"></circle>

<circle className="text-secondary" cx="60" cy="60" fill="none" r="50" stroke="currentColor" strokeDasharray="314" strokeDashoffset="219.8" strokeLinecap="round" strokeWidth="12" style={{"transform": "rotate(144deg)", "transformOrigin": "60px 60px"}}></circle>

<circle className="text-secondary-fixed-dim" cx="60" cy="60" fill="none" r="50" stroke="currentColor" strokeDasharray="314" strokeDashoffset="219.8" strokeLinecap="round" strokeWidth="12" style={{"transform": "rotate(252deg)", "transformOrigin": "60px 60px"}}></circle>
</svg>
<div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
<span className="font-label-caps text-label-caps text-outline uppercase">Total Value</span>
<span className="font-tabular-ledger-lg text-tabular-ledger-lg font-bold text-on-surface">₦850K</span>
<span className="font-label-caps text-label-caps text-secondary font-semibold">3,420 XLM</span>
</div>
</div>

<div className="space-y-space-xs font-body-sm text-body-sm">
<div className="flex items-center justify-between p-space-xs rounded bg-surface-container-low">
<div className="flex items-center gap-space-xs">
<span className="w-2.5 h-2.5 rounded-full bg-primary-container"></span>
<span className="text-on-surface">Kickoff (40%)</span>
</div>
<span className="font-tabular-ledger-md text-tabular-ledger-md font-semibold text-on-surface">₦340,000</span>
</div>
<div className="flex items-center justify-between p-space-xs rounded bg-surface-container-low">
<div className="flex items-center gap-space-xs">
<span className="w-2.5 h-2.5 rounded-full bg-secondary"></span>
<span className="text-on-surface">Design Delivery (30%)</span>
</div>
<span className="font-tabular-ledger-md text-tabular-ledger-md font-semibold text-on-surface">₦255,000</span>
</div>
<div className="flex items-center justify-between p-space-xs rounded bg-surface-container-low">
<div className="flex items-center gap-space-xs">
<span className="w-2.5 h-2.5 rounded-full bg-secondary-fixed-dim"></span>
<span className="text-on-surface">Final Delivery (30%)</span>
</div>
<span className="font-tabular-ledger-md text-tabular-ledger-md font-semibold text-on-surface">₦255,000</span>
</div>
</div>
</div>

<div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
<div className="flex items-center gap-space-sm text-secondary">
<span className="material-symbols-outlined text-[20px]">verified</span>
<span className="font-title-sm text-title-sm font-semibold">SettleFlow Protocol Guarantee</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
          Upon submitting to review, SettleFlow creates a cryptographic state machine on the Stellar Testnet. Neither party can unilaterally withdraw funds once agreed milestones are locked.
        </p>

<div className="p-space-md rounded-xl bg-tertiary-fixed/40 flex flex-col gap-space-xs">
<div className="flex items-center justify-between text-on-tertiary-fixed">
<span className="font-label-caps text-label-caps uppercase font-bold tracking-wider">AI Pre-Check Score</span>
<span className="font-tabular-ledger-md text-tabular-ledger-md font-bold">94 / 100</span>
</div>
<span className="font-body-sm text-body-sm text-on-surface font-medium">Ambiguity index: Low</span>
<p className="font-label-caps text-label-caps text-on-surface-variant">Milestones contain objective verification triggers suitable for automated oracle consensus.</p>
</div>
</div>

<div className="rounded-xl overflow-hidden shadow-sm relative group bg-surface-container-low">
<img className="w-full h-40 object-cover" data-alt="Modern institutional architectural design office with glass and stainless steel interior, bathed in soft afternoon light, high key corporate aesthetic conveying trust, precision, and security in financial technology." src="https://lh3.googleusercontent.com/aida-public/AB6AXuB9EPtpn5o0gZZ0GuZCyphmydauBGHL_PK6I1nCr4Z6VnA3igmsAx7q-dtqQLZo35vQzo4N5I4yrfNa8nIAue65SZjy4cMFlIroKYocqPjaTM5OooGsv56x6ni6QqBX5xQwNBx137jVeJlgDM-0zwIU2q1K4K55znCDWo653i5A1wsNqwrO2YfzMaWXJtnCn7jKLzeFX94p6ZqHGtiFfKNNmfFlQr12rCiMC8eaV_g" />
<div className="absolute inset-0 bg-primary/20 backdrop-blur-[1px] p-space-md flex flex-col justify-end text-on-primary">
<span className="font-label-caps text-label-caps uppercase tracking-wider text-secondary-fixed">Next Stage</span>
<span className="font-title-sm text-title-sm font-semibold">AI Automated Clause Parsing</span>
</div>
</div>
</div>
</div>

<div className="sticky bottom-0 left-0 right-0 z-30 bg-surface-container-lowest/95 backdrop-blur-md -mx-gutter px-gutter py-space-md shadow-[0_-4px_16px_rgba(0,0,0,0.04)]">
<div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-space-md">

<div className="flex items-center gap-space-md">
<div className="hidden sm:flex items-center gap-space-xs px-2.5 py-1 rounded bg-surface-container text-on-surface-variant font-label-caps text-label-caps">
<span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
<span>Draft Auto-saved 2m ago</span>
</div>
<div className="flex flex-col">
<span className="font-label-caps text-label-caps uppercase text-outline">Total Commitment Value:</span>
<span className="font-tabular-ledger-md text-tabular-ledger-md font-bold text-on-surface">₦850,000 NGN (3,420 XLM)</span>
</div>
</div>

<div className="flex items-center gap-space-sm self-end sm:self-auto">
<button disabled={saving} onClick={() => saveContract(false)} className="h-10 px-space-md bg-surface-container-low hover:bg-surface-container text-on-surface font-title-sm text-title-sm rounded-lg transition-colors font-medium flex items-center gap-space-xs">
<span className="material-symbols-outlined text-[18px]">save</span>
<span>Save Draft</span>
</button>
<button disabled={saving} onClick={() => saveContract(true)} className="h-10 px-space-lg bg-primary-container text-on-primary font-title-sm text-title-sm rounded-lg transition-colors font-semibold flex items-center gap-space-xs shadow-sm hover:bg-primary">
<span>Proceed to AI Agreement Review</span>
<span className="material-symbols-outlined text-[18px]">arrow_forward</span>
</button>
</div>
</div>
</div>
</div></div></main></div>
    </>
  );
}
