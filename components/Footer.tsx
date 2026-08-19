import React from "react"
import Link from "next/link"
import { RonakAppIcon } from "@/components/RonakAppIcon"
import { Shield, Mail, ExternalLink } from "lucide-react"

export function Footer() {
  return (
    <footer className="w-full border-t border-border/40 bg-secondary/30 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <RonakAppIcon size={28} />
              <span className="font-semibold text-base tracking-tight text-foreground">
                Ronak Wallpaper Engine
              </span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed max-w-sm">
              A lightweight native macOS wallpaper utility designed to rotate desktop wallpapers from your authorized Pinterest boards on your schedule.
            </p>
            <div className="pt-1">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground bg-secondary px-2.5 py-1 rounded-md border border-border/50">
                Personal Developer Project by Ronak
              </span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
                  Homepage
                </Link>
              </li>
              <li>
                <Link href="/#features" className="text-muted-foreground hover:text-foreground transition-colors">
                  Key Features
                </Link>
              </li>
              <li>
                <Link href="/#how-it-works" className="text-muted-foreground hover:text-foreground transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/#disclosure" className="text-muted-foreground hover:text-foreground transition-colors">
                  Pinterest Disclosure
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Contact */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground">
              Legal & Support
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link
                  href="/privacy"
                  className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Shield className="w-3.5 h-3.5" />
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  Contact Developer
                </Link>
              </li>
              <li>
                <a
                  href="https://policy.pinterest.com/en/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
                >
                  Pinterest Privacy Policy
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal bar */}
        <div className="pt-6 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1">
            <span>Ronak Wallpaper Engine © 2026 Ronak</span>
            <span className="text-border">•</span>
            <Link href="/privacy" className="hover:text-foreground transition-colors underline-offset-2 hover:underline">
              Privacy Policy
            </Link>
            <span className="text-border">•</span>
            <Link href="/contact" className="hover:text-foreground transition-colors underline-offset-2 hover:underline">
              Contact
            </Link>
          </div>

          <div className="text-center sm:text-right text-[11px] text-muted-foreground/80">
            Independent application. Not affiliated with or endorsed by Pinterest, Inc.
          </div>
        </div>
      </div>
    </footer>
  )
}
