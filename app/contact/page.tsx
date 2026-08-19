import type { Metadata } from "next"
import Link from "next/link"
import {
  Mail,
  ArrowLeft,
  User,
  Shield,
  HelpCircle,
  Laptop,
  CheckCircle2,
  ExternalLink,
} from "lucide-react"
import { RonakAppIcon } from "@/components/RonakAppIcon"

export const metadata: Metadata = {
  title: "Contact — Ronak Wallpaper Engine",
  description:
    "Contact Ronak, the developer of Ronak Wallpaper Engine. Direct support and inquiries regarding privacy, features, and feedback.",
}

export default function ContactPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      {/* Back button */}
      <div className="mb-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors group"
        >
          <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
          Back to Homepage
        </Link>
      </div>

      {/* Header */}
      <div className="border-b border-border pb-8 mb-10 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 text-xs font-medium">
          <Mail className="w-3.5 h-3.5" />
          Direct Developer Support
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
          Contact Developer
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed">
          Have a question about Ronak Wallpaper Engine, need clarification on our Privacy Policy, or want to share feedback? You can contact the developer directly.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Main Contact Card */}
        <div className="md:col-span-7 space-y-6">
          <div className="p-6 sm:p-8 rounded-3xl bg-card border border-border/80 shadow-xs space-y-6">
            <div className="flex items-center gap-3.5">
              <RonakAppIcon size={44} />
              <div>
                <h2 className="text-lg font-bold text-foreground tracking-tight">
                  Ronak Wallpaper Engine
                </h2>
                <span className="text-xs text-muted-foreground">
                  Personal macOS Developer Project
                </span>
              </div>
            </div>

            <div className="space-y-4 text-xs sm:text-sm">
              <div className="p-4 rounded-2xl bg-secondary/40 border border-border/60 space-y-1.5">
                <span className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                  Lead Developer
                </span>
                <div className="flex items-center gap-2 font-medium text-foreground text-sm">
                  <User className="w-4 h-4 text-primary" />
                  <span>Ronak</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-secondary/40 border border-border/60 space-y-1.5">
                <span className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                  Email Inquiries
                </span>
                <div className="flex items-center gap-2 font-medium text-foreground text-sm">
                  <Mail className="w-4 h-4 text-primary" />
                  <a
                    href="mailto:contact@ronakwallpaper.app"
                    className="hover:underline text-primary"
                  >
                    contact@ronakwallpaper.app
                  </a>
                </div>
                <p className="text-[11px] text-muted-foreground pt-1">
                  For privacy queries, technical questions, or general feedback.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-secondary/40 border border-border/60 space-y-1.5">
                <span className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                  Project Status
                </span>
                <div className="flex items-center gap-2 text-xs text-foreground font-medium">
                  <Laptop className="w-4 h-4 text-primary" />
                  <span>macOS Utility (In Active Development / Coming Soon)</span>
                </div>
              </div>
            </div>

            {/* Note regarding email / response */}
            <div className="text-xs text-muted-foreground leading-relaxed pt-2 border-t border-border/60">
              <p>
                As this is an independent personal project, emails are monitored and answered directly by the developer. Please include &ldquo;Ronak Wallpaper Engine&rdquo; in your subject line for faster routing.
              </p>
            </div>
          </div>
        </div>

        {/* Sidebar Help Cards */}
        <div className="md:col-span-5 space-y-5">
          {/* Privacy inquiries card */}
          <div className="p-5 rounded-2xl bg-secondary/40 border border-border space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
              <Shield className="w-4 h-4 text-emerald-500" />
              <span>Privacy & Data Inquiries</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              If you have any questions regarding how your Pinterest tokens or board data are handled locally on your Mac, please review our comprehensive policy.
            </p>
            <Link
              href="/privacy"
              className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
            >
              View Privacy Policy
              <ArrowLeft className="w-3 h-3 rotate-180" />
            </Link>
          </div>

          {/* Pinterest Notice */}
          <div className="p-5 rounded-2xl bg-secondary/40 border border-border space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
              <HelpCircle className="w-4 h-4 text-primary" />
              <span>Platform Affiliation</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Ronak Wallpaper Engine is an independent developer project and is not affiliated with, sponsored by, or endorsed by Pinterest, Inc.
            </p>
            <a
              href="https://policy.pinterest.com/en/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground"
            >
              Pinterest Privacy Policy
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
