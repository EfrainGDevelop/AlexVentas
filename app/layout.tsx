import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import "./globals.css"

export const metadata: Metadata = {
  title: "ALEX VENTAS FF - Diamantes para Free Fire",
  description: "La mejor tienda de diamantes para Free Fire. Entrega rápida, precios justos y soporte 24/7.",
  generator: "v0.app",
  keywords: "free fire, diamantes, alex ventas ff, garena, mobile gaming",
  authors: [{ name: "ALEX VENTAS FF" }],
  openGraph: {
    title: "ALEX VENTAS FF - Diamantes para Free Fire",
    description: "La mejor tienda de diamantes para Free Fire. Entrega rápida, precios justos y soporte 24/7.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>{children}</body>
    </html>
  )
}
