"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { connectFreighter, getTestnetXlmBalance, restoreFreighter, WALLET_STORAGE_KEY } from "@/lib/stellar-wallet";

export default function Page() {
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [accountEmail, setAccountEmail] = useState("");
  const [accountPhone, setAccountPhone] = useState("");
  const [walletAddress, setWalletAddress] = useState("");
  const [walletBalance, setWalletBalance] = useState("");
  const [walletMessage, setWalletMessage] = useState("");

  useEffect(() => {
    let active = true;
    fetch("/api/settings")
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Could not load account settings.");
        if (active) { setAccountEmail(data.user?.email || ""); setAccountPhone(data.user?.phone || ""); }
      })
      .catch(() => { if (active) setMessage("Could not load your account email."); });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    let active = true;
    restoreFreighter()
      .then(async (wallet) => {
        if (!active || !wallet) return;
        setWalletAddress(wallet.address);
        try {
          const balance = await getTestnetXlmBalance(wallet.address);
          if (active) setWalletBalance(balance);
        } catch (balanceError) {
          if (active) setWalletMessage(balanceError.message);
        }
      })
      .catch(() => {});
    return () => { active = false; };
  }, []);

  async function handleConnectWallet() {
    setWalletMessage("Connecting to Freighter...");
    try {
      const wallet = await connectFreighter();
      const balance = await getTestnetXlmBalance(wallet.address);
      localStorage.setItem(WALLET_STORAGE_KEY, JSON.stringify(wallet));
      setWalletAddress(wallet.address);
      setWalletBalance(balance);
      setWalletMessage("Connected to Stellar Testnet.");
    } catch (walletError) {
      setWalletMessage(walletError.message || "Could not connect wallet.");
    }
  }

  async function copyWalletAddress() {
    if (!walletAddress) {
      setWalletMessage("Connect Freighter to load your Stellar address.");
      return;
    }
    await navigator.clipboard.writeText(walletAddress);
    setWalletMessage("Stellar address copied.");
  }

  async function saveSettings() {
    setSaving(true);
    setMessage("");
    try {
      const phone = document.getElementById("settings-phone")?.value;
      const gracePeriod = document.getElementById("grace-period")?.value || "5";
      const response = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user: { phone },
          settings: { gracePeriod },
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not save settings.");
      setMessage("Settings saved successfully.");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <aside className="fixed left-0 top-9 h-[calc(100vh-2.25rem)] w-64 bg-surface-container-lowest z-50 flex flex-col justify-between shadow-[0_1px_8px_rgba(0,0,0,0.04)]"><div className="flex flex-col"><div className="h-16 px-gutter flex items-center gap-space-sm bg-surface-container-lowest"><img alt="SettleFlow Brand Logo" className="h-8 w-auto object-contain" src="/settleflow-logo.svg" /><div className="flex flex-col"><span className="font-title-sm text-title-sm text-on-surface tracking-tight leading-none">SettleFlow</span><span className="font-label-caps text-label-caps text-on-surface-variant font-medium mt-1">v2.4 Testnet</span></div></div><div className="px-space-md py-space-sm"><p className="font-label-caps text-label-caps uppercase tracking-wider text-outline px-space-sm mb-space-xs">Operations</p><nav className="space-y-space-xs flex flex-col" data-active-classes="bg-surface-container text-on-surface font-semibold"><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="overview" href="/client-dashboard"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">grid_view</span><span>Overview</span></div></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="contracts" href="/contract-details"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">description</span><span>Contracts</span></div></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="invoices" href="/invoices"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">receipt_long</span><span>Invoices</span></div></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="milestones" href="/milestones"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">flag</span><span>Milestones</span></div></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="payments" href="/payments"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">account_balance_wallet</span><span>Payments</span></div></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="notifications" href="/notifications"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">notifications</span><span>Notifications</span></div><span className="px-space-xs py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-caps text-label-caps">3</span></Link><Link aria-current="page" className="flex items-center justify-between px-space-md py-space-sm rounded-lg transition-colors bg-surface-container text-on-surface font-semibold" data-path="settings" href="/settings"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">settings</span><span>Settings</span></div></Link></nav></div></div><div className="p-space-md space-y-space-sm bg-surface-container-lowest"><div className="p-space-sm rounded-lg bg-surface-container-low flex flex-col gap-space-xs"><div className="flex items-center justify-between"><span className="font-label-caps text-label-caps uppercase text-outline tracking-wider">Stellar Escrow</span><span className="flex h-2 w-2 relative"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span></span></div><div className="flex items-center justify-between font-tabular-ledger-md text-tabular-ledger-md text-on-surface"><span className="truncate font-body-sm text-body-sm text-on-surface-variant">GDK3...4B82</span><span className="font-bold">1,420.50 XLM</span></div></div><div className="grid grid-cols-2 p-1 bg-surface-container-low rounded-lg"><Link className="py-1 text-center font-label-md text-label-md rounded bg-surface-container-lowest text-on-surface shadow-[0_1px_4px_rgba(0,0,0,0.04)] font-medium" href="/client-dashboard">Client View</Link><Link className="py-1 text-center font-label-md text-label-md rounded text-on-surface-variant hover:text-on-surface font-medium transition-colors" href="/provider-dashboard">Provider</Link></div></div></aside><div className="pl-64"><header className="fixed top-9 left-64 right-0 h-16 bg-surface/80 backdrop-blur-xl z-40 flex items-center justify-between px-gutter shadow-[0_1px_8px_rgba(0,0,0,0.04)]"><div className="flex items-center gap-space-md flex-1 max-w-lg"><div className="relative w-full"><span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[18px]">search</span><input className="w-full pl-9 pr-14 py-space-xs h-9 bg-surface-container-low rounded-lg font-body-sm text-body-sm text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest" placeholder="Search contracts, invoices, milestones..." type="text" /><kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 font-label-caps text-label-caps text-outline bg-surface-container-highest px-1.5 py-0.5 rounded">⌘K</kbd></div><div className="hidden xl:flex items-center gap-space-xs px-space-sm py-1 bg-tertiary-fixed text-on-tertiary-fixed rounded-full shrink-0"><span className="material-symbols-outlined text-[14px]">lock</span><span className="font-label-caps text-label-caps font-semibold">Soroban Testnet</span></div></div><div className="flex items-center gap-space-md"><Link className="h-9 px-space-md bg-primary-container text-on-primary font-title-sm text-title-sm rounded-lg flex items-center gap-space-xs shadow-[0_1px_4px_rgba(20,36,58,0.1)] hover:bg-primary transition-colors" href="/create-contract"><span className="material-symbols-outlined text-[18px]">add</span><span>New Contract</span></Link><button className="relative p-space-xs text-on-surface-variant hover:text-on-surface transition-colors rounded-lg hover:bg-surface-container-low"><span className="material-symbols-outlined text-[20px]">notifications</span><span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-error"></span></button><div className="h-6 w-px bg-surface-container-highest"></div><div className="flex items-center gap-space-sm cursor-pointer py-1 px-space-xs rounded-lg hover:bg-surface-container-low transition-colors"><img alt="Profile" className="w-8 h-8 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjPIGOGzGM1efTLRV6d-jxDaJRve0CX68Ive1W3pr-57fvtmz1vG59eik3Ivotd59VqO827wl-_DANhpuvzQOCe4DX_mzWk5DnQpHlQx3j46AXp0D8OBDBUB4dYQaRnkVjZrfGs944UkUeTsyAgcdUDfhUXACcz9Qfu3k4yg4ww5Ni9SG_1EAtfDtD9dahOgvi9ma54bEx9I8ziIrf8Ld5BzjnXiiR3td3FUF8p_c" /><div className="hidden md:flex flex-col text-left"><span className="font-title-sm text-title-sm text-on-surface leading-tight">Amara Okafor</span><span className="font-label-caps text-label-caps text-outline leading-tight">Enterprise Client</span></div><span className="material-symbols-outlined text-outline text-[16px]">expand_more</span></div></div></header><main className="w-full pt-[6.25rem] bg-surface min-h-screen"><div className="w-full px-gutter py-space-lg max-w-[1440px] mx-auto"><div className="flex flex-col w-full pb-24">

<div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-lg">
<div className="space-y-space-xs">
<div className="flex items-center gap-space-sm text-outline font-label-caps text-label-caps uppercase tracking-wider">
<span>Settings &amp; Preferences</span>
<span>/</span>
<span className="text-secondary font-semibold">Institutional Governance</span>
</div>
<h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">Account Settings &amp; Escrow Preferences</h1>
<p className="font-body-md text-body-md text-on-surface-variant max-w-3xl">Manage institutional profile, Stellar wallet connections, payout accounts, and AI audit settings.</p>
</div>
<div className="flex items-center gap-space-sm shrink-0">
<span className="inline-flex items-center gap-1.5 px-space-sm py-1 rounded-full bg-surface-container-high text-on-surface font-label-md text-label-md">
<span className="w-2 h-2 rounded-full bg-secondary"></span>
        Environment: Soroban RPC v21.4
      </span>
<button className="px-space-md py-2 bg-surface-container text-on-surface font-title-sm text-title-sm rounded-lg hover:bg-surface-container-highest transition-colors flex items-center gap-1.5">
<span className="material-symbols-outlined text-[18px]">history</span>
        Audit Log
      </button>
</div>
</div>

<div className="w-full bg-surface-container-low rounded-xl p-1 mb-space-xl overflow-x-auto shadow-sm">
<nav className="flex items-center gap-1 min-w-max">
<button className="px-space-md py-2 rounded-lg bg-surface-container-lowest text-on-surface font-title-sm text-title-sm shadow-sm flex items-center gap-2">
<span className="material-symbols-outlined text-[18px] text-secondary">person</span>
<span>General Profile</span>
</button>
<button className="px-space-md py-2 rounded-lg text-on-surface-variant hover:text-on-surface font-title-sm text-title-sm hover:bg-surface-container transition-colors flex items-center gap-2">
<span className="material-symbols-outlined text-[18px]">token</span>
<span>Stellar &amp; Escrow Wallets</span>
<span className="px-1.5 py-0.2 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-caps text-label-caps">Active</span>
</button>
<button className="px-space-md py-2 rounded-lg text-on-surface-variant hover:text-on-surface font-title-sm text-title-sm hover:bg-surface-container transition-colors flex items-center gap-2">
<span className="material-symbols-outlined text-[18px]">account_balance</span>
<span>Banking &amp; Payout Rails (NGN)</span>
</button>
<button className="px-space-md py-2 rounded-lg text-on-surface-variant hover:text-on-surface font-title-sm text-title-sm hover:bg-surface-container transition-colors flex items-center gap-2">
<span className="material-symbols-outlined text-[18px]">psychology</span>
<span>AI Agreement Auditor Rules</span>
</button>
<button className="px-space-md py-2 rounded-lg text-on-surface-variant hover:text-on-surface font-title-sm text-title-sm hover:bg-surface-container transition-colors flex items-center gap-2">
<span className="material-symbols-outlined text-[18px]">shield</span>
<span>Team &amp; Multisig Roles</span>
</button>
<button className="px-space-md py-2 rounded-lg text-on-surface-variant hover:text-on-surface font-title-sm text-title-sm hover:bg-surface-container transition-colors flex items-center gap-2">
<span className="material-symbols-outlined text-[18px]">terminal</span>
<span>API &amp; Webhooks</span>
</button>
</nav>
</div>

<div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">

<div className="lg:col-span-7 space-y-space-lg">

<section className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm relative overflow-hidden">
<div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 rounded-bl-full pointer-events-none"></div>
<div className="flex items-center justify-between pb-space-md mb-space-md">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-secondary text-[22px]">badge</span>
<h2 className="font-headline-sm text-headline-sm text-on-surface">Institutional Identity</h2>
</div>
<span className="px-2.5 py-1 rounded-full bg-surface-container text-on-surface-variant font-label-caps text-label-caps font-semibold">
            ENTITY ID: SF-9942-NG
          </span>
</div>

<div className="flex flex-col sm:flex-row items-start sm:items-center gap-space-md p-space-md bg-surface-container-low rounded-xl mb-space-lg">
<div className="relative shrink-0">
<img alt="Amara Okafor" className="w-20 h-20 rounded-xl object-cover shadow-sm ring-4 ring-surface-container-lowest" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjPIGOGzGM1efTLRV6d-jxDaJRve0CX68Ive1W3pr-57fvtmz1vG59eik3Ivotd59VqO827wl-_DANhpuvzQOCe4DX_mzWk5DnQpHlQx3j46AXp0D8OBDBUB4dYQaRnkVjZrfGs944UkUeTsyAgcdUDfhUXACcz9Qfu3k4yg4ww5Ni9SG_1EAtfDtD9dahOgvi9ma54bEx9I8ziIrf8Ld5BzjnXiiR3td3FUF8p_c" />
<button className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-primary-container text-on-primary flex items-center justify-center shadow-md hover:bg-primary transition-colors" title="Change Avatar">
<span className="material-symbols-outlined text-[14px]">edit</span>
</button>
</div>
<div className="flex-1 min-w-0 space-y-1">
<div className="flex flex-wrap items-center gap-2">
<h3 className="font-title-md text-title-md text-on-surface truncate">Amara Okafor</h3>
<span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[rgba(22,163,106,0.12)] text-[#16a36a] font-label-caps text-label-caps font-bold">
<span className="w-1.5 h-1.5 rounded-full bg-[#16a36a]"></span>
                Tier 3 Institutional Verified
              </span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant truncate">Enterprise Client · Okafor Capital Partners</p>
<div className="flex items-center gap-space-md text-outline font-label-md text-label-md pt-1">
<span className="flex items-center gap-1">
<span className="material-symbols-outlined text-[14px]">domain</span> Lagos, Nigeria
              </span>
<span className="flex items-center gap-1">
<span className="material-symbols-outlined text-[14px]">verified_user</span> KYB Ref #883921-NG
              </span>
</div>
</div>
</div>

<div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
<div className="space-y-1.5">
<label className="block font-label-md text-label-md text-on-surface-variant font-medium">Work Email Address</label>
<div className="relative">
<span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[18px]">mail</span>
<input id="settings-email" className="w-full pl-9 pr-3 py-2 bg-surface-container-low rounded-lg font-body-sm text-body-sm text-on-surface focus:outline-none focus:bg-surface-container-lowest shadow-sm" type="email" value={accountEmail} readOnly aria-readonly="true" />
</div>
</div>
<div className="space-y-1.5">
<label className="block font-label-md text-label-md text-on-surface-variant font-medium">Designated Phone (2FA Enabled)</label>
<div className="relative">
<span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[18px]">call</span>
<input id="settings-phone" className="w-full pl-9 pr-3 py-2 bg-surface-container-low rounded-lg font-body-sm text-body-sm text-on-surface focus:outline-none focus:bg-surface-container-lowest shadow-sm" type="tel" value={accountPhone} onChange={(event) => setAccountPhone(event.target.value)} />
</div>
</div>
<div className="space-y-1.5">
<label className="block font-label-md text-label-md text-on-surface-variant font-medium">Corporate Registration (RC)</label>
<input className="w-full px-3 py-2 bg-surface-container rounded-lg font-body-sm text-body-sm text-on-surface-variant cursor-not-allowed" readOnly={true} type="text" defaultValue="RC 1893041" />
</div>
<div className="space-y-1.5">
<label className="block font-label-md text-label-md text-on-surface-variant font-medium">Settlement Jurisdiction</label>
<input className="w-full px-3 py-2 bg-surface-container rounded-lg font-body-sm text-body-sm text-on-surface-variant cursor-not-allowed" readOnly={true} type="text" defaultValue="Nigeria (CBN Compliant / NIBSS)" />
</div>
</div>
<div className="mt-space-md p-space-sm bg-surface-container-low rounded-lg flex items-center justify-between">
<div className="flex items-center gap-space-sm">
{message ? <span className="font-body-sm text-body-sm text-secondary" role="status">{message}</span> : null}
<span className="material-symbols-outlined text-[#16a36a] text-[20px]">verified</span>
<div>
<p className="font-title-sm text-title-sm text-on-surface">Institutional KYB Re-certification Valid</p>
<p className="font-body-sm text-body-sm text-on-surface-variant">Next automatic compliance audit scheduled for Dec 14, 2025.</p>
</div>
</div>
<button className="px-3 py-1.5 rounded-lg bg-surface-container-lowest text-on-surface font-label-md text-label-md shadow-sm hover:bg-surface-container transition-colors">
            View Certificate
          </button>
</div>
</section>

<section className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm">
<div className="flex items-center justify-between mb-space-md">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-secondary text-[22px]">payments</span>
<div>
<h2 className="font-headline-sm text-headline-sm text-on-surface">Bank Payout Accounts (NGN Rails)</h2>
<p className="font-body-sm text-body-sm text-on-surface-variant">Linked clearing rails for off-ramping milestone escrows to local currency.</p>
</div>
</div>
<button className="px-space-md py-1.5 bg-primary-container text-on-primary font-title-sm text-title-sm rounded-lg hover:bg-primary transition-colors flex items-center gap-1">
<span className="material-symbols-outlined text-[16px]">add</span>
            Add Account
          </button>
</div>

<div className="p-space-md bg-surface-container-low rounded-xl mb-space-md flex flex-col md:flex-row md:items-center justify-between gap-space-md">
<div className="flex items-start gap-space-md">
<div className="w-12 h-12 rounded-xl bg-surface-container-lowest flex items-center justify-center text-secondary shadow-sm shrink-0">
<span className="material-symbols-outlined text-[26px]">account_balance</span>
</div>
<div className="space-y-1">
<div className="flex items-center gap-2">
<span className="font-title-md text-title-md text-on-surface">Apex Bank Nigeria</span>
<span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-caps text-label-caps font-semibold">PRIMARY DISBURSEMENT</span>
<span className="px-2 py-0.5 rounded-full bg-[rgba(22,163,106,0.12)] text-[#16a36a] font-label-caps text-label-caps font-semibold">NIBSS INSTANT READY</span>
</div>
<p className="font-body-md text-body-md text-on-surface-variant">
                Account ending in <span className="font-tabular-ledger-md text-tabular-ledger-md font-semibold text-on-surface">•••• 8492</span> · Currency: <strong className="text-on-surface">NGN (₦)</strong>
</p>
<p className="font-body-sm text-body-sm text-outline">Beneficiary: Okafor Capital Partners Escrow Settlement Pool</p>
</div>
</div>
<div className="flex items-center gap-space-sm shrink-0">
<button className="px-3 py-1.5 rounded-lg bg-surface-container-lowest text-on-surface font-title-sm text-title-sm hover:bg-surface-container transition-colors shadow-sm">
              Manage
            </button>
<button className="p-1.5 rounded-lg text-outline hover:text-on-surface hover:bg-surface-container transition-colors" title="Settings">
<span className="material-symbols-outlined text-[20px]">more_vert</span>
</button>
</div>
</div>

<div className="p-space-md bg-surface rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-space-md opacity-80 hover:opacity-100 transition-opacity">
<div className="flex items-start gap-space-md">
<div className="w-12 h-12 rounded-xl bg-surface-container-low flex items-center justify-center text-outline shrink-0">
<span className="material-symbols-outlined text-[24px]">account_balance</span>
</div>
<div className="space-y-0.5">
<div className="flex items-center gap-2">
<span className="font-title-sm text-title-sm text-on-surface">First Central Trust · Backup Rails</span>
<span className="px-2 py-0.5 rounded-full bg-surface-container text-on-surface-variant font-label-caps text-label-caps">STANDBY RESERVE</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">Account ending in <span className="font-tabular-ledger-md text-tabular-ledger-md">•••• 1109</span> · Currency: NGN (₦)</p>
</div>
</div>
<button className="text-secondary font-title-sm text-title-sm hover:underline self-start md:self-center">Set as Primary</button>
</div>

<div className="mt-space-md p-space-sm bg-surface-container-high/40 rounded-lg flex items-center justify-between text-body-sm text-on-surface-variant font-body-sm">
<span className="flex items-center gap-1.5">
<span className="material-symbols-outlined text-[16px] text-secondary">currency_exchange</span>
            Live Liquidity Oracle: <strong>1 XLM = ₦ 392.40</strong> (Stellar Anchor NGN Liquidity Pool)
          </span>
<span className="font-label-caps text-label-caps text-outline">Updated 14s ago</span>
</div>
</section>
</div>

<div className="lg:col-span-5 space-y-space-lg">

<section className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm relative overflow-hidden">
<div className="flex items-center justify-between mb-space-md">
<div className="flex items-center gap-space-xs">
<div className="w-7 h-7 rounded-lg bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed">
<span className="material-symbols-outlined text-[18px]">account_balance_wallet</span>
</div>
<h2 className="font-headline-sm text-headline-sm text-on-surface">Stellar Smart Escrow</h2>
</div>
<span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-caps text-label-caps font-semibold">
<span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
            {walletAddress ? "Freighter Connected" : "Wallet Not Connected"}
          </span>
</div>

<div className="p-space-md bg-gradient-to-br from-primary-container to-primary text-on-primary rounded-xl mb-space-md space-y-space-md relative overflow-hidden shadow-md">
<div className="flex justify-between items-start">
<div>
<p className="font-label-caps text-label-caps text-on-primary-container uppercase tracking-wider">Testnet Escrow Balance</p>
<div className="flex items-baseline gap-2 mt-1">
<span className="font-tabular-ledger-lg text-tabular-ledger-lg text-white font-bold">{walletBalance || "--"}</span>
<span className="font-title-sm text-title-sm text-secondary-fixed-dim">XLM</span>
</div>
<p className="font-body-sm text-body-sm text-on-primary-container mt-0.5">≈ ₦ 2,040,480.00 Reserved Collateral</p>
</div>
<div className="px-2 py-1 bg-surface-container-lowest/10 backdrop-blur-md rounded text-right">
<span className="font-label-caps text-label-caps text-secondary-fixed-dim block">NETWORK</span>
<span className="font-title-sm text-title-sm text-white font-medium">Futurenet / Soroban</span>
</div>
</div>

<div className="flex items-center justify-between p-2 rounded-lg bg-black/25 backdrop-blur-sm font-tabular-ledger-md text-tabular-ledger-md">
<div className="flex items-center gap-2 truncate">
<span className="material-symbols-outlined text-[16px] text-secondary-fixed-dim">key</span>
<span className="font-mono text-white text-xs truncate">{walletAddress || "Connect Freighter to show address"}</span>
</div>
<button aria-label="Copy Stellar address" className="p-1 text-on-primary-container hover:text-white transition-colors" onClick={copyWalletAddress} title="Copy Stellar Address" type="button">
<span className="material-symbols-outlined text-[16px]">content_copy</span>
</button>
</div>
</div>

<div className="space-y-space-sm mb-space-md">
<div className="flex items-center justify-between">
<label className="font-label-md text-label-md text-on-surface-variant font-medium">Default Multi-Sig Escrow Policy</label>
<span className="font-label-caps text-label-caps text-secondary font-bold">Soroban Policy v2</span>
</div>
<div className="p-space-sm bg-surface-container-low rounded-lg space-y-space-xs">
<div className="flex items-center justify-between">
<span className="font-title-sm text-title-sm text-on-surface font-semibold">2-of-3 Cryptographic Quorum</span>
<span className="material-symbols-outlined text-secondary text-[20px]">groups</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">
              Releases require 2 signatures: Enterprise Client (You), Provider Agent, or SettleFlow Institutional Arbiter.
            </p>
</div>
</div>
{walletMessage ? <p className="mb-space-sm font-body-sm text-body-sm text-on-surface-variant" role="status">{walletMessage}</p> : null}
<div className="grid grid-cols-2 gap-space-sm pt-space-xs">
<button className="py-2 px-3 rounded-lg bg-surface-container-low text-on-surface font-title-sm text-title-sm hover:bg-surface-container transition-colors flex items-center justify-center gap-1" onClick={handleConnectWallet} type="button">
<span className="material-symbols-outlined text-[16px]">swap_horiz</span>
            {walletAddress ? "Switch Wallet" : "Connect Wallet"}
          </button>
<a className="py-2 px-3 rounded-lg bg-surface-container-low text-on-surface font-title-sm text-title-sm hover:bg-surface-container transition-colors flex items-center justify-center gap-1" href={walletAddress ? `https://stellar.expert/explorer/testnet/account/${walletAddress}` : "https://stellar.expert/explorer/testnet"} rel="noreferrer" target="_blank">
<span className="material-symbols-outlined text-[16px]">open_in_new</span>
            Stellar Expert
          </a>
</div>
</section>

<section className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm relative">
<div className="flex items-center justify-between mb-space-md">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-secondary text-[22px]">smart_toy</span>
<h2 className="font-headline-sm text-headline-sm text-on-surface">AI Review Preferences</h2>
</div>
<span className="px-2 py-0.5 rounded bg-tertiary-fixed text-on-tertiary-fixed font-label-caps text-label-caps font-semibold">
            Claude-3.5 Sonnet Auditing
          </span>
</div>
<div className="space-y-space-md">

<div className="flex items-start justify-between gap-space-md p-space-sm rounded-lg hover:bg-surface-container-low transition-colors">
<div className="space-y-0.5">
<label className="font-title-sm text-title-sm text-on-surface block cursor-pointer" htmlFor="toggle-ambiguity">
                Automatic Clause Ambiguity Detection
              </label>
<p className="font-body-sm text-body-sm text-on-surface-variant">
                Scans inbound scope descriptions for ambiguous acceptance criteria before milestones are locked in smart escrow.
              </p>
</div>
<label className="relative inline-flex items-center cursor-pointer shrink-0 mt-1">
<input defaultChecked={true} className="sr-only peer" id="toggle-ambiguity" type="checkbox" />
<div className="w-11 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-secondary"></div>
</label>
</div>

<div className="flex items-start justify-between gap-space-md p-space-sm rounded-lg bg-surface-container-low/60">
<div className="space-y-0.5">
<div className="flex items-center gap-2">
<span className="font-title-sm text-title-sm text-on-surface font-semibold">Require Human Confirmation</span>
<span className="px-1.5 py-0.2 rounded bg-surface-container-highest text-on-surface-variant font-label-caps text-label-caps">ENFORCED</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">
                Prevents automated programmatic dispatch. All smart contract signings demand authorized WebAuthn hardware token approval.
              </p>
</div>
<label className="relative inline-flex items-center cursor-not-allowed shrink-0 mt-1 opacity-90">
<input defaultChecked={true} className="sr-only peer" disabled={true} type="checkbox" />
<div className="w-11 h-6 bg-secondary rounded-full after:content-[''] after:absolute after:top-[2px] after:left-[22px] after:bg-white after:rounded-full after:h-5 after:w-5"></div>
</label>
</div>

<div className="space-y-1.5 p-space-sm">
<div className="flex items-center justify-between">
<label className="font-label-md text-label-md text-on-surface-variant font-medium">Auto-Dispute Grace Period</label>
<span className="font-body-sm text-body-sm text-on-surface font-semibold">Default Protection</span>
</div>
<div className="relative">
<select id="grace-period" className="w-full px-3 py-2 bg-surface-container-low rounded-lg font-body-sm text-body-sm text-on-surface focus:outline-none focus:bg-surface-container-lowest shadow-sm appearance-none cursor-pointer" defaultValue={"5"}>
<option value="3">3 Business Days</option>
<option value="5">5 Business Days (Recommended for Cross-Border NGN)</option>
<option value="7">7 Business Days</option>
<option value="10">10 Business Days</option>
</select>
<span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-outline pointer-events-none text-[18px]">unfold_more</span>
</div>
<p className="font-body-sm text-body-sm text-outline pt-0.5">
              Window provided after deliverables upload before funds are eligible for automatic algorithmic release.
            </p>
</div>

<div className="p-space-sm rounded-lg bg-surface-container-low flex items-center gap-space-sm">
<span className="material-symbols-outlined text-secondary text-[20px]">verified_user</span>
<div className="flex-1 min-w-0">
<p className="font-label-md text-label-md text-on-surface font-semibold">Soroban Contract Verifier Active</p>
<p className="font-label-caps text-label-caps text-on-surface-variant truncate">Hash: 8fa92...d891 (WASM v1.0.4)</p>
</div>
</div>
</div>
</section>
</div>
</div>

<div className="fixed bottom-0 left-64 right-0 bg-surface-container-lowest/90 backdrop-blur-xl py-space-sm px-gutter shadow-[0_-4px_16px_rgba(0,0,0,0.06)] z-30 flex items-center justify-between">
<div className="flex items-center gap-space-md">
<span className="flex h-2.5 w-2.5 relative">
<span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#16a36a] opacity-75"></span>
<span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#16a36a]"></span>
</span>
<div className="hidden sm:flex flex-col">
<span className="font-title-sm text-title-sm text-on-surface">Unsaved Changes in Escrow Preferences</span>
<span className="font-body-sm text-body-sm text-outline">Modified 5 Business Days grace period &amp; 2FA email contact</span>
</div>
</div>
<div className="flex items-center gap-space-sm">
<button className="px-space-md py-2 rounded-lg bg-surface-container text-on-surface font-title-sm text-title-sm hover:bg-surface-container-highest transition-colors">
        Discard Changes
      </button>
<button disabled={saving} onClick={saveSettings} className="px-space-lg py-2 rounded-lg bg-primary-container text-on-primary disabled:opacity-60 font-title-sm text-title-sm hover:bg-primary transition-all shadow-md flex items-center gap-2" id="save-btn" type="button">
<span className="material-symbols-outlined text-[18px]">check</span>
<span>Save Changes</span>
</button>
</div>
</div>


</div></div></main></div>
    </>
  );
}
