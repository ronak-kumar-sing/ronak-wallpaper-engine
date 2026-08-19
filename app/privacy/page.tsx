import type { Metadata } from "next"
import Link from "next/link"
import {
  Shield,
  Lock,
  EyeOff,
  HardDrive,
  KeyRound,
  ExternalLink,
  Mail,
  ArrowLeft,
  Calendar,
  UserCheck,
} from "lucide-react"

export const metadata: Metadata = {
  title: "Privacy Policy — Ronak Wallpaper Engine",
  description:
    "Privacy Policy for Ronak Wallpaper Engine. Learn how your Pinterest authentication and board data are handled locally and securely on macOS.",
}

export default function PrivacyPolicyPage() {
  const lastUpdated = "August 19, 2026"

  const sections = [
    { id: "introduction", title: "1. Introduction" },
    { id: "information-accessed", title: "2. Information We Access" },
    { id: "how-information-used", title: "3. How Information Is Used" },
    { id: "data-storage", title: "4. Data Storage" },
    { id: "pinterest-data", title: "5. Pinterest Data" },
    { id: "data-sharing", title: "6. Data Sharing" },
    { id: "data-retention", title: "7. Data Retention" },
    { id: "revoking-access", title: "8. Revoking Access" },
    { id: "childrens-privacy", title: "9. Children's Privacy" },
    { id: "changes-to-policy", title: "10. Changes to This Privacy Policy" },
    { id: "contact", title: "11. Contact" },
  ]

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
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-xs font-medium">
          <Shield className="w-3.5 h-3.5" />
          Privacy First Architecture
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
          Privacy Policy — Ronak Wallpaper Engine
        </h1>
        <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            Last Updated: {lastUpdated}
          </span>
          <span>•</span>
          <span className="flex items-center gap-1.5">
            <UserCheck className="w-3.5 h-3.5" />
            Developer: Ronak
          </span>
          <span>•</span>
          <span>Independent macOS Application</span>
        </div>
      </div>

      {/* Quick Jump Index */}
      <div className="p-5 rounded-2xl bg-secondary/40 border border-border mb-12">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
          Table of Contents
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-xs">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="text-muted-foreground hover:text-primary transition-colors py-0.5"
            >
              {s.title}
            </a>
          ))}
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          PRIVACY POLICY CONTENT SECTIONS
         ───────────────────────────────────────────────────────────── */}
      <div className="space-y-12 text-sm leading-relaxed text-foreground/90">
        {/* 1. Introduction */}
        <section id="introduction" className="scroll-mt-24 space-y-3">
          <h2 className="text-xl font-bold text-foreground tracking-tight flex items-center gap-2">
            <span className="text-primary font-mono text-base">01.</span>
            Introduction
          </h2>
          <p>
            This Privacy Policy describes how <strong>Ronak Wallpaper Engine</strong> handles information when users interact with and use the application. Ronak Wallpaper Engine is a native macOS wallpaper rotation utility created as an independent personal project by developer Ronak.
          </p>
          <p>
            We are committed to user privacy and designed this application around the principle of minimal data access: only retrieving the exact information necessary to provide the core desktop wallpaper rotation feature and keeping your preferences strictly local to your Mac.
          </p>
        </section>

        {/* 2. Information We Access */}
        <section id="information-accessed" className="scroll-mt-24 space-y-3">
          <h2 className="text-xl font-bold text-foreground tracking-tight flex items-center gap-2">
            <span className="text-primary font-mono text-base">02.</span>
            Information We Access
          </h2>
          <p>
            The application accesses information from your Pinterest account <strong>only after you explicitly grant permission</strong> through Pinterest's official OAuth 2.0 authorization dialog.
          </p>
          <p>The application may access the following data:</p>
          <ul className="list-disc pl-5 space-y-1.5 text-muted-foreground">
            <li>
              <strong className="text-foreground">Authentication Information:</strong> OAuth access tokens required to communicate securely with Pinterest's official API on your behalf.
            </li>
            <li>
              <strong className="text-foreground">Authorized Pinterest Boards:</strong> Board identifiers and titles so you can choose which board will serve as your wallpaper gallery.
            </li>
            <li>
              <strong className="text-foreground">Authorized Pins:</strong> Pin metadata associated with the selected board.
            </li>
            <li>
              <strong className="text-foreground">Image Information:</strong> High-resolution image URLs, dimensions, and visual assets associated with Pins in the authorized board.
            </li>
          </ul>
          <p className="text-xs bg-secondary/50 p-3.5 rounded-xl border border-border/60">
            <strong>Strict Scope Limitation:</strong> Only information strictly required for the application's wallpaper fetching and rotation functionality is accessed. The application does not request permissions to post, edit, or manage social graphs.
          </p>
        </section>

        {/* 3. How Information Is Used */}
        <section id="how-information-used" className="scroll-mt-24 space-y-3">
          <h2 className="text-xl font-bold text-foreground tracking-tight flex items-center gap-2">
            <span className="text-primary font-mono text-base">03.</span>
            How Information Is Used
          </h2>
          <p>Pinterest data accessed by Ronak Wallpaper Engine is used solely to:</p>
          <ul className="list-disc pl-5 space-y-1.5 text-muted-foreground">
            <li>Display your authorized boards and Pins within the application interface.</li>
            <li>Allow you to select a specific Pinterest board as your active wallpaper source.</li>
            <li>Retrieve wallpaper image files and image dimensions suitable for your Mac's screen resolution.</li>
            <li>Automatically set and rotate desktop wallpapers on your Mac according to your configured schedule.</li>
          </ul>
          <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-900 dark:text-amber-200 text-xs">
            <strong>Clear Prohibition:</strong> We do not use your Pinterest data for advertising, user profiling, marketing, machine learning training, tracking, or selling to third parties.
          </div>
        </section>

        {/* 4. Data Storage */}
        <section id="data-storage" className="scroll-mt-24 space-y-3">
          <h2 className="text-xl font-bold text-foreground tracking-tight flex items-center gap-2">
            <span className="text-primary font-mono text-base">04.</span>
            Data Storage
          </h2>
          <p>The application is architected with local-first storage on your macOS device:</p>
          <ul className="list-disc pl-5 space-y-1.5 text-muted-foreground">
            <li>
              <strong className="text-foreground">Local Settings:</strong> Application configurations (selected board, rotation intervals, launch preferences) are stored locally on the user's Mac.
            </li>
            <li>
              <strong className="text-foreground">Authentication Credentials:</strong> Authentication tokens are stored securely using macOS Keychain where applicable.
            </li>
            <li>
              <strong className="text-foreground">Local Image Cache:</strong> Wallpaper image files may be temporarily cached locally in the user's local application cache directory so that macOS can load them as desktop backgrounds without re-downloading identical images on every cycle.
            </li>
            <li>
              <strong className="text-foreground">No Central Database:</strong> The application does not operate a central server or user database for this personal-use version.
            </li>
            <li>
              <strong className="text-foreground">No Data Sale:</strong> The application does not sell, trade, or monetize personal information.
            </li>
          </ul>
          <p className="text-xs text-muted-foreground italic">
            Note: Security mechanisms rely on standard macOS operating system features (such as macOS Keychain and local file system sandboxing) rather than proprietary external servers.
          </p>
        </section>

        {/* 5. Pinterest Data */}
        <section id="pinterest-data" className="scroll-mt-24 space-y-3">
          <h2 className="text-xl font-bold text-foreground tracking-tight flex items-center gap-2">
            <span className="text-primary font-mono text-base">05.</span>
            Pinterest Data & External Platform Policy
          </h2>
          <p>
            Pinterest data is accessed exclusively through Pinterest's official API and only according to the explicit permissions granted by the user during authorization.
          </p>
          <p>
            Your use of Pinterest is subject to Pinterest's own terms and policies. For information on how Pinterest collects and processes your information, please review the official Pinterest Privacy Policy:
          </p>
          <div className="pt-1">
            <a
              href="https://policy.pinterest.com/en/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-secondary hover:bg-secondary/80 border border-border text-xs font-medium text-foreground transition-colors"
            >
              <span>https://policy.pinterest.com/en/privacy-policy</span>
              <ExternalLink className="w-3.5 h-3.5 text-primary" />
            </a>
          </div>
          <p className="text-xs text-muted-foreground">
            Ronak Wallpaper Engine is an independent developer utility and is not affiliated with, sponsored by, or endorsed by Pinterest, Inc.
          </p>
        </section>

        {/* 6. Data Sharing */}
        <section id="data-sharing" className="scroll-mt-24 space-y-3">
          <h2 className="text-xl font-bold text-foreground tracking-tight flex items-center gap-2">
            <span className="text-primary font-mono text-base">06.</span>
            Data Sharing
          </h2>
          <p>
            Ronak Wallpaper Engine does <strong>not</strong> sell, rent, lease, or share user information with third-party advertising networks, data brokers, or external entities.
          </p>
          <p>
            No user Pinterest data is intentionally transmitted or shared with third parties, except where technically required for direct communication between your Mac client and Pinterest's official API servers to complete authentication and retrieve your requested Pin images.
          </p>
        </section>

        {/* 7. Data Retention */}
        <section id="data-retention" className="scroll-mt-24 space-y-3">
          <h2 className="text-xl font-bold text-foreground tracking-tight flex items-center gap-2">
            <span className="text-primary font-mono text-base">07.</span>
            Data Retention
          </h2>
          <p>
            Because data is stored locally on the user's Mac:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-muted-foreground">
            <li>Locally cached wallpaper images can be removed at any time through the application settings or by clearing the application's local cache directory.</li>
            <li>Stored authentication tokens remain in local secure storage until the user signs out or uninstalls the application.</li>
            <li>Pinterest authorization can be revoked at any time by the user.</li>
          </ul>
        </section>

        {/* 8. Revoking Access */}
        <section id="revoking-access" className="scroll-mt-24 space-y-3">
          <h2 className="text-xl font-bold text-foreground tracking-tight flex items-center gap-2">
            <span className="text-primary font-mono text-base">08.</span>
            Revoking Access & Disconnecting
          </h2>
          <p>You maintain full control over your Pinterest account connection at all times:</p>
          <ol className="list-decimal pl-5 space-y-1.5 text-muted-foreground">
            <li>
              <strong className="text-foreground">Within the Application:</strong> You can click "Disconnect Account" or "Sign Out" in the application settings to delete all locally stored tokens and board selections.
            </li>
            <li>
              <strong className="text-foreground">Through Pinterest:</strong> You can revoke access directly through your Pinterest account settings under the "Apps" or "Security" section at any time. Once revoked, the application will no longer be able to access your Pinterest data.
            </li>
          </ol>
        </section>

        {/* 9. Children's Privacy */}
        <section id="childrens-privacy" className="scroll-mt-24 space-y-3">
          <h2 className="text-xl font-bold text-foreground tracking-tight flex items-center gap-2">
            <span className="text-primary font-mono text-base">09.</span>
            Children's Privacy
          </h2>
          <p>
            Ronak Wallpaper Engine is a general-purpose desktop utility and is not directed at children under the age of 13. The application does not knowingly collect or solicit personal information from children.
          </p>
        </section>

        {/* 10. Changes to This Privacy Policy */}
        <section id="changes-to-policy" className="scroll-mt-24 space-y-3">
          <h2 className="text-xl font-bold text-foreground tracking-tight flex items-center gap-2">
            <span className="text-primary font-mono text-base">10.</span>
            Changes to This Privacy Policy
          </h2>
          <p>
            This Privacy Policy may be updated periodically to reflect improvements, new application features, or changes in applicable privacy regulations. When updates occur, the "Last Updated" date at the top of this page will be updated accordingly.
          </p>
        </section>

        {/* 11. Contact */}
        <section id="contact" className="scroll-mt-24 space-y-3">
          <h2 className="text-xl font-bold text-foreground tracking-tight flex items-center gap-2">
            <span className="text-primary font-mono text-base">11.</span>
            Contact Information
          </h2>
          <p>
            If you have questions, feedback, or concerns regarding this Privacy Policy or the data practices of Ronak Wallpaper Engine, please contact the developer:
          </p>
          <div className="p-5 rounded-2xl bg-secondary/40 border border-border space-y-2">
            <div className="text-sm font-semibold text-foreground">
              Developer: Ronak
            </div>
            <div className="text-xs text-muted-foreground">
              Application: Ronak Wallpaper Engine
            </div>
            <div className="text-xs text-muted-foreground flex items-center gap-1.5 pt-1">
              <Mail className="w-3.5 h-3.5 text-primary" />
              <span>Contact Email:</span>
              <a
                href="mailto:contact@ronakwallpaper.app"
                className="font-medium text-foreground hover:underline"
              >
                contact@ronakwallpaper.app
              </a>
            </div>
            <p className="text-[11px] text-muted-foreground pt-1">
              You may also reach out via our dedicated{" "}
              <Link href="/contact" className="text-primary hover:underline">
                Contact Page
              </Link>
              .
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}
