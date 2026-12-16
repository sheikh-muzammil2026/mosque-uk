"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import {
  Compass,
  Tv,
  BellRing,
  Layers,
  Users,
  Heart,
  HelpCircle,
  MapPin,
  Globe,
  LogOut,
  ShieldCheck,
  ShieldAlert,
  Loader2,
  Lock,
  Mail,
  Menu,
  X,
  ExternalLink,
} from "lucide-react";
import { authClient, hasAdminRole } from "@/lib/authClient";
import { siteConfig } from "@/config/siteConfig";

const NAV_ITEMS = [
  {
    tab: "salah-tv",
    href: "/dashboard/tv-control?tab=salah-tv",
    label: "Salah & TV Control",
    icon: Tv,
  },
  {
    tab: "identity",
    href: "/dashboard/tv-control?tab=identity",
    label: "Identity & Hero",
    icon: Compass,
  },
  {
    tab: "notices",
    href: "/dashboard/tv-control?tab=notices",
    label: "Notices & Hadith",
    icon: BellRing,
  },
  {
    tab: "services",
    href: "/dashboard/tv-control?tab=services",
    label: "Mosque Services",
    icon: Layers,
  },
  {
    tab: "leadership",
    href: "/dashboard/tv-control?tab=leadership",
    label: "Imams & Trustees",
    icon: Users,
  },
  {
    tab: "donation",
    href: "/dashboard/tv-control?tab=donation",
    label: "Donations & Gift Aid",
    icon: Heart,
  },
  {
    tab: "faq",
    href: "/dashboard/tv-control?tab=faq",
    label: "FAQs & Visitor Guide",
    icon: HelpCircle,
  },
  {
    tab: "location-footer",
    href: "/dashboard/tv-control?tab=location-footer",
    label: "Location & Footer",
    icon: MapPin,
  },
];

