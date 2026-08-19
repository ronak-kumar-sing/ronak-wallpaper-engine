import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { cn } from "@/lib/utils"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: "Ronak Wallpaper Engine — Automatic Pinterest Wallpapers for Mac",
    template: "%s | Ronak Wallpaper Engine",
  },
  description:
    "Ronak Wallpaper Engine automatically rotates desktop wallpapers from your authorized Pinterest boards on macOS.",
  keywords: [
    "macOS wallpaper",
    "Pinterest wallpaper",
    "wallpaper rotator",
    "Ronak Wallpaper Engine",
    "Mac desktop wallpapers",
    "Pinterest boards wallpaper",
  ],
  authors: [{ name: "Ronak" }],
  creator: "Ronak",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ronak-wallpaper-engine.vercel.app",
    title: "Ronak Wallpaper Engine — Automatic Pinterest Wallpapers for Mac",
    description:
      "Ronak Wallpaper Engine automatically rotates desktop wallpapers from your authorized Pinterest boards on macOS.",
    siteName: "Ronak Wallpaper Engine",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ronak Wallpaper Engine — Automatic Pinterest Wallpapers for Mac",
    description:
      "Ronak Wallpaper Engine automatically rotates desktop wallpapers from your authorized Pinterest boards on macOS.",
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased font-sans", inter.variable)}
    >
      <body className="min-h-screen flex flex-col bg-background text-foreground selection:bg-primary/20 selection:text-primary">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1 w-full">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
