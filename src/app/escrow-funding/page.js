"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { connectFreighter, getTestnetXlmBalance, restoreFreighter, WALLET_STORAGE_KEY } from "@/lib/stellar-wallet";

export default function Page() {
  const [connecting, setConnecting] = useState(false);
  const [walletAddress, setWalletAddress] = useState("");
  const [walletBalance, setWalletBalance] = useState("");
  const [walletMessage, setWalletMessage] = useState("");
  const [error, setError] = useState("");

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
          if (active) setError(balanceError.message);
        }
      })
      .catch(() => {});
    return () => { active = false; };
  }, []);

  async function handleWalletConnect() {
    setConnecting(true);
    setError("");
    try {
      const wallet = await connectFreighter();
      const balance = await getTestnetXlmBalance(wallet.address);
      localStorage.setItem(WALLET_STORAGE_KEY, JSON.stringify(wallet));
      setWalletAddress(wallet.address);
      setWalletBalance(balance);
      setWalletMessage("Connected to Stellar Testnet. No escrow contract is deployed yet.");
    } catch (walletError) {
      setError(walletError.message || "Could not connect wallet.");
    } finally {
      setConnecting(false);
    }
  }

  return (
    <>
      <aside className="fixed left-0 top-0 h-full w-64 bg-surface-container-lowest z-50 flex flex-col justify-between shadow-[0_1px_8px_rgba(0,0,0,0.04)]"><div className="flex flex-col"><div className="h-16 px-gutter flex items-center gap-space-sm bg-surface-container-lowest"><img alt="SettleFlow Brand Logo" className="h-8 w-auto object-contain" src="/settleflow-logo.svg" /><div className="flex flex-col"><span className="font-title-sm text-title-sm text-on-surface tracking-tight leading-none">SettleFlow</span><span className="font-label-caps text-label-caps text-on-surface-variant font-medium mt-1">v2.4 Testnet</span></div></div><div className="px-space-md py-space-sm"><p className="font-label-caps text-label-caps uppercase tracking-wider text-outline px-space-sm mb-space-xs">Operations</p><nav className="space-y-space-xs flex flex-col" data-active-classes="bg-surface-container text-on-surface font-semibold"><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="overview" href="/client-dashboard"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">grid_view</span><span>Overview</span></div></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="contracts" href="/contract-details"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">description</span><span>Contracts</span></div></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="invoices" href="/invoices"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">receipt_long</span><span>Invoices</span></div></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="milestones" href="/milestones"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">flag</span><span>Milestones</span></div></Link><Link aria-current="page" className="flex items-center justify-between px-space-md py-space-sm rounded-lg transition-colors bg-surface-container text-on-surface font-semibold" data-path="payments" href="/payments"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">account_balance_wallet</span><span>Payments</span></div></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="notifications" href="/notifications"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">notifications</span><span>Notifications</span></div><span className="px-space-xs py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-caps text-label-caps">3</span></Link><Link className="flex items-center justify-between px-space-md py-space-sm rounded-lg text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-container-low hover:text-on-surface transition-colors" data-path="settings" href="/settings"><div className="flex items-center gap-space-sm"><span className="material-symbols-outlined text-[18px]">settings</span><span>Settings</span></div></Link></nav></div></div><div className="p-space-md space-y-space-sm bg-surface-container-lowest"><div className="p-space-sm rounded-lg bg-surface-container-low flex flex-col gap-space-xs"><div className="flex items-center justify-between"><span className="font-label-caps text-label-caps uppercase text-outline tracking-wider">Stellar Escrow</span><span className="flex h-2 w-2 relative"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span></span></div><div className="flex items-center justify-between font-tabular-ledger-md text-tabular-ledger-md text-on-surface"><span className="truncate font-body-sm text-body-sm text-on-surface-variant">GDK3...4B82</span><span className="font-bold">1,420.50 XLM</span></div></div><div className="grid grid-cols-2 p-1 bg-surface-container-low rounded-lg"><Link className="py-1 text-center font-label-md text-label-md rounded bg-surface-container-lowest text-on-surface shadow-[0_1px_4px_rgba(0,0,0,0.04)] font-medium" href="/client-dashboard">Client View</Link><Link className="py-1 text-center font-label-md text-label-md rounded text-on-surface-variant hover:text-on-surface font-medium transition-colors" href="/provider-dashboard">Provider</Link></div></div></aside><div className="pl-64"><header className="fixed top-0 left-64 right-0 h-16 bg-surface/80 backdrop-blur-xl z-40 flex items-center justify-between px-gutter shadow-[0_1px_8px_rgba(0,0,0,0.04)]"><div className="flex items-center gap-space-md flex-1 max-w-lg"><div className="relative w-full"><span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[18px]">search</span><input className="w-full pl-9 pr-14 py-space-xs h-9 bg-surface-container-low rounded-lg font-body-sm text-body-sm text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest" placeholder="Search contracts, invoices, milestones..." type="text" /><kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 font-label-caps text-label-caps text-outline bg-surface-container-highest px-1.5 py-0.5 rounded">⌘K</kbd></div><div className="hidden xl:flex items-center gap-space-xs px-space-sm py-1 bg-tertiary-fixed text-on-tertiary-fixed rounded-full shrink-0"><span className="material-symbols-outlined text-[14px]">lock</span><span className="font-label-caps text-label-caps font-semibold">Soroban Testnet</span></div></div><div className="flex items-center gap-space-md"><Link className="h-9 px-space-md bg-primary-container text-on-primary font-title-sm text-title-sm rounded-lg flex items-center gap-space-xs shadow-[0_1px_4px_rgba(20,36,58,0.1)] hover:bg-primary transition-colors" href="/create-contract"><span className="material-symbols-outlined text-[18px]">add</span><span>New Contract</span></Link><button className="relative p-space-xs text-on-surface-variant hover:text-on-surface transition-colors rounded-lg hover:bg-surface-container-low"><span className="material-symbols-outlined text-[20px]">notifications</span><span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-error"></span></button><div className="h-6 w-px bg-surface-container-highest"></div><div className="flex items-center gap-space-sm cursor-pointer py-1 px-space-xs rounded-lg hover:bg-surface-container-low transition-colors"><img alt="Profile" className="w-8 h-8 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjPIGOGzGM1efTLRV6d-jxDaJRve0CX68Ive1W3pr-57fvtmz1vG59eik3Ivotd59VqO827wl-_DANhpuvzQOCe4DX_mzWk5DnQpHlQx3j46AXp0D8OBDBUB4dYQaRnkVjZrfGs944UkUeTsyAgcdUDfhUXACcz9Qfu3k4yg4ww5Ni9SG_1EAtfDtD9dahOgvi9ma54bEx9I8ziIrf8Ld5BzjnXiiR3td3FUF8p_c" /><div className="hidden md:flex flex-col text-left"><span className="font-title-sm text-title-sm text-on-surface leading-tight">Amara Okafor</span><span className="font-label-caps text-label-caps text-outline leading-tight">Enterprise Client</span></div><span className="material-symbols-outlined text-outline text-[16px]">expand_more</span></div></div></header><main className="w-full pt-16 bg-surface min-h-screen"><div className="w-full px-gutter py-space-lg max-w-[1440px] mx-auto"><div className="flex flex-col w-full space-y-space-lg">

<div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md">
<div className="flex flex-col">
<div className="flex items-center gap-space-sm mb-space-xs">
<span className="px-space-xs py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-caps text-label-caps uppercase tracking-wider font-semibold">Stellar Soroban v2.4</span>
<span className="text-outline font-body-sm text-body-sm">/</span>
<span className="font-tabular-ledger-md text-tabular-ledger-md text-on-surface-variant font-medium">SF-NGR-2024-098</span>
</div>
<h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">Escrow Vault Funding &amp; Smart Contract Deposit</h1>
<p className="font-body-md text-body-md text-on-surface-variant mt-1 max-w-3xl">Lock funds securely in Stellar Soroban multi-signature smart contracts. Funds are only disbursed upon verified milestone approvals.</p>
</div>

<div className="flex items-center gap-space-md p-space-sm bg-surface-container-lowest rounded-xl shadow-sm self-start lg:self-center">
<div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-secondary">
<span className="material-symbols-outlined text-[22px]">shield_locked</span>
</div>
<div className="flex flex-col pr-space-sm">
<span className="font-label-caps text-label-caps uppercase tracking-wider text-outline">Execution Target</span>
<span className="font-title-sm text-title-sm text-on-surface">Website Development</span>
</div>
<div className="h-8 w-px bg-surface-container-highest"></div>
<div className="flex flex-col pl-space-xs">
<span className="font-label-caps text-label-caps uppercase tracking-wider text-outline">Target Amount</span>
<span className="font-tabular-ledger-md text-tabular-ledger-md text-on-surface font-semibold">₦850,000.00</span>
</div>
</div>
</div>

<div className="w-full bg-tertiary-fixed/40 rounded-xl p-space-md flex items-start gap-space-md shadow-sm">
<div className="p-space-xs rounded-lg bg-tertiary-fixed text-on-tertiary-fixed shrink-0">
<span className="material-symbols-outlined text-[20px]">science</span>
</div>
<div className="flex flex-col md:flex-row md:items-center justify-between gap-space-sm w-full">
<div className="flex flex-col">
<span className="font-title-sm text-title-sm text-on-tertiary-fixed font-semibold">Notice: Stellar Testnet mode active</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">This project targets Stellar Testnet. No Soroban escrow contract is deployed, so this page cannot move XLM or create an on-chain escrow.</span>
</div>
<div className="flex items-center gap-space-xs px-space-sm py-1 bg-surface-container-lowest rounded-lg shrink-0">
<span className="h-2 w-2 rounded-full bg-secondary animate-pulse"></span>
<span className="font-label-caps text-label-caps text-on-surface font-semibold">Stellar Testnet</span>
</div>
</div>
</div>

<div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg">

<div className="lg:col-span-8 flex flex-col space-y-space-lg">

<div className="flex flex-col bg-surface-container-lowest rounded-xl p-space-lg shadow-sm">
<div className="flex items-center justify-between mb-space-md">
<div className="flex flex-col">
<span className="font-label-caps text-label-caps uppercase tracking-wider text-outline">Selection Stage 01</span>
<h2 className="font-title-md text-title-md text-on-surface font-semibold">Select Settlement Execution Rail</h2>
</div>
<span className="font-label-caps text-label-caps bg-surface-container px-space-sm py-1 rounded-full text-secondary font-semibold">1 wallet connection available</span>
</div>

<div className="grid grid-cols-1 gap-space-md">

<div className="relative bg-surface-container-low rounded-xl p-space-md flex flex-col transition-all cursor-pointer shadow-sm">
<div className="flex items-start justify-between">
<div className="flex items-start gap-space-md">
<div className="w-10 h-10 rounded-lg bg-secondary text-on-secondary flex items-center justify-center shrink-0 shadow-sm">
<span className="material-symbols-outlined text-[20px]">token</span>
</div>
<div className="flex flex-col">
<div className="flex items-center gap-space-xs">
<span className="font-title-sm text-title-sm text-on-surface font-semibold">Freighter Wallet Connection</span>
<span className="px-space-xs py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-caps text-label-caps font-semibold">Wallet only</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">Connect a Freighter account on Testnet. Escrow creation and funding remain unavailable until a contract is deployed.</p>
</div>
</div>
<div className="w-5 h-5 rounded-full bg-secondary flex items-center justify-center text-on-secondary shrink-0">
<span className="material-symbols-outlined text-[14px]">check</span>
</div>
</div>

<div className="mt-space-md pt-space-md bg-surface-container-lowest rounded-lg p-space-md grid grid-cols-1 md:grid-cols-3 gap-space-md">
<div className="flex flex-col">
<span className="font-label-caps text-label-caps uppercase text-outline">Signer Wallet</span>
<div className="flex items-center gap-space-xs mt-1">
<span className="font-tabular-ledger-md text-tabular-ledger-md text-on-surface font-semibold">{walletAddress ? `${walletAddress.slice(0, 8)}...${walletAddress.slice(-5)}` : "Not connected"}</span>
<span className="material-symbols-outlined text-outline text-[16px]">verified</span>
</div>
<span className="font-body-sm text-body-sm text-secondary font-medium">{walletBalance ? `${walletBalance} XLM Testnet` : "Balance unavailable"}</span>
</div>
<div className="flex flex-col">
<span className="font-label-caps text-label-caps uppercase text-outline">Target Soroban Escrow</span>
<div className="flex items-center gap-space-xs mt-1">
<span className="font-tabular-ledger-md text-tabular-ledger-md text-on-surface font-semibold">Not deployed</span>
<span className="material-symbols-outlined text-outline text-[16px]">content_copy</span>
</div>
<span className="font-body-sm text-body-sm text-on-surface-variant">No contract ID configured</span>
</div>
<div className="flex flex-col">
<span className="font-label-caps text-label-caps uppercase text-outline">Network State</span>
<div className="flex items-center gap-space-xs mt-1">
<span className="h-2 w-2 rounded-full bg-secondary"></span>
<span className="font-title-sm text-title-sm text-on-surface">Awaiting deployment</span>
</div>
<span className="font-body-sm text-body-sm text-outline">No on-chain escrow</span>
</div>
</div>
</div>

<div className="mt-space-md flex flex-col gap-space-xs">
<button className="h-10 px-space-md rounded-lg bg-surface-container-low hover:bg-surface-container text-on-surface font-title-sm text-title-sm transition-colors disabled:opacity-60" disabled={connecting} onClick={handleWalletConnect} type="button">
{connecting ? "Connecting..." : walletAddress ? "Reconnect Freighter" : "Connect Freighter"}
</button>
{walletMessage ? <p className="font-body-sm text-body-sm text-secondary" role="status">{walletMessage}</p> : null}
</div>

<div className="bg-surface-container-lowest rounded-xl p-space-md flex items-center justify-between opacity-70 shadow-sm">
<div className="flex items-center gap-space-md">
<div className="w-10 h-10 rounded-lg bg-surface-container text-on-surface-variant flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-[20px]">account_balance</span>
</div>
<div className="flex flex-col">
<div className="flex items-center gap-space-xs">
<span className="font-title-sm text-title-sm text-on-surface font-semibold">Bank Wire / NGN Virtual Account</span>
<span className="font-label-caps text-label-caps text-outline bg-surface-container px-space-xs py-0.5 rounded">Not integrated</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">No bank or fiat settlement provider is connected.</p>
</div>
</div>
<div className="w-5 h-5 rounded-full bg-surface-container shrink-0"></div>
</div>

<div className="bg-surface-container-lowest rounded-xl p-space-md flex items-center justify-between opacity-70 shadow-sm">
<div className="flex items-center gap-space-md">
<div className="w-10 h-10 rounded-lg bg-surface-container text-on-surface-variant flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-[20px]">credit_card</span>
</div>
<div className="flex flex-col">
<span className="font-title-sm text-title-sm text-on-surface font-semibold">Card / Corporate Treasury Rail</span>
<p className="font-body-sm text-body-sm text-on-surface-variant">Card settlement is not integrated.</p>
</div>
</div>
<div className="w-5 h-5 rounded-full bg-surface-container shrink-0"></div>
</div>
</div>
</div>

<div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col">
<div className="flex items-center justify-between mb-space-md">
<div className="flex flex-col">
<span className="font-label-caps text-label-caps uppercase tracking-wider text-outline">Consensus Structure</span>
<h2 className="font-title-md text-title-md text-on-surface font-semibold">Client-Approved Milestone Escrow</h2>
</div>
<div className="flex items-center gap-space-xs text-on-surface-variant font-body-sm text-body-sm">
<span className="material-symbols-outlined text-[18px]">verified_user</span>
<span>Client authorization required</span>
</div>
</div>

<div className="grid grid-cols-1 md:grid-cols-3 gap-space-md relative">

<div className="p-space-md bg-surface-container-low rounded-xl flex flex-col items-center text-center relative">
<div className="w-12 h-12 rounded-full bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center mb-space-xs font-bold shadow-sm">
<span className="material-symbols-outlined text-[24px]">person</span>
</div>
<span className="font-title-sm text-title-sm text-on-surface font-semibold">Client Authority</span>
<span className="font-label-caps text-label-caps text-outline uppercase mt-0.5">Connected client</span>
<span className="font-tabular-ledger-md text-tabular-ledger-md text-secondary mt-space-xs font-semibold">{walletAddress ? `${walletAddress.slice(0, 8)}...${walletAddress.slice(-5)}` : "Wallet not connected"}</span>
<div className="mt-space-sm px-space-xs py-0.5 bg-surface-container-lowest rounded-full font-label-caps text-label-caps text-on-surface-variant flex items-center gap-1">
<span className="w-1.5 h-1.5 rounded-full bg-secondary"></span> Primary Signer
            </div>
</div>

<div className="p-space-md bg-surface-container-low rounded-xl flex flex-col items-center text-center relative">
<div className="w-12 h-12 rounded-full bg-primary-container text-on-primary flex items-center justify-center mb-space-xs font-bold shadow-sm">
<span className="material-symbols-outlined text-[24px]">smart_toy</span>
</div>
<span className="font-title-sm text-title-sm text-on-surface font-semibold">Soroban Escrow Contract</span>
<span className="font-label-caps text-label-caps text-outline uppercase mt-0.5">Not deployed</span>
<span className="font-tabular-ledger-md text-tabular-ledger-md text-on-surface-variant mt-space-xs font-semibold">No contract ID</span>
<div className="mt-space-sm px-space-xs py-0.5 bg-surface-container-lowest rounded-full font-label-caps text-label-caps text-on-surface-variant flex items-center gap-1">
<span className="w-1.5 h-1.5 rounded-full bg-outline"></span> No arbiter implemented
            </div>
</div>

<div className="p-space-md bg-surface-container-low rounded-xl flex flex-col items-center text-center relative">
<div className="w-12 h-12 rounded-full bg-surface-container-highest text-on-surface flex items-center justify-center mb-space-xs font-bold shadow-sm">
<span className="material-symbols-outlined text-[24px]">storefront</span>
</div>
<span className="font-title-sm text-title-sm text-on-surface font-semibold">Contractor Payee</span>
<span className="font-label-caps text-label-caps text-outline uppercase mt-0.5">Provider recipient</span>
<span className="font-tabular-ledger-md text-tabular-ledger-md text-on-surface-variant mt-space-xs font-semibold">Address not configured</span>
<div className="mt-space-sm px-space-xs py-0.5 bg-surface-container-lowest rounded-full font-label-caps text-label-caps text-on-surface-variant flex items-center gap-1">
<span className="w-1.5 h-1.5 rounded-full bg-outline"></span> Release Claimer
            </div>
</div>
</div>

<div className="mt-space-md bg-surface-container-high/40 p-space-sm rounded-lg flex items-center gap-space-sm">
<span className="material-symbols-outlined text-secondary text-[20px]">info</span>
<p className="font-body-sm text-body-sm text-on-surface-variant">The contract source supports client-authorized funding and milestone approval. Arbitration, refunds, and multi-signature quorum logic are not implemented.</p>
</div>
</div>

<div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col">
<div className="flex items-center justify-between mb-space-md">
<div className="flex flex-col">
<span className="font-label-caps text-label-caps uppercase tracking-wider text-outline">Release Progression</span>
<h2 className="font-title-md text-title-md text-on-surface font-semibold">Allocated Escrow Tranches</h2>
</div>
<span className="font-body-sm text-body-sm text-on-surface-variant">Demo values only</span>
</div>
<div className="space-y-space-sm">

<div className="p-space-md bg-surface-container-low rounded-lg flex flex-col md:flex-row md:items-center justify-between gap-space-sm">
<div className="flex items-center gap-space-md">
<span className="w-7 h-7 rounded-full bg-secondary-fixed text-on-secondary-fixed font-semibold flex items-center justify-center font-label-md text-label-md">01</span>
<div className="flex flex-col">
<span className="font-title-sm text-title-sm text-on-surface font-semibold">Initial Kickoff &amp; Architecture Blueprint</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">Example milestone; not stored on-chain</span>
</div>
</div>
<div className="flex items-center gap-space-md self-end md:self-auto">
<div className="text-right">
<span className="font-tabular-ledger-md text-tabular-ledger-md text-on-surface font-semibold">₦340,000.00</span>
<span className="block font-label-caps text-label-caps text-outline">Demo allocation</span>
</div>
<span className="px-space-xs py-0.5 rounded-full bg-surface-container-highest text-on-surface font-label-caps text-label-caps font-semibold">Kickoff Tranche</span>
</div>
</div>

<div className="p-space-md bg-surface-container-low rounded-lg flex flex-col md:flex-row md:items-center justify-between gap-space-sm">
<div className="flex items-center gap-space-md">
<span className="w-7 h-7 rounded-full bg-surface-container-highest text-on-surface font-semibold flex items-center justify-center font-label-md text-label-md">02</span>
<div className="flex flex-col">
<span className="font-title-sm text-title-sm text-on-surface font-semibold">Production Deployment &amp; Final Audits</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">Example milestone; not stored on-chain</span>
</div>
</div>
<div className="flex items-center gap-space-md self-end md:self-auto">
<div className="text-right">
<span className="font-tabular-ledger-md text-tabular-ledger-md text-on-surface font-semibold">₦510,000.00</span>
<span className="block font-label-caps text-label-caps text-outline">Demo allocation</span>
</div>
<span className="px-space-xs py-0.5 rounded-full bg-surface-container-highest text-on-surface font-label-caps text-label-caps font-semibold">Completion</span>
</div>
</div>
</div>
</div>
</div>

<div className="lg:col-span-4 flex flex-col space-y-space-lg">

<div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col">
<div className="flex items-center justify-between pb-space-sm">
<span className="font-label-caps text-label-caps uppercase tracking-wider text-outline">Demo Agreement Total</span>
<span className="material-symbols-outlined text-outline text-[18px]">lock_clock</span>
</div>

<div className="mt-space-xs flex flex-col">
<span className="font-display-hero text-display-hero text-on-surface font-bold tracking-tight">₦850,000<span className="text-headline-md font-normal text-outline">.00</span></span>
<div className="flex items-center gap-space-xs mt-1">
<span className="font-tabular-ledger-lg text-tabular-ledger-lg text-secondary font-semibold">Not calculated</span>
<span className="font-label-caps text-label-caps text-outline">No XLM/NGN rate source configured</span>
</div>
</div>

<div className="mt-space-lg space-y-space-sm pt-space-md bg-surface-container-low rounded-lg p-space-md">
<div className="flex items-center justify-between">
<span className="font-body-sm text-body-sm text-on-surface-variant">Kickoff Allocation</span>
<span className="font-tabular-ledger-md text-tabular-ledger-md text-on-surface font-medium">₦340,000.00</span>
</div>
<div className="flex items-center justify-between">
<span className="font-body-sm text-body-sm text-on-surface-variant">Remaining Milestones</span>
<span className="font-tabular-ledger-md text-tabular-ledger-md text-on-surface font-medium">₦510,000.00</span>
</div>
<div className="flex items-center justify-between">
<span className="font-body-sm text-body-sm text-on-surface-variant">Stellar network fee</span>
<span className="font-tabular-ledger-md text-tabular-ledger-md text-secondary font-medium">Calculated at submission</span>
</div>
<div className="flex items-center justify-between">
<span className="font-body-sm text-body-sm text-on-surface-variant">SettleFlow protocol fee</span>
<span className="font-tabular-ledger-md text-tabular-ledger-md text-on-surface font-medium">Not configured</span>
</div>
<div className="h-px bg-surface-container-highest my-space-xs"></div>
<div className="flex items-center justify-between font-title-sm text-title-sm text-on-surface font-semibold">
<span>Total Debited Today</span>
<span>₦850,000.00</span>
</div>
</div>

<div className="mt-space-md space-y-space-xs">
<div className="flex items-center gap-space-xs text-on-surface-variant">
<span className="material-symbols-outlined text-[16px] text-secondary">check_circle</span>
<span className="font-body-sm text-body-sm">Contract deployment required for on-chain custody</span>
</div>
<div className="flex items-center gap-space-xs text-on-surface-variant">
<span className="material-symbols-outlined text-[16px] text-secondary">check_circle</span>
<span className="font-body-sm text-body-sm">No fiat or exchange-rate integration</span>
</div>
<div className="flex items-center gap-space-xs text-on-surface-variant">
<span className="material-symbols-outlined text-[16px] text-secondary">check_circle</span>
<span className="font-body-sm text-body-sm">Dispute arbitration is not implemented</span>
</div>
</div>

<div className="mt-space-lg flex flex-col space-y-space-sm">
{error ? <p className="text-error font-body-sm text-body-sm" role="alert">{error}</p> : null}
<button disabled title="Requires a deployed Soroban contract and configured contract ID" className="w-full min-h-12 px-3 bg-surface-container-high text-on-surface-variant rounded-xl font-title-sm text-title-sm font-semibold flex items-center justify-center gap-space-sm cursor-not-allowed" id="lockEscrowBtn" type="button">
<span className="material-symbols-outlined text-[20px]" id="lockIcon">lock</span>
<span id="btnText">Funding unavailable: contract not deployed</span>
</button>
<p className="font-label-caps text-label-caps text-center text-outline">
            Testnet transactions will be enabled after deployment and configuration.
          </p>
</div>

<div className="mt-space-md p-space-md rounded-xl bg-surface-container text-on-surface flex flex-col space-y-space-xs" id="txFeedback">
<div className="flex items-center justify-between">
<span className="font-title-sm text-title-sm font-semibold text-secondary flex items-center gap-1">
<span className="material-symbols-outlined text-[18px]">info</span> On-chain integration pending
            </span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">No transaction has been submitted. The Soroban contract has not been deployed.</p>
</div>
</div>

<div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex items-start gap-space-md">
<div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-on-surface-variant shrink-0">
<span className="material-symbols-outlined text-[20px]">policy</span>
</div>
<div className="flex flex-col">
<span className="font-title-sm text-title-sm text-on-surface font-semibold">Institutional Grade Solvency</span>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">Escrowed capital remains programmatically sovereign. Neither party can seize collateral without milestone audit proof.</p>
</div>
</div>
</div>
</div>
</div>
</div></main></div>
    </>
  );
}
