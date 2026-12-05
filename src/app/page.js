"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { connectFreighter, restoreFreighter, WALLET_STORAGE_KEY } from "@/lib/stellar-wallet";

export default function Page() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [authMode, setAuthMode] = useState("signin");
  const [role, setRole] = useState("client");
  const [showPassword, setShowPassword] = useState(false);
  const [walletAddress, setWalletAddress] = useState("");
  const [walletMessage, setWalletMessage] = useState("");

  useEffect(() => {
    let active = true;
    restoreFreighter()
      .then((wallet) => {
        if (active && wallet) setWalletAddress(wallet.address);
      })
      .catch(() => {});
    return () => { active = false; };
  }, []);

  async function handleAuth(event) {
    event.preventDefault();
    setLoading(true);
    setError("");
    const form = new FormData(event.currentTarget);
    const password = String(form.get("password") || "");
    if (authMode === "register" && password.length < 10) {
      setError("Use a password with at least 10 characters.");
      setLoading(false);
      return;
    }
    try {
      const response = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: authMode === "register" ? "register" : "signin",
          name: form.get("name"),
          email: form.get("email"),
          password,
          role,
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Account request failed.");
      localStorage.setItem("settleflow-session", JSON.stringify(data));
      router.push(data.user.role === "provider" ? "/provider-dashboard" : "/client-dashboard");
    } catch (authError) {
      setError(authError.message || "Account request failed.");
    } finally {
      setLoading(false);
    }
  }

  async function handleWalletConnect() {
    setWalletMessage("Connecting to Freighter...");
    setError("");
    try {
      const wallet = await connectFreighter();
      localStorage.setItem(WALLET_STORAGE_KEY, JSON.stringify(wallet));
      setWalletAddress(wallet.address);
      setWalletMessage(`Connected to ${wallet.network}. This connects your wallet; it does not sign in or move funds.`);
    } catch (walletError) {
      setWalletMessage(walletError.message || "Could not connect wallet.");
    }
  }

  return (
    <>
      <main className="min-h-screen w-full flex items-center justify-center p-gutter bg-surface-container-low"><div className="flex flex-col w-full max-w-[1140px] mx-auto py-space-md sm:py-space-xl px-gutter-sm sm:px-gutter">

<div className="flex flex-col sm:flex-row items-center justify-between gap-space-sm mb-space-lg">
<div className="flex items-center gap-space-sm">
<div className="w-10 h-10 rounded-xl bg-primary-container flex items-center justify-center text-on-primary shadow-sm">
<span className="material-symbols-outlined text-[22px]">account_balance_wallet</span>
</div>
<div>
<div className="flex items-center gap-2">
<span className="font-headline-sm text-headline-sm tracking-tight text-primary">SettleFlow</span>
<span className="px-2 py-0.5 rounded-full bg-surface-container-high text-secondary font-label-caps text-label-caps">PROTOCOL v2.4</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">Milestone agreement demo · escrow contract not deployed</p>
</div>
</div>

<div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container-lowest shadow-sm">
<span className="w-2 h-2 rounded-full bg-secondary-container animate-pulse"></span>
          <span className="font-label-md text-label-md text-on-surface">Stellar Testnet: <span className="text-secondary font-tabular-ledger-md text-tabular-ledger-md">{walletAddress ? "Wallet connected" : "Wallet not connected"}</span></span>
<span className="material-symbols-outlined text-secondary text-[16px]">verified_user</span>
</div>
</div>

<div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-stretch">

<div className="lg:col-span-7 bg-surface-container-lowest rounded-xl shadow-md p-space-md sm:p-space-xl flex flex-col justify-between relative overflow-hidden">
<div className="relative z-10">

<div className="mb-space-lg">
<div className="flex items-center gap-2 mb-1.5">
<span className="font-label-caps text-label-caps text-secondary tracking-wider uppercase">Demo Access</span>
<span className="h-1 w-1 rounded-full bg-outline-variant"></span>
<span className="font-body-sm text-body-sm text-on-surface-variant">Demo Workflow</span>
</div>
<h1 className="font-headline-lg text-headline-lg text-primary tracking-tight">Work delivered. Milestones clear.</h1>
<p className="font-body-md text-body-md text-on-surface-variant mt-1">A local demo for milestone agreements and Stellar Testnet wallet connection. Escrow funding and settlement are not enabled.</p>
</div>

<div className="flex p-1 bg-surface-container-low rounded-lg mb-space-lg" id="mode-switcher-container">
<button aria-pressed={authMode === "signin"} onClick={() => { setAuthMode("signin"); setError(""); }} className={`flex-1 py-2 px-3 rounded text-center font-title-sm text-title-sm transition-all duration-150 flex items-center justify-center gap-2 ${authMode === "signin" ? "bg-surface-container-lowest text-primary shadow-sm" : "text-on-surface-variant hover:text-primary"}`} id="tab-signin-btn" type="button">
<span className="material-symbols-outlined text-[18px]">lock_open</span>
            Sign In
          </button>
<button aria-pressed={authMode === "register"} onClick={() => { setAuthMode("register"); setError(""); }} className={`flex-1 py-2 px-3 rounded text-center font-title-sm text-title-sm transition-all duration-150 flex items-center justify-center gap-2 ${authMode === "register" ? "bg-surface-container-lowest text-primary shadow-sm" : "text-on-surface-variant hover:text-primary"}`} id="tab-signup-btn" type="button">
<span className="material-symbols-outlined text-[18px]">person_add</span>
            Create Account
          </button>
</div>

<div className="mb-space-lg">
<label className="block font-label-md text-label-md text-on-surface-variant mb-space-xs uppercase tracking-wider">Select Institutional Persona</label>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm" id="role-selector-group">

<button aria-pressed={role === "client"} className={`p-3 text-left rounded-lg transition-all flex flex-col justify-between group ${role === "client" ? "bg-surface-container-high" : "bg-surface-container-low hover:bg-surface-container"}`} id="role-client-card" onClick={() => setRole("client")} type="button">
<div className="flex items-start justify-between mb-2">
<div className="w-8 h-8 rounded-lg bg-secondary text-on-secondary flex items-center justify-center">
<span className="material-symbols-outlined text-[18px]">domain</span>
</div>
<span className={`material-symbols-outlined text-[20px] ${role === "client" ? "text-secondary" : "text-outline-variant"}`} id="role-client-check">{role === "client" ? "check_circle" : "radio_button_unchecked"}</span>
</div>
<div>
<p className="font-title-sm text-title-sm text-primary font-semibold">Client Organization</p>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">Funding escrows, setting verifiable milestones, and hiring talent.</p>
</div>
</button>

<button aria-pressed={role === "provider"} className={`p-3 text-left rounded-lg transition-all flex flex-col justify-between group ${role === "provider" ? "bg-surface-container-high" : "bg-surface-container-low hover:bg-surface-container"}`} id="role-provider-card" onClick={() => setRole("provider")} type="button">
<div className="flex items-start justify-between mb-2">
<div className="w-8 h-8 rounded-lg bg-primary-container text-on-primary flex items-center justify-center">
<span className="material-symbols-outlined text-[18px]">engineering</span>
</div>
<span className={`material-symbols-outlined text-[20px] ${role === "provider" ? "text-secondary" : "text-outline-variant"}`} id="role-provider-check">{role === "provider" ? "check_circle" : "radio_button_unchecked"}</span>
</div>
<div>
<p className="font-title-sm text-title-sm text-primary font-semibold">Service Provider</p>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">Delivering work packages, submitting proofs, and claiming payouts.</p>
</div>
</button>
</div>
<div className="mt-2 text-on-surface-variant font-body-sm text-body-sm flex items-center gap-1.5" id="role-context-helper">
<span className="material-symbols-outlined text-secondary text-[16px]">info</span>
<span>{role === "client" ? "Demo client profile enables agreement creation; escrow funding is currently disabled." : "Demo provider profile shows provider-side workflow concepts."}</span>
</div>
</div>

<div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm mb-space-lg">
<button aria-disabled="true" className="h-10 px-4 rounded-lg bg-surface-container-low text-primary/60 font-title-sm text-title-sm flex items-center justify-center gap-2 cursor-not-allowed" disabled title="Google sign-in is not configured" type="button">
<svg className="w-4 h-4" viewBox="0 0 24 24">
<path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
<path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
<path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"></path>
<path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"></path>
</svg>
<span className="truncate">Continue with Google</span>
</button>
<button className="h-10 px-4 rounded-lg bg-tertiary-fixed text-on-tertiary-fixed hover:bg-tertiary-fixed-dim font-title-sm text-title-sm flex items-center justify-center gap-2 transition-colors" onClick={handleWalletConnect} type="button">
<span className="material-symbols-outlined text-[18px] text-on-tertiary-fixed-variant">account_balance_wallet</span>
<span className="truncate">{walletAddress ? `${walletAddress.slice(0, 6)}...${walletAddress.slice(-4)}` : "Connect Freighter (Testnet)"}</span>
</button>
</div>
{walletMessage ? <p className="mb-space-md font-body-sm text-body-sm text-on-surface-variant" role="status">{walletMessage}</p> : null}

<div className="flex items-center gap-space-md mb-space-lg">
<div className="h-[1px] flex-1 bg-surface-container-highest"></div>
<span className="font-label-caps text-label-caps text-on-surface-variant uppercase">Or with Work Email</span>
<div className="h-[1px] flex-1 bg-surface-container-highest"></div>
</div>

<form className="space-y-space-md" id="auth-form" onSubmit={handleAuth}>
{authMode === "register" ? <div>
<label className="block font-label-md text-label-md text-on-surface mb-1" htmlFor="account-name">Full name</label>
<input autoComplete="name" className="w-full h-[40px] px-3 rounded-lg bg-surface-container-lowest font-body-md text-body-md text-on-surface shadow-sm" id="account-name" name="name" placeholder="Your name" required type="text" />
</div> : null}
<input name="role" type="hidden" value={role} readOnly />

<div className="hidden" id="field-org">
<label className="block font-label-md text-label-md text-on-surface mb-1" htmlFor="org-name">
<span id="org-label-text">Company or Legal Entity Name</span>
</label>
<div className="relative">
<span className="material-symbols-outlined absolute left-3 top-2.5 text-on-surface-variant text-[18px]">business</span>
<input className="w-full h-[40px] pl-10 pr-3 rounded-lg bg-surface-container-lowest font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest shadow-sm" id="org-name" placeholder="Acme International Ltd." type="text" />
</div>
</div>

<div>
<label className="block font-label-md text-label-md text-on-surface mb-1" htmlFor="work-email">Institutional Work Email</label>
<div className="relative">
<span className="material-symbols-outlined absolute left-3 top-2.5 text-on-surface-variant text-[18px]">alternate_email</span>
<input name="email" className="w-full h-[40px] pl-10 pr-3 rounded-lg bg-surface-container-lowest font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest shadow-sm" id="work-email" placeholder="treasury@settleflow.io" required={true} type="email" />
</div>
</div>

<div>
<div className="flex items-center justify-between mb-1">
<label className="font-label-md text-label-md text-on-surface" htmlFor="password-input">Master Security Phrase or Password</label>
<button className="font-body-sm text-body-sm text-secondary hover:text-secondary-container transition-colors" id="link-forgot" onClick={() => setError("Password recovery is not configured for local demo accounts.")} type="button">Forgot password?</button>
</div>
<div className="relative">
<span className="material-symbols-outlined absolute left-3 top-2.5 text-on-surface-variant text-[18px]">lock</span>
<input autoComplete={authMode === "register" ? "new-password" : "current-password"} name="password" className="w-full h-[40px] pl-10 pr-10 rounded-lg bg-surface-container-lowest font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest shadow-sm" id="password-input" placeholder={authMode === "register" ? "At least 10 characters" : "Your password"} required type={showPassword ? "text" : "password"} />
<button aria-label={showPassword ? "Hide password" : "Show password"} aria-pressed={showPassword} className="absolute right-3 top-2.5 text-on-surface-variant hover:text-on-surface" onClick={() => setShowPassword((visible) => !visible)} type="button">
<span className="material-symbols-outlined text-[18px]" id="password-eye-icon">{showPassword ? "visibility_off" : "visibility"}</span>
</button>
</div>
</div>

<div className="hidden space-y-1" id="field-strength">
<div className="flex items-center justify-between font-label-caps text-label-caps">
<span className="text-on-surface-variant">Entropy Requirements</span>
<span className="text-secondary font-tabular-ledger-md text-tabular-ledger-md">Cryptographically Sound</span>
</div>
<div className="grid grid-cols-4 gap-1.5 h-1.5">
<div className="bg-secondary rounded-full"></div>
<div className="bg-secondary rounded-full"></div>
<div className="bg-secondary rounded-full"></div>
<div className="bg-surface-container-highest rounded-full"></div>
</div>
</div>

<div className="flex items-center justify-between pt-1">
<label className="flex items-center gap-2 cursor-pointer select-none">
<input defaultChecked={true} className="w-4 h-4 rounded text-secondary focus:ring-0 accent-secondary cursor-pointer" type="checkbox" />
<span className="font-body-sm text-body-sm text-on-surface-variant" id="checkbox-label-text">Remember device trust credentials for 30 days</span>
</label>
</div>

{authMode === "register" ? <p className="font-body-sm text-body-sm text-on-surface-variant">Demo account data is stored locally. Do not reuse a real password.</p> : null}
{error ? <p className="text-error font-body-sm text-body-sm" role="alert">{error}</p> : null}
<button disabled={loading} className="w-full h-[42px] rounded-lg bg-primary-container hover:bg-primary disabled:opacity-60 text-on-primary font-title-sm text-title-sm flex items-center justify-center gap-2 shadow-sm transition-all" id="btn-submit-action" type="submit">
<span id="btn-action-text">{loading ? "Please wait..." : authMode === "register" ? "Create Account" : "Sign In"}</span>
<span className="material-symbols-outlined text-[18px]">arrow_forward</span>
</button>
</form>
</div>

<div className="mt-space-lg pt-space-md bg-surface-container-low rounded-lg p-3 text-center">
<p className="font-body-sm text-body-sm text-on-surface-variant" id="switcher-footer-text">
          {authMode === "register" ? "Already have an account?" : "Don't have an account?"}
          <button className="text-secondary font-semibold hover:underline ml-1" onClick={() => { setAuthMode(authMode === "register" ? "signin" : "register"); setError(""); }} type="button">{authMode === "register" ? "Sign In" : "Create Account"}</button>
</p>
</div>
</div>

<div className="lg:col-span-5 flex flex-col justify-between gap-space-lg">

<div className="bg-surface-container rounded-xl p-space-md sm:p-space-lg shadow-sm flex flex-col justify-between">
<div>
<div className="flex items-center justify-between mb-space-md">
<div className="flex items-center gap-2">
<div className="w-6 h-6 rounded-md bg-tertiary-container text-on-tertiary flex items-center justify-center">
<span className="material-symbols-outlined text-[14px]">shield</span>
</div>
<span className="font-title-sm text-title-sm text-primary">Sample Milestone Workflow</span>
</div>
<span className="font-label-caps text-label-caps px-2 py-0.5 rounded-full bg-surface-container-lowest text-secondary">SAMPLE DATA</span>
</div>

<div className="space-y-space-sm mb-space-md">
<div className="p-space-sm rounded-lg bg-surface-container-lowest flex items-center justify-between">
<div className="flex items-center gap-2.5">
<span className="material-symbols-outlined text-secondary text-[20px]" style={{"fontVariationSettings": "'FILL' 1"}}>check_circle</span>
<div>
<p className="font-title-sm text-title-sm text-primary">Milestone 01: Architecture Audit</p>
<p className="font-body-sm text-body-sm text-on-surface-variant">Illustrative amount only; no funds are locked</p>
</div>
</div>
<span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-caps text-label-caps">SAMPLE STATUS</span>
</div>
<div className="p-space-sm rounded-lg bg-surface-container-lowest flex items-center justify-between">
<div className="flex items-center gap-2.5">
<span className="material-symbols-outlined text-secondary-container text-[20px] animate-spin">progress_activity</span>
<div>
<p className="font-title-sm text-title-sm text-primary">Milestone 02: API Integration</p>
<p className="font-body-sm text-body-sm text-on-surface-variant">Illustrative progress text; not test evidence</p>
</div>
</div>
<span className="px-2 py-0.5 rounded-full bg-surface-container-highest text-secondary font-label-caps text-label-caps">SAMPLE STATUS</span>
</div>
<div className="p-space-sm rounded-lg bg-surface-container-low flex items-center justify-between opacity-70">
<div className="flex items-center gap-2.5">
<span className="material-symbols-outlined text-outline-variant text-[20px]">lock</span>
<div>
<p className="font-title-sm text-title-sm text-primary">Milestone 03: Final Handover</p>
<p className="font-body-sm text-body-sm text-on-surface-variant">Example status; no disbursement is enabled</p>
</div>
</div>
<span className="px-2 py-0.5 rounded-full bg-surface-container-highest text-on-surface-variant font-label-caps text-label-caps">SAMPLE STATUS</span>
</div>
</div>

<div className="p-2.5 rounded-lg bg-surface-container-highest flex items-center justify-between">
<div className="flex items-center gap-2 truncate">
<span className="material-symbols-outlined text-on-surface-variant text-[16px]">fingerprint</span>
<span className="font-tabular-ledger-md text-tabular-ledger-md text-on-surface-variant truncate">Example transaction reference (not verified)</span>
</div>
<span className="font-label-caps text-label-caps text-secondary uppercase shrink-0">No verified chain transaction</span>
</div>
</div>

<div className="mt-space-md p-space-sm rounded-lg bg-surface-container-lowest shadow-sm">
<div className="flex items-center justify-between mb-1">
<span className="font-label-caps text-label-caps text-on-tertiary-fixed-variant uppercase">Agreement review concept</span>
<span className="font-label-caps text-label-caps text-on-surface-variant bg-surface-container px-1.5 py-0.5 rounded">HUMAN-IN-THE-LOOP</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface">Automated clause analysis is a planned concept; no funds-release trigger is active.</p>
</div>
</div>

<div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm">
<div className="flex items-start gap-3">
<div className="w-8 h-8 rounded-full bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-[18px]">verified</span>
</div>
<div>
<p className="font-title-sm text-title-sm text-primary font-semibold">Demo environment · not production security</p>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
              Local demo workspace. Wallet connection is available on Testnet; the escrow contract is not deployed and escrow transactions are disabled.
            </p>
</div>
</div>
</div>

<div className="flex flex-wrap items-center justify-between gap-space-sm px-space-xs text-on-surface-variant">
<div className="flex items-center gap-space-md">
<a className="font-body-sm text-body-sm hover:text-primary transition-colors" href="#">Master Terms</a>
<span className="text-outline-variant">•</span>
<a className="font-body-sm text-body-sm hover:text-primary transition-colors" href="#">Privacy Shield</a>
<span className="text-outline-variant">•</span>
<a className="font-body-sm text-body-sm hover:text-primary transition-colors" href="#">Escrow Framework</a>
</div>
<span className="font-label-caps text-label-caps text-outline">DEMO · NOT PRODUCTION</span>
</div>
</div>
</div>
</div>
</main>
    </>
  );
}