function SidebarNavLinks({ onSelect }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentTab = searchParams.get("tab") || "salah-tv";

  return (
    <div className="space-y-1">
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const active =
          pathname === "/dashboard/tv-control" && currentTab === item.tab;
        return (
          <Link
            key={item.tab}
            href={item.href}
            onClick={onSelect}
            className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-bold transition ${
              active
                ? "border border-amber-400/40 bg-amber-400/15 text-amber-300"
                : "text-slate-300 hover:bg-white/5 hover:text-white"
            }`}
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </div>
  );
}

function AdminSignInView({ onSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSubmitting(true);

    try {
      const { error } = await authClient.signIn.email({
        email: email.trim(),
        password,
      });

      if (error) {
        setErrorMsg(error.message || "Invalid email or password.");
      } else if (onSuccess) {
        await onSuccess();
      }
    } catch (err) {
      setErrorMsg(
        err?.message ||
          "Unable to reach the Mosque server. Please verify the Express API is running."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#040a08] px-4 py-10 text-white">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 25%, rgba(217, 167, 74, 0.14) 0%, transparent 50%), radial-gradient(circle at 20% 80%, rgba(16, 185, 129, 0.10) 0%, transparent 50%)",
        }}
      />

      <div className="relative z-10 w-full max-w-md rounded-3xl border border-white/15 bg-gradient-to-b from-white/[0.08] to-[#081511]/95 p-7 sm:p-9 shadow-2xl backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-400/35 bg-amber-400/15 text-amber-300">
            <Compass className="h-6 w-6" />
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
              Mosque Admin Portal
            </p>
            <h1 className="text-lg font-extrabold text-white">
              {siteConfig.shortName}
            </h1>
          </div>
        </div>

        <p className="mt-4 text-sm text-slate-300">
          Sign in with your Better Auth Admin or Super Admin account to manage
          all mosque website sections, Salah times, and 36&quot;+ hall TV
          screens.
        </p>

        {errorMsg && (
          <div className="mt-4 rounded-2xl border border-rose-400/40 bg-rose-500/15 px-4 py-3 text-sm font-medium text-rose-200">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-300">
              Admin Email
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@alnoor-mosque.org.uk"
                className="w-full rounded-xl border border-white/15 bg-black/45 py-3 pl-10 pr-4 text-sm text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-300">
              Password
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-xl border border-white/15 bg-black/45 py-3 pl-10 pr-4 text-sm text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-5 py-3.5 text-sm font-extrabold text-slate-950 shadow-lg transition hover:from-amber-300 hover:to-amber-400 disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Signing In...</span>
              </>
            ) : (
              <>
                <ShieldCheck className="h-4 w-4" />
                <span>Sign In to Dashboard</span>
              </>
            )}
          </button>
        </form>

        <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-slate-400">
          <Link href="/" className="hover:text-amber-300 transition">
            ← Public Website
          </Link>
          <Link href="/tv" className="hover:text-amber-300 transition">
            Open TV Display →
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function DashboardShell({ children }) {
  const { data: session, isPending, refetch } = authClient.useSession();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  const handleSignOut = async () => {
    setSigningOut(true);
    try {
      await authClient.signOut();
      if (refetch) await refetch();
    } finally {
      setSigningOut(false);
    }
  };

  if (isPending) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#040a08] text-white">
        <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.04] px-6 py-4">
          <Loader2 className="h-5 w-5 animate-spin text-amber-400" />
          <span className="text-sm font-semibold text-slate-200">
            Verifying Mosque Admin session...
          </span>
        </div>
      </div>
    );
  }

  if (!session?.user) {
    return <AdminSignInView onSuccess={refetch} />;
  }

  if (!hasAdminRole(session.user)) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#040a08] px-4 text-white">
        <div className="w-full max-w-md rounded-3xl border border-rose-400/35 bg-[#081511] p-8 text-center shadow-2xl">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-500/20 text-rose-300">
            <ShieldAlert className="h-7 w-7" />
          </span>
          <h1 className="mt-4 text-xl font-extrabold text-white">
            Admin Access Required
          </h1>
          <p className="mt-2 text-sm text-slate-300">
            You are signed in as{" "}
            <strong className="text-amber-300">{session.user.email}</strong>{" "}
            (role: <code className="text-rose-300">{session.user.role || "user"}</code>),
            which does not have permission to manage the Mosque CMS.
          </p>
          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleSignOut}
              disabled={signingOut}
              className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-2.5 text-sm font-extrabold text-slate-950 hover:bg-amber-300"
            >
              <LogOut className="h-4 w-4" />
              <span>Sign Out</span>
            </button>
            <Link
              href="/"
              className="rounded-xl border border-white/15 px-5 py-2.5 text-sm font-semibold text-slate-200 hover:border-amber-400/40"
            >
              Return Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between overflow-y-auto">
      <div>
        <div className="flex items-center gap-3 border-b border-white/10 px-5 py-5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-400/35 bg-amber-400/15 text-amber-300">
            <Compass className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-extrabold text-white">
              {siteConfig.shortName}
            </p>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-amber-300/90">
              Mosque CMS Portal
            </p>
          </div>
        </div>

        <nav className="space-y-1.5 p-4">
          <p className="px-3 pb-1 text-[10px] font-bold uppercase tracking-widest text-slate-500">
            Content Sections
          </p>
          <Suspense
            fallback={
              <div className="space-y-1.5 px-2 py-1 text-xs text-slate-400">
                Loading sections...
              </div>
            }
          >
            <SidebarNavLinks onSelect={() => setMobileMenuOpen(false)} />
          </Suspense>

          <div className="my-4 border-t border-white/10 pt-4 space-y-1.5">
            <p className="px-3 text-[10px] font-bold uppercase tracking-widest text-slate-500">
              Live Screens
            </p>
            <Link
              href="/tv"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-300 transition hover:bg-white/5 hover:text-emerald-300"
            >
              <span className="flex items-center gap-3">
                <Tv className="h-4 w-4 text-emerald-400" />
                <span>36&quot;+ Hall TV View</span>
              </span>
              <ExternalLink className="h-3.5 w-3.5 opacity-60" />
            </Link>
            <Link
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-300 transition hover:bg-white/5 hover:text-amber-200"
            >
              <span className="flex items-center gap-3">
                <Globe className="h-4 w-4 text-amber-400" />
                <span>Public Homepage</span>
              </span>
              <ExternalLink className="h-3.5 w-3.5 opacity-60" />
            </Link>
          </div>
        </nav>
      </div>

      <div className="border-t border-white/10 p-4">
        <div className="rounded-2xl border border-white/10 bg-black/35 p-3.5">
          <p className="truncate text-xs font-bold text-white">
            {session.user.name || "Mosque Admin"}
          </p>
          <p className="truncate text-[11px] text-slate-400">
            {session.user.email}
          </p>
          <span className="mt-2 inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
            <ShieldCheck className="h-3 w-3" />
            {session.user.role}
          </span>
        </div>

        <button
          type="button"
          onClick={handleSignOut}
          disabled={signingOut}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-bold text-slate-200 transition hover:border-rose-400/45 hover:bg-rose-500/10 hover:text-rose-200 disabled:opacity-50"
        >
          <LogOut className="h-4 w-4" />
          <span>{signingOut ? "Signing Out..." : "Sign Out"}</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#040a08] text-white">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-white/10 bg-[#07120f] lg:block">
        <div className="sticky top-0 h-screen">{sidebarContent}</div>
      </aside>

      {/* Mobile Top Bar & Drawer */}
      <div className="flex flex-1 flex-col min-w-0">
        <div className="flex items-center justify-between border-b border-white/10 bg-[#07120f] px-4 py-3 lg:hidden">
          <div className="flex items-center gap-2.5">
            <Compass className="h-5 w-5 text-amber-400" />
            <span className="text-sm font-extrabold text-white">
              {siteConfig.shortName} CMS
            </span>
          </div>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((o) => !o)}
            className="rounded-lg border border-white/15 p-2 text-slate-200"
            aria-label="Toggle dashboard navigation"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <div className="w-64 bg-[#07120f] border-r border-white/15 shadow-2xl">
              {sidebarContent}
            </div>
            <div
              className="flex-1 bg-black/60 backdrop-blur-sm"
              onClick={() => setMobileMenuOpen(false)}
            />
          </div>
        )}

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 2xl:px-10">
          <div className="mx-auto w-full max-w-[94vw] 2xl:max-w-[1760px]">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
