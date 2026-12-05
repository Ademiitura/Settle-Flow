"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Page() {
  const router = useRouter();
  const [revisionOpen, setRevisionOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [milestoneId, setMilestoneId] = useState(null);
  const [milestoneLoading, setMilestoneLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch("/api/contracts")
      .then((response) => {
        if (!response.ok) throw new Error("Unable to load your agreements.");
        return response.json();
      })
      .then((contracts) => {
        if (!active || !Array.isArray(contracts)) return;
        const contract = contracts.find((item) =>
          (item.milestones || []).some((milestone) =>
            typeof milestone.name === "string" && milestone.name.toLowerCase().includes("design delivery"),
          ),
        );
        const milestone = contract?.milestones?.find((item) =>
          typeof item.name === "string" && item.name.toLowerCase().includes("design delivery"),
        );
        if (milestone) setMilestoneId(milestone.id);
      })
      .catch(() => {
        if (active) setStatusMessage("Unable to load the agreement milestone. Please refresh and try again.");
      })
      .finally(() => {
        if (active) setMilestoneLoading(false);
      });
    return () => { active = false; };
  }, []);

  async function milestoneAction(action, feedback = "") {
    if (!milestoneId) {
      setStatusMessage("No matching Design Delivery milestone was found for your account.");
      return;
    }
    setBusy(true);
    setStatusMessage("");
    try {
      const response = await fetch(`/api/milestones/${encodeURIComponent(milestoneId)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, feedback }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Milestone action failed.");
      setStatusMessage("Demo milestone action saved locally; no Stellar transaction was submitted.");
      if (action !== "revision") router.push("/payments");
    } catch (error) {
      setStatusMessage(error.message);
    } finally {
      setBusy(false);
      setRevisionOpen(false);
    }
  }

  return (
    <>
      <aside className="fixed left-0 top-9 h-[calc(100vh-36px)] w-64 bg-surface-container-lowest z-50 flex flex-col justify-between shadow-[0_1px_8px_rgba(0,0,0,0.04)]"><div className="flex flex-col"><div className="h-16 px-gutter flex items-center gap-space-sm bg-surface-container-lowest"><img alt="SettleFlow Brand Logo" className="h-8 w-auto object-contain" src="/settleflow-logo.svg" /><div className="flex flex-col"><span className="font-title-sm text-title-sm text-on-surface tracking-tight leading-none">SettleFlow</span><span className="font-label-caps text-label-caps text-on-surface-variant font-medium mt-1">v2.4 Testnet</span></div></div><div className="px-space-md py-space-sm"><p className="font-label-caps text-label-caps uppercase tracking-wider text-outline px-space-sm mb-space-xs">Operations</p><nav className="space-y-space-xs flex flex-col" data-active-classes="bg-surface-container text-on-surface font-semibold"><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="overview" href="/client-dashboard"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">grid_view</span><span>Overview</span></div></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="contracts" href="/contract-details"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">description</span><span>Contracts</span></div></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="invoices" href="/invoices"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">receipt_long</span><span>Invoices</span></div></Link><Link aria-current="page" className="flex items-center justify-between px-space-md py-space-sm rounded-lg transition-colors bg-surface-container text-on-surface font-semibold" data-path="milestones" href="/milestones"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">flag</span><span>Milestones</span></div></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="payments" href="/payments"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">account_balance_wallet</span><span>Payments</span></div></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="notifications" href="/notifications"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">notifications</span><span>Notifications</span></div><span className="px-space-xs py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-caps text-label-caps">3</span></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="settings" href="/settings"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">settings</span><span>Settings</span></div></Link></nav></div></div><div className="p-space-md space-y-space-sm bg-surface-container-lowest"><div className="p-space-sm rounded-lg bg-surface-container-low flex flex-col gap-space-xs"><div className="flex items-center justify-between"><span className="font-label-caps text-label-caps uppercase text-outline tracking-wider">Stellar Escrow</span><span className="flex h-2 w-2 relative"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span></span></div><div className="flex items-center justify-between font-tabular-ledger-md text-tabular-ledger-md text-on-surface"><span className="truncate font-body-sm text-body-sm text-on-surface-variant">GDK3...4B82</span><span className="font-bold">1,420.50 XLM</span></div></div><div className="grid grid-cols-2 p-1 bg-surface-container-low rounded-lg"><Link className="py-1 text-center font-label-md text-label-md rounded bg-surface-container-lowest text-on-surface shadow-[0_1px_4px_rgba(0,0,0,0.04)] font-medium" href="/client-dashboard">Client View</Link><Link className="py-1 text-center font-label-md text-label-md rounded text-on-surface-variant hover:text-on-surface font-medium transition-colors" href="/provider-dashboard">Provider</Link></div></div></aside><div className="pl-64"><header className="fixed top-9 left-64 right-0 h-16 bg-surface/80 backdrop-blur-xl z-40 flex items-center justify-between px-gutter shadow-[0_1px_8px_rgba(0,0,0,0.04)]"><div className="flex items-center gap-space-md flex-1 max-w-lg"><div className="relative w-full"><span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[18px]">search</span><input className="w-full pl-9 pr-14 py-space-xs h-9 bg-surface-container-low rounded-lg font-body-sm text-body-sm text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest" placeholder="Search contracts, invoices, milestones..." type="text" /><kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 font-label-caps text-label-caps text-outline bg-surface-container-highest px-1.5 py-0.5 rounded">⌘K</kbd></div><div className="hidden xl:flex items-center gap-space-xs px-space-sm py-1 bg-tertiary-fixed text-on-tertiary-fixed rounded-full shrink-0"><span className="material-symbols-outlined text-[14px]">lock</span><span className="font-label-caps text-label-caps font-semibold">Soroban Testnet</span></div></div><div className="flex items-center gap-space-md"><Link className="h-9 px-space-md bg-primary-container text-on-primary font-title-sm text-title-sm rounded-lg flex items-center gap-space-xs shadow-[0_1px_4px_rgba(20,36,58,0.1)] hover:bg-primary transition-colors" href="/create-contract"><span className="material-symbols-outlined text-[18px]">add</span><span>New Contract</span></Link><button className="relative p-space-xs text-on-surface-variant hover:text-on-surface transition-colors rounded-lg hover:bg-surface-container-low"><span className="material-symbols-outlined text-[20px]">notifications</span><span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-error"></span></button><div className="h-6 w-px bg-surface-container-highest"></div><div className="flex items-center gap-space-sm cursor-pointer py-1 px-space-xs rounded-lg hover:bg-surface-container-low transition-colors"><img alt="Profile" className="w-8 h-8 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjPIGOGzGM1efTLRV6d-jxDaJRve0CX68Ive1W3pr-57fvtmz1vG59eik3Ivotd59VqO827wl-_DANhpuvzQOCe4DX_mzWk5DnQpHlQx3j46AXp0D8OBDBUB4dYQaRnkVjZrfGs944UkUeTsyAgcdUDfhUXACcz9Qfu3k4yg4ww5Ni9SG_1EAtfDtD9dahOgvi9ma54bEx9I8ziIrf8Ld5BzjnXiiR3td3FUF8p_c" /><div className="hidden md:flex flex-col text-left"><span className="font-title-sm text-title-sm text-on-surface leading-tight">Amara Okafor</span><span className="font-label-caps text-label-caps text-outline leading-tight">Enterprise Client</span></div><span className="material-symbols-outlined text-outline text-[16px]">expand_more</span></div></div></header><main className="w-full pt-16 bg-surface min-h-screen"><div className="w-full px-gutter py-space-lg max-w-[1440px] mx-auto"><div className="flex flex-col w-full space-y-space-lg pb-space-xl">

<div className="flex flex-col xl:flex-row xl:items-center justify-between gap-space-md bg-surface-container-lowest p-space-lg rounded-xl shadow-sm">
<div className="flex flex-col gap-space-xs">
<div className="flex flex-wrap items-center gap-space-xs font-label-caps text-label-caps text-on-surface-variant">
<span className="hover:text-on-surface transition-colors cursor-pointer">Contracts</span>
<span className="material-symbols-outlined text-[12px] text-outline">chevron_right</span>
<span className="text-on-surface font-semibold">Website Development (CTR-8924)</span>
<span className="material-symbols-outlined text-[12px] text-outline">chevron_right</span>
<span className="text-secondary font-semibold">Milestone 2</span>
</div>
<div className="flex items-center gap-space-sm mt-1">
<h1 className="font-headline-md text-headline-md text-on-surface tracking-tight">Milestone 2: Design Delivery &amp; Figma Specs</h1>
<span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-surface-container-high text-secondary font-label-caps text-label-caps font-semibold">
<span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse"></span>
          In Review
        </span>
</div>
<div className="flex flex-wrap items-center gap-x-space-md gap-y-1 font-body-sm text-body-sm text-on-surface-variant mt-1">
<div className="flex items-center gap-1.5">
<span className="material-symbols-outlined text-[16px] text-outline">domain</span>
<span>Counterparty: <strong className="text-on-surface font-title-sm text-title-sm">Kenechukwu Studio</strong></span>
</div>
<span className="text-surface-container-highest">•</span>
<div className="flex items-center gap-1.5">
<span className="material-symbols-outlined text-[16px] text-outline">account_balance_wallet</span>
<span>Escrow Locked: <strong className="text-on-surface font-tabular-ledger-md text-tabular-ledger-md">₦255,000</strong> <span className="text-outline font-label-caps text-label-caps">(1,020 XLM Testnet)</span></span>
</div>
<span className="text-surface-container-highest">•</span>
<div className="flex items-center gap-1 text-on-tertiary-fixed-variant bg-tertiary-fixed px-2 py-0.5 rounded-full">
<span className="material-symbols-outlined text-[13px]">lock</span>
<span className="font-label-caps text-label-caps">Soroban Vault: #0x9F4C...B821</span>
</div>
</div>
</div>

<div className="flex items-center gap-space-md p-space-md rounded-xl bg-surface-container-low shrink-0 self-start xl:self-center">
<div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-secondary">
<span className="material-symbols-outlined text-[22px]">timer</span>
</div>
<div className="flex flex-col">
<div className="flex items-center gap-1 text-on-surface font-tabular-ledger-md text-tabular-ledger-md font-semibold tracking-tight">
<span className="bg-surface-container-lowest px-1.5 py-0.5 rounded shadow-sm" id="countdown-hours">43</span>
<span>h</span>
<span className="bg-surface-container-lowest px-1.5 py-0.5 rounded shadow-sm" id="countdown-mins">15</span>
<span>m</span>
<span className="bg-surface-container-lowest px-1.5 py-0.5 rounded shadow-sm text-secondary" id="countdown-secs">42</span>
<span>s</span>
</div>
<span className="font-label-caps text-label-caps text-outline uppercase tracking-wider mt-0.5">Until Auto-Settlement</span>
</div>
</div>
</div>

<div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm">
<div className="grid grid-cols-1 md:grid-cols-3 gap-space-md relative">

<div className="flex items-start gap-space-md p-space-md rounded-xl bg-surface-container-low">
<div className="w-8 h-8 rounded-full bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-[18px]">done</span>
</div>
<div className="flex flex-col">
<div className="flex items-center justify-between">
<span className="font-label-caps text-label-caps uppercase text-outline tracking-wider">Milestone 1</span>
<span className="font-label-caps text-label-caps text-secondary font-semibold">Settled</span>
</div>
<span className="font-title-sm text-title-sm text-on-surface mt-0.5">Wireframes &amp; System Arch</span>
<span className="font-tabular-ledger-md text-tabular-ledger-md text-outline mt-1">₦180,000 • Released Nov 12</span>
</div>
</div>

<div className="flex items-start gap-space-md p-space-md rounded-xl bg-secondary/5 relative overflow-hidden">
<div className="absolute left-0 top-0 bottom-0 w-1 bg-secondary"></div>
<div className="w-8 h-8 rounded-full bg-secondary text-on-secondary flex items-center justify-center shrink-0 shadow-sm">
<span className="material-symbols-outlined text-[18px]">visibility</span>
</div>
<div className="flex flex-col">
<div className="flex items-center justify-between">
<span className="font-label-caps text-label-caps uppercase text-secondary font-semibold tracking-wider">Milestone 2 (Current)</span>
<span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-caps text-label-caps font-bold">Action Needed</span>
</div>
<span className="font-title-sm text-title-sm text-on-surface mt-0.5">Figma Delivery &amp; Specs</span>
<span className="font-tabular-ledger-md text-tabular-ledger-md text-on-surface font-semibold mt-1">₦255,000 • 1,020 XLM</span>
</div>
</div>

<div className="flex items-start gap-space-md p-space-md rounded-xl bg-surface-container-low opacity-75">
<div className="w-8 h-8 rounded-full bg-surface-container-highest text-outline flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-[18px]">lock</span>
</div>
<div className="flex flex-col">
<div className="flex items-center justify-between">
<span className="font-label-caps text-label-caps uppercase text-outline tracking-wider">Milestone 3</span>
<span className="font-label-caps text-label-caps text-outline">Pending</span>
</div>
<span className="font-title-sm text-title-sm text-on-surface mt-0.5">Production Build &amp; Stellar Go-Live</span>
<span className="font-tabular-ledger-md text-tabular-ledger-md text-outline mt-1">₦420,000 • In Escrow Vault</span>
</div>
</div>
</div>
</div>

<div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">

<div className="lg:col-span-8 flex flex-col space-y-space-lg">

<div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm relative overflow-hidden">
<div className="flex items-start gap-space-md">
<div className="w-10 h-10 rounded-xl bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-[22px]">smart_toy</span>
</div>
<div className="flex flex-col flex-1">
<div className="flex flex-wrap items-center justify-between gap-space-xs">
<div className="flex items-center gap-space-sm">
<span className="font-title-md text-title-md text-on-surface">Automated AI Pre-Verification Check</span>
<span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-caps text-label-caps font-semibold">100% Scope Match</span>
</div>
<span className="font-label-caps text-label-caps text-outline bg-surface-container-low px-2 py-0.5 rounded">Human review required</span>
</div>
<p className="font-body-md text-body-md text-on-surface-variant mt-1">
              Automated Asset Sanity Check: <strong className="text-on-surface">Passed</strong>. Computer vision audit verified that all 42 submitted Figma frames match the wireframes defined in Schedule B of the signed agreement.
            </p>
<div className="grid grid-cols-3 gap-space-sm mt-space-md pt-space-sm">
<div className="bg-surface-container-low p-space-sm rounded-lg flex flex-col">
<span className="font-label-caps text-label-caps uppercase text-outline">Frames Scanned</span>
<span className="font-tabular-ledger-md text-tabular-ledger-md text-on-surface font-semibold mt-0.5">42 / 42 Complete</span>
</div>
<div className="bg-surface-container-low p-space-sm rounded-lg flex flex-col">
<span className="font-label-caps text-label-caps uppercase text-outline">Token Spec Integrity</span>
<span className="font-tabular-ledger-md text-tabular-ledger-md text-on-surface font-semibold mt-0.5">Zero Schema Errors</span>
</div>
<div className="bg-surface-container-low p-space-sm rounded-lg flex flex-col">
<span className="font-label-caps text-label-caps uppercase text-outline">Stellar Contract Hash</span>
<span className="font-tabular-ledger-md text-tabular-ledger-md text-on-surface font-semibold mt-0.5">Match Confirmed</span>
</div>
</div>
</div>
</div>
</div>

<div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm flex flex-col space-y-space-md">
<div className="flex items-center justify-between">
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-secondary text-[22px]">folder_open</span>
<h2 className="font-headline-sm text-headline-sm text-on-surface">Submitted Deliverables (3)</h2>
</div>
<span className="font-label-caps text-label-caps text-outline">Submitted 4 hours ago by Kenechukwu</span>
</div>

<div className="rounded-xl bg-surface-container-low p-space-md flex flex-col space-y-space-sm transition-all hover:bg-surface-container">
<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm">
<div className="flex items-center gap-space-sm">
<div className="w-10 h-10 rounded-lg bg-surface-container-lowest flex items-center justify-center text-secondary shadow-sm">
<span className="material-symbols-outlined text-[22px]">design_services</span>
</div>
<div className="flex flex-col">
<div className="flex items-center gap-space-xs">
<span className="font-title-sm text-title-sm text-on-surface font-semibold">Deliverable 1: Figma Prototype v2.4</span>
<span className="px-2 py-0.2 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-caps text-label-caps">Figma Embedded</span>
</div>
<span className="font-body-sm text-body-sm text-on-surface-variant">42 production-ready artboards, desktop &amp; mobile variants, micro-interaction states</span>
</div>
</div>
<a className="h-9 px-space-md bg-surface-container-lowest hover:bg-surface-container-high text-on-surface font-title-sm text-title-sm rounded-lg flex items-center gap-1.5 shadow-sm transition-colors self-start sm:self-auto" href="https://figma.com" target="_blank">
<span>Open in Figma</span>
<span className="material-symbols-outlined text-[16px]">open_in_new</span>
</a>
</div>

<div className="relative w-full h-56 rounded-lg overflow-hidden shadow-sm mt-space-xs group">
<img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" data-alt="High fidelity user interface design workspace showing dark and light mode web application frames neatly organized into rows inside Figma with vibrant indigo and royal blue dashboard widgets, glowing analytics curves, financial ledger typography, and interactive component specs." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAspu8pB83TxvgkTFaa-Rln2tDrofqIogi-RQkogYQMxDfKf9_h3hsquY0yTlrbsiz8k09XLLul8j8K07H9mWKwlLZYRHqtZny3OPeszdY_Zb6dU8RwAM9TWlmx92u8nmGHH33u-UnRqkAykkNr7KhDAtH73y9sUGOe3rXZk2x9XL2SoJfLvUepT8gGFk1P0oraOFbqETYFKI8ZIDgUCf-paMZszFJJrCQUYEatqGs" />
<div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent flex items-end p-space-md justify-between">
<div className="flex flex-col text-on-primary">
<span className="font-label-caps text-label-caps tracking-wider uppercase opacity-80">Interactive Canvas Snapshot</span>
<span className="font-title-sm text-title-sm">SettleFlow v2.4 Design Systems &amp; Token Specs</span>
</div>
<button className="px-3 py-1.5 bg-surface-container-lowest/90 backdrop-blur text-on-surface rounded-lg font-title-sm text-title-sm flex items-center gap-1 shadow-sm hover:bg-surface-container-lowest transition-colors">
<span className="material-symbols-outlined text-[16px]">zoom_in</span>
<span>Inspect Frames</span>
</button>
</div>
</div>
</div>

<div className="rounded-xl bg-surface-container-low p-space-md flex flex-col sm:flex-row sm:items-center justify-between gap-space-md hover:bg-surface-container transition-all">
<div className="flex items-center gap-space-sm">
<div className="w-10 h-10 rounded-lg bg-surface-container-lowest flex items-center justify-center text-on-surface shadow-sm">
<span className="material-symbols-outlined text-[22px]">inventory_2</span>
</div>
<div className="flex flex-col">
<div className="flex items-center gap-space-xs">
<span className="font-title-sm text-title-sm text-on-surface font-semibold">Deliverable 2: Tailwind Design Tokens &amp; Asset Bundle</span>
<span className="px-2 py-0.2 rounded-full bg-surface-container-highest text-on-surface-variant font-label-caps text-label-caps">ZIP Archive</span>
</div>
<div className="flex items-center gap-space-sm font-body-sm text-body-sm text-on-surface-variant mt-0.5">
<span>14.2 MB</span>
<span>•</span>
<span className="font-tabular-ledger-md text-tabular-ledger-md text-outline truncate max-w-xs">SHA-256: 8f4e22...c10b</span>
<span className="text-secondary font-label-caps text-label-caps font-bold">Verified</span>
</div>
</div>
</div>
<button className="h-9 px-space-md bg-surface-container-lowest hover:bg-surface-container-high text-on-surface font-title-sm text-title-sm rounded-lg flex items-center gap-1.5 shadow-sm transition-colors shrink-0 self-start sm:self-auto">
<span className="material-symbols-outlined text-[18px]">download</span>
<span>Download ZIP</span>
</button>
</div>

<div className="rounded-xl bg-surface-container-low p-space-md flex flex-col space-y-space-xs">
<div className="flex items-center justify-between">
<div className="flex items-center gap-space-sm">
<div className="w-10 h-10 rounded-lg bg-surface-container-lowest flex items-center justify-center text-on-surface shadow-sm">
<span className="material-symbols-outlined text-[22px]">notes</span>
</div>
<span className="font-title-sm text-title-sm text-on-surface font-semibold">Deliverable 3: Provider Work Log &amp; Notes</span>
</div>
<span className="font-label-caps text-label-caps text-outline">Kenechukwu Studio</span>
</div>
<div className="p-space-sm bg-surface-container-lowest rounded-lg mt-space-xs">
<p className="font-body-md text-body-md text-on-surface italic">
              &quot;Completed all core flows, client feedback integrated, high-contrast states validated. Added 6 micro-animation specs for Soroban escrow release confirmations. Exported all SVG icons and mapped standard tokens to the tailwind.config.&quot;
            </p>
</div>
</div>
</div>

<div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm flex flex-col space-y-space-md">
<div className="flex items-center justify-between">
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-secondary text-[22px]">forum</span>
<h2 className="font-headline-sm text-headline-sm text-on-surface">Feedback &amp; Verification Log</h2>
</div>
<span className="font-label-caps text-label-caps text-outline">3 Messages</span>
</div>
<div className="space-y-space-md">

<div className="flex items-start gap-space-sm">
<img className="w-8 h-8 rounded-full object-cover shrink-0 mt-0.5" data-alt="Close up professional portrait of Amara Okafor, an African female fintech executive wearing a minimalist navy blazer against an architectural office background with soft neutral light." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBj-L-cNMZKScTE_Kx5ffC3PmKvso5X5GHJNBuo5yzsBLJv40Bg5QgMdkZsvu0oyOqx-4CaAxAbCxy5mN_bJHEn8laBPQtXDjIGl72T34vOkZtQW_NDCQ9QECyCSlnIfLsoIINHNZmmSlK31UhFlxteY59dlkwtfbs1tkpJXwlJbJe2iKNrIVjlw7HW13eDmWp9VcQO7X9KrTq6BE77GQH7fMCUvJBLeqsnUh5imec" />
<div className="flex flex-col flex-1 bg-surface-container-low p-space-md rounded-xl">
<div className="flex items-center justify-between">
<div className="flex items-center gap-space-xs">
<span className="font-title-sm text-title-sm text-on-surface font-semibold">Amara Okafor</span>
<span className="font-label-caps text-label-caps text-outline bg-surface-container-highest px-1.5 py-0.2 rounded">Client</span>
</div>
<span className="font-label-caps text-label-caps text-outline">Yesterday at 14:20</span>
</div>
<p className="font-body-md text-body-md text-on-surface-variant mt-1">
                Please make sure the XLM transaction hash verification pill in Deliverable 1 uses the <code>tabular-ledger-md</code> font spec so figures line up accurately against testnet block explorers.
              </p>
</div>
</div>

<div className="flex items-start gap-space-sm">
<img className="w-8 h-8 rounded-full object-cover shrink-0 mt-0.5" data-alt="Professional studio portrait of an African male senior product designer with modern spectacles and clean dark attire in a warm, dimly lit creative tech studio." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDGYoMnoa6PFQI6nLQVZqy-lMwbMTD0TSGx9daXoACFhwUkCfnjWavdbhBD9U9uX0Fvjm51kFOnC2A1wY3sC3UwfXOfDG59MJNvnPOzhWkb1yeZ1Mh7kN8RP0GNyOdqodO7WBch5tVGgOqdBHw60B0sFa1g0DGiqBkfaVnJz44QobWH68lBDfhNpro--PU6taDXblBZmOcOrbiNQfH1usjmI5Cej6XWfHnOIrS1kGE" />
<div className="flex flex-col flex-1 bg-surface-container p-space-md rounded-xl">
<div className="flex items-center justify-between">
<div className="flex items-center gap-space-xs">
<span className="font-title-sm text-title-sm text-on-surface font-semibold">Kenechukwu Studio</span>
<span className="font-label-caps text-label-caps text-secondary font-semibold bg-secondary-fixed px-1.5 py-0.2 rounded">Provider</span>
</div>
<span className="font-label-caps text-label-caps text-outline">Yesterday at 18:05</span>
</div>
<p className="font-body-md text-body-md text-on-surface mt-1">
                Updated in frame 18 and synced to the token bundle! Tabular formatting is locked in. Let us know if you need anything else before approving payout.
              </p>
</div>
</div>
</div>

<div className="pt-space-sm">
<div className="relative">
<textarea className="w-full p-space-sm bg-surface-container-low rounded-xl font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container resize-none" placeholder="Write a note or query on this milestone submission..." rows="2"></textarea>
<div className="flex justify-between items-center mt-space-xs">
<div className="flex items-center gap-space-xs text-outline">
<button className="p-1 hover:text-on-surface transition-colors rounded"><span className="material-symbols-outlined text-[18px]">attach_file</span></button>
<button className="p-1 hover:text-on-surface transition-colors rounded"><span className="material-symbols-outlined text-[18px]">image</span></button>
</div>
<button className="h-8 px-space-md bg-surface-container-highest hover:bg-surface-container-high text-on-surface font-title-sm text-title-sm rounded-lg transition-colors">
                Send Note
              </button>
</div>
</div>
</div>
</div>
</div>

<div className="lg:col-span-4 flex flex-col space-y-space-lg sticky top-20">

<div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-md flex flex-col space-y-space-md">
<div className="flex items-center justify-between">
<span className="font-label-caps text-label-caps uppercase text-outline tracking-wider font-semibold">Settlement Console</span>
<div className="flex items-center gap-1 text-secondary font-label-caps text-label-caps">
<span className="material-symbols-outlined text-[14px]">verified_user</span>
<span>Soroban Guard</span>
</div>
</div>

<div className="p-space-md rounded-xl bg-surface-container-low flex flex-col gap-1">
<span className="font-label-caps text-label-caps text-outline uppercase">Milestone Payout Allocation</span>
<div className="flex items-baseline gap-space-xs">
<span className="font-display-hero text-display-hero text-on-surface font-bold tracking-tight">₦255,000</span>
<span className="font-title-sm text-title-sm text-on-surface-variant font-medium">NGN</span>
</div>
<div className="flex items-center justify-between text-body-sm font-body-sm text-outline pt-space-xs">
<span>Stellar Liquidity</span>
<span className="font-tabular-ledger-md text-tabular-ledger-md text-on-surface font-semibold">1,020.00 XLM</span>
</div>
<div className="flex items-center justify-between text-body-sm font-body-sm text-outline">
<span>Network Gas Fee</span>
<span className="font-tabular-ledger-md text-tabular-ledger-md text-secondary">0.00001 XLM (Covered)</span>
</div>
</div>

<div className="p-space-sm rounded-lg bg-tertiary-fixed flex items-center justify-between text-on-tertiary-fixed font-label-caps text-label-caps">
<div className="flex items-center gap-1.5">
<span className="material-symbols-outlined text-[16px]">token</span>
<span>Contract State: Escrow Ready</span>
</div>
<span className="font-mono text-[10px]">AUTH_SIGNED</span>
</div>

<div className="flex flex-col space-y-space-sm pt-space-xs">
{milestoneLoading && <p className="text-body-sm text-outline" role="status">Loading your milestone…</p>}
{!milestoneLoading && !milestoneId && <p className="text-body-sm text-error" role="status">No Design Delivery milestone was found in your account agreements. Actions are disabled.</p>}

<button disabled={busy || milestoneLoading || !milestoneId} onClick={() => milestoneAction("approve")} className="w-full py-3 px-space-md bg-secondary hover:bg-secondary/90 disabled:opacity-60 text-on-secondary font-title-md text-title-md rounded-xl flex items-center justify-center gap-space-xs shadow-md transition-all active:scale-[0.99]" id="btn-approve" type="button">
<span className="material-symbols-outlined text-[20px]">check_circle</span>
<span>Approve &amp; Release ₦255,000</span>
</button>

<button disabled={busy || milestoneLoading || !milestoneId} onClick={() => setRevisionOpen(true)} className="w-full py-2.5 px-space-md bg-surface-container-low hover:bg-surface-container text-on-surface font-title-sm text-title-sm rounded-xl flex items-center justify-center gap-space-xs transition-colors" id="btn-revision" type="button">
<span className="material-symbols-outlined text-[18px]">edit_note</span>
<span>Request Revisions</span>
</button>

<button disabled={busy || milestoneLoading || !milestoneId} onClick={() => milestoneAction("dispute")} className="w-full py-2 px-space-md text-error hover:bg-error-container/20 font-label-md text-label-md rounded-xl flex items-center justify-center gap-1 transition-colors" type="button">
<span className="material-symbols-outlined text-[16px]">gavel</span>
<span>Raise Dispute to Mediation</span>
</button>
</div>
<p className="font-body-sm text-body-sm text-outline text-center leading-tight pt-space-xs">
          Milestone release is unavailable until the Soroban escrow contract is deployed and configured. No funds are transferred from this demo.
        </p>
</div>

<div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col space-y-space-sm">
<span className="font-label-caps text-label-caps uppercase text-outline tracking-wider font-semibold">Authorized Parties</span>
<div className="flex items-center justify-between text-body-sm font-body-sm">
<div className="flex items-center gap-2">
<span className="w-2 h-2 rounded-full bg-secondary"></span>
<span className="text-on-surface font-medium">Amara Okafor</span>
</div>
<span className="text-outline font-label-caps text-label-caps">Client Signer</span>
</div>
<div className="flex items-center justify-between text-body-sm font-body-sm">
<div className="flex items-center gap-2">
<span className="w-2 h-2 rounded-full bg-secondary"></span>
<span className="text-on-surface font-medium">Kenechukwu Studio</span>
</div>
<span className="text-outline font-label-caps text-label-caps">Payee Signer</span>
</div>
<div className="flex items-center justify-between text-body-sm font-body-sm">
<div className="flex items-center gap-2">
<span className="w-2 h-2 rounded-full bg-surface-container-highest"></span>
<span className="text-outline">SettleFlow Protocol</span>
</div>
<span className="text-outline font-label-caps text-label-caps">Automated Arbiter</span>
</div>
</div>
</div>
</div>

<div className={`fixed inset-0 z-50 bg-primary/40 backdrop-blur-sm ${revisionOpen ? "flex" : "hidden"} items-center justify-center p-space-md`} id="revision-modal">
<div className="bg-surface-container-lowest w-full max-w-lg rounded-xl shadow-xl p-space-lg flex flex-col space-y-space-md">
<div className="flex items-center justify-between">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-secondary text-[22px]">rate_review</span>
<h3 className="font-headline-sm text-headline-sm text-on-surface">Request Milestone Revisions</h3>
</div>
<button onClick={() => setRevisionOpen(false)} className="p-1 rounded-lg text-outline hover:text-on-surface hover:bg-surface-container-low transition-colors" type="button">
<span className="material-symbols-outlined text-[20px]">close</span>
</button>
</div>
<p className="font-body-md text-body-md text-on-surface-variant">
        Specify what needs adjustment before funds are unlocked. The auto-approval timer will pause until updated assets are submitted.
      </p>
<div className="space-y-space-sm">
<label className="font-title-sm text-title-sm text-on-surface block">Revision Category</label>
<select className="w-full p-2.5 bg-surface-container-low rounded-lg font-body-md text-body-md text-on-surface focus:outline-none focus:bg-surface-container">
<option>Design Spec Alignment (Figma)</option>
<option>Token Architecture or Asset Completeness</option>
<option>Contract Scope Discrepancy</option>
<option>Responsive Breakpoints &amp; Accessibility</option>
</select>
</div>
<div className="space-y-space-sm">
<label className="font-title-sm text-title-sm text-on-surface block">Specific Feedback Details</label>
<textarea id="revision-feedback" className="w-full p-space-sm bg-surface-container-low rounded-lg font-body-md text-body-md text-on-surface focus:outline-none focus:bg-surface-container resize-none" placeholder="Detail the frames or assets requiring revision..." rows="4"></textarea>
</div>
<div className="flex items-center justify-end gap-space-sm pt-space-xs">
<button onClick={() => setRevisionOpen(false)} className="px-space-md py-2 rounded-lg text-on-surface font-title-sm text-title-sm hover:bg-surface-container-low transition-colors" type="button">Cancel</button>
<button disabled={busy || milestoneLoading || !milestoneId} onClick={() => milestoneAction("revision", document.getElementById("revision-feedback")?.value || "")} className="px-space-md py-2 rounded-lg bg-primary-container text-on-primary font-title-sm text-title-sm hover:bg-primary transition-colors" type="button">Submit Revisions &amp; Pause Timer</button>
</div>
</div>
</div>

<div className="fixed bottom-6 right-6 z-50 bg-surface-container-lowest p-space-md rounded-xl shadow-xl hidden items-center gap-space-md max-w-md animate-bounce" id="success-banner">
<div className="w-10 h-10 rounded-full bg-secondary text-on-secondary flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-[20px]">check</span>
</div>
<div className="flex flex-col">
<span className="font-title-sm text-title-sm text-on-surface font-semibold">Settlement Dispatched!</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">₦255,000 (1,020 XLM) successfully unlocked to Kenechukwu Studio. Tx: #0x92f...a12</span>
</div>
</div>
</div>
</div></main></div>
    </>
  );
}
