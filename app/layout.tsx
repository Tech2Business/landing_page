import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import "./globals.css"

export const metadata: Metadata = {
  title: "Tech2Business - Transformación Empresarial con IA",
  description:
    "Soluciones de inteligencia artificial personalizadas para empresas latinoamericanas. Optimiza procesos y genera ventajas competitivas sostenibles.",
  keywords: "inteligencia artificial, IA, transformación digital, Latinoamérica, automatización, análisis predictivo",
  authors: [{ name: "Tech2Business" }],
  creator: "Tech2Business",
  publisher: "Tech2Business",
  openGraph: {
    title: "Tech2Business - Transformación Empresarial con IA",
    description: "Soluciones de inteligencia artificial personalizadas para empresas latinoamericanas.",
    type: "website",
    locale: "es_ES",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tech2Business - Transformación Empresarial con IA",
    description: "Soluciones de inteligencia artificial personalizadas para empresas latinoamericanas.",
  },
  viewport: "width=device-width, initial-scale=1",
  robots: "index, follow",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>{children}</body>
    </html>
  )
}
