import React from "react"
import Link from "next/link"
import { PipelinePreview } from "@/components/PipelinePreview"
import { RonakAppIcon } from "@/components/RonakAppIcon"
import {
  FolderHeart,
  RefreshCw,
  Cpu,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  Clock,
  ArrowRight,
  Sparkles,
  Lock,
  HardDrive,
  Info,
  ChevronRight,
  ExternalLink,
} from "lucide-react"

export default function HomePage() {
  return (
    <div className="w-full space-y-24 pb-20">
      {/* ─────────────────────────────────────────────────────────────
          1. HERO SECTION
         ───────────────────────────────────────────────────────────── */}
      <section className="relative pt-12 sm:pt-20 lg:pt-24 overflow-hidden">
        {/* Subtle macOS Glow Backdrop */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -z-10 w-[600px] h-[350px] bg-gradient-to-tr from-blue-500/15 via-indigo-500/10 to-purple-500/15 blur-[100px] rounded-full pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-5">
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary/80 border border-border text-xs font-medium text-foreground backdrop-blur-md shadow-xs animate-in fade-in zoom-in-95 duration-500">
              <RonakAppIcon size={18} />
              <span className="text-muted-foreground">macOS Utility</span>
              <span className="w-1 h-1 rounded-full bg-border" />
              <span className="font-semibold text-primary">[ Coming Soon ]</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.1]">
              Ronak Wallpaper Engine
            </h1>

            {/* Tagline */}
            <p className="text-xl sm:text-2xl font-medium text-foreground/90 leading-snug">
              Your Pinterest boards, automatically turned into beautiful desktop wallpapers.
            </p>

            {/* Description */}
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Connect your Pinterest account, choose a board, and let your Mac automatically rotate
              wallpapers on your schedule.
            </p>

            {/* CTA Buttons */}
            <div className="pt-3 flex flex-wrap items-center justify-center gap-3.5">
              <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-medium text-xs sm:text-sm shadow-md cursor-default opacity-90">
                <span> Native macOS Application</span>
                <span className="px-2 py-0.5 rounded-md bg-primary-foreground/20 text-[10px] uppercase font-mono tracking-wider">
                  In Development
                </span>
              </div>
              <Link
                href="#how-it-works"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-secondary/80 hover:bg-secondary text-foreground text-xs sm:text-sm font-medium border border-border/80 transition-colors shadow-xs"
              >
                <span>How It Works</span>
                <ArrowRight className="w-3.5 h-3.5 text-muted-foreground" />
              </Link>
            </div>
          </div>

          {/* ─────────────────────────────────────────────────────────────
              PIPELINE VISUAL REPRESENTATION:
              Pinterest Board ↓ Wallpaper ↓ Scheduler ↓ Your Mac
             ───────────────────────────────────────────────────────────── */}
          <div className="mt-14 sm:mt-18">
            <div className="text-center mb-5">
              <span className="text-[11px] font-mono font-semibold uppercase tracking-widest text-muted-foreground">
                Visual Architecture Pipeline
              </span>
            </div>
            <PipelinePreview />
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          2. FEATURES SECTION
         ───────────────────────────────────────────────────────────── */}
      <section id="features" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <span className="text-xs font-mono font-semibold text-primary uppercase tracking-wider">
            Engine Capabilities
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Built Specifically for macOS
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground">
            A native, focused wallpaper manager engineered with simplicity, privacy, and zero clutter.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {/* Feature 1: Pinterest Boards */}
          <div className="relative group p-6 sm:p-7 rounded-3xl bg-card border border-border/70 shadow-xs hover:shadow-md hover:border-primary/30 transition-all duration-300">
            <div className="w-11 h-11 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-600 dark:text-blue-400 mb-4 group-hover:scale-105 transition-transform">
              <FolderHeart className="w-5 h-5" />
            </div>
            <h3 className="text-base font-semibold text-foreground tracking-tight mb-2">
              Pinterest Boards
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Connect your Pinterest account and select the board you want to use as your wallpaper source.
            </p>
            <div className="mt-4 pt-4 border-t border-border/40 flex items-center gap-1.5 text-[11px] text-muted-foreground font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
              <span>Direct authorized board synchronization</span>
            </div>
          </div>

          {/* Feature 2: Automatic Rotation */}
          <div className="relative group p-6 sm:p-7 rounded-3xl bg-card border border-border/70 shadow-xs hover:shadow-md hover:border-primary/30 transition-all duration-300">
            <div className="w-11 h-11 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-4 group-hover:scale-105 transition-transform">
              <RefreshCw className="w-5 h-5" />
            </div>
            <h3 className="text-base font-semibold text-foreground tracking-tight mb-2">
              Automatic Rotation
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Automatically change your desktop wallpaper according to your selected schedule.
            </p>
            <div className="mt-4 pt-4 border-t border-border/40 flex items-center gap-1.5 text-[11px] text-muted-foreground font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
              <span>Configurable intervals (minutes, hours, daily)</span>
            </div>
          </div>

          {/* Feature 3: Runs in the Background */}
          <div className="relative group p-6 sm:p-7 rounded-3xl bg-card border border-border/70 shadow-xs hover:shadow-md hover:border-primary/30 transition-all duration-300">
            <div className="w-11 h-11 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-600 dark:text-purple-400 mb-4 group-hover:scale-105 transition-transform">
              <Cpu className="w-5 h-5" />
            </div>
            <h3 className="text-base font-semibold text-foreground tracking-tight mb-2">
              Runs in the Background
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              The macOS application is designed to run quietly in the menu bar.
            </p>
            <div className="mt-4 pt-4 border-t border-border/40 flex items-center gap-1.5 text-[11px] text-muted-foreground font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
              <span>Zero dock distraction, lightweight memory footprint</span>
            </div>
          </div>

          {/* Feature 4: Local & Private */}
          <div className="relative group p-6 sm:p-7 rounded-3xl bg-card border border-border/70 shadow-xs hover:shadow-md hover:border-primary/30 transition-all duration-300">
            <div className="w-11 h-11 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-4 group-hover:scale-105 transition-transform">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-base font-semibold text-foreground tracking-tight mb-2">
              Local & Private
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              The application is designed to minimize data collection and keep application settings locally on the user's Mac.
            </p>
            <div className="mt-4 pt-4 border-t border-border/40 flex items-center gap-1.5 text-[11px] text-muted-foreground font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
              <span>No external analytics, no user tracking databases</span>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          3. HOW IT WORKS (3-STEP)
         ───────────────────────────────────────────────────────────── */}
      <section id="how-it-works" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="p-8 sm:p-10 lg:p-12 rounded-3xl bg-secondary/40 border border-border/80">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <span className="text-xs font-mono font-semibold text-primary uppercase tracking-wider">
              Simple 3-Step Setup
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              How It Works
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Get automatic rotating Pinterest wallpapers configured on your Mac in under a minute.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Step 1 */}
            <div className="relative p-6 rounded-2xl bg-card border border-border shadow-xs flex flex-col justify-between">
              <div>
                <div className="text-xs font-mono font-bold text-primary mb-3">
                  01 — Connect
                </div>
                <h3 className="text-base font-semibold text-foreground mb-2">
                  Authorize Account
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Connect your Pinterest account through Pinterest's official authorization flow.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-border/50 text-[11px] text-muted-foreground">
                Secure standard OAuth 2.0 authentication
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative p-6 rounded-2xl bg-card border border-border shadow-xs flex flex-col justify-between">
              <div>
                <div className="text-xs font-mono font-bold text-primary mb-3">
                  02 — Choose
                </div>
                <h3 className="text-base font-semibold text-foreground mb-2">
                  Select Board
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Select one of your Pinterest boards.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-border/50 text-[11px] text-muted-foreground">
                Pick any of your curated public or private boards
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative p-6 rounded-2xl bg-card border border-border shadow-xs flex flex-col justify-between">
              <div>
                <div className="text-xs font-mono font-bold text-primary mb-3">
                  03 — Automate
                </div>
                <h3 className="text-base font-semibold text-foreground mb-2">
                  Set & Forget
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Choose a wallpaper rotation interval and let the application handle the rest.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-border/50 text-[11px] text-muted-foreground">
                Seamless background rotation on your schedule
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          4. SCOPE & TRANSPARENCY (DOES & DOES NOT DO)
         ───────────────────────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-10 rounded-3xl bg-card border border-border/80 shadow-xs">
          <div className="max-w-2xl mb-8 space-y-1.5">
            <span className="text-xs font-mono font-semibold text-primary uppercase tracking-wider">
              Product Scope & Transparency
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">
              What Ronak Wallpaper Engine Does (and Does Not Do)
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Clear technical boundaries demonstrating strictly minimal permissions and functionality.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* What It Does */}
            <div className="p-5 rounded-2xl bg-secondary/30 border border-border/60 space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="w-4 h-4" />
                <span>The Application Does:</span>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-500 font-bold">•</span>
                  <span>Read the authenticated user's own authorized Pinterest boards and Pins</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-500 font-bold">•</span>
                  <span>Retrieve high-resolution Pin image URLs for desktop wallpaper display</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-500 font-bold">•</span>
                  <span>Rotate macOS desktop wallpapers automatically based on local timer</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-500 font-bold">•</span>
                  <span>Store user preferences and tokens strictly locally on the user's Mac</span>
                </li>
              </ul>
            </div>

            {/* What It Does NOT Do */}
            <div className="p-5 rounded-2xl bg-secondary/30 border border-border/60 space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-rose-600 dark:text-rose-400">
                <XCircle className="w-4 h-4" />
                <span>The Application Does NOT:</span>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-rose-500 font-bold">•</span>
                  <span>Publish, create, or modify Pins or boards on Pinterest</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-rose-500 font-bold">•</span>
                  <span>Manage advertisements or commercial campaigns</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-rose-500 font-bold">•</span>
                  <span>Sell products, collect payments, or monetize data</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-rose-500 font-bold">•</span>
                  <span>Collect, broker, or sell any personal user data</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-rose-500 font-bold">•</span>
                  <span>Provide social networking or messaging functionality</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          5. PINTEREST DISCLOSURE SECTION
         ───────────────────────────────────────────────────────────── */}
      <section id="disclosure" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-6 sm:p-8 rounded-3xl bg-secondary/60 border border-border/80 backdrop-blur-md">
          <div className="flex flex-col sm:flex-row items-start gap-4">
            <div className="w-10 h-10 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
              <Info className="w-5 h-5" />
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-foreground tracking-tight">
                Pinterest Platform Disclosure & Trademark Notice
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Ronak Wallpaper Engine uses Pinterest's developer platform to access authorized Pinterest account data. Pinterest is a trademark of Pinterest, Inc. This application is an independent project and is not affiliated with or endorsed by Pinterest, Inc.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4 text-xs">
                <Link
                  href="/privacy"
                  className="font-medium text-primary hover:underline underline-offset-4 flex items-center gap-1"
                >
                  Read our full Privacy Policy
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
                <a
                  href="https://policy.pinterest.com/en/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground flex items-center gap-1"
                >
                  Pinterest's Official Privacy Policy
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
