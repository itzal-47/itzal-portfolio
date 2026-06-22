import type React from "react"
import { Analytics } from "@vercel/analytics/next"
import type { Metadata, Viewport } from "next"
import { Inter, Fira_Code } from "next/font/google"
import "./globals.css"

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" })
const firaCode = Fira_Code({ variable: "--font-fira-code", subsets: ["latin"], display: "swap" })

export const metadata: Metadata = {
  title: "Itzal | Software Developer Portfolio",
  description:
    "Portefólio de José Eduardo Numa Canjo (Itzal). Desenvolvedor de software focado em automação, bots, Python, web, Flutter e o ecossistema Linux.",
  generator: "v0.app",
  openGraph: {
    type: "website",
    title: "Itzal | Software Developer Portfolio",
    description:
      "Portefólio de José Eduardo Numa Canjo (Itzal). Desenvolvedor de software focado em automação, bots, Python, web, Flutter e o ecossistema Linux.",
    url: "https://itzal.netlify.app/",
  },
}

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#0a0a0c",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-PT" className={`${inter.variable} ${firaCode.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
