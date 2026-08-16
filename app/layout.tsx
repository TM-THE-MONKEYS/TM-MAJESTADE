import type React from "react"
import type { Metadata } from "next"
import { Inter, Geist_Mono, Playfair_Display } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _inter = Inter({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })
const _playfair = Playfair_Display({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Majestade Personalizados | Brindes Personalizados para Empresas e Eventos",
  description:
    "Brindes personalizados de alta qualidade para empresas, eventos e presentes especiais. Canecas, camisetas, kits corporativos, squeezes e muito mais. Solicite um orçamento com a Majestade Personalizados.",
  keywords: [
    "brindes personalizados",
    "brindes corporativos",
    "canecas personalizadas",
    "camisetas personalizadas",
    "kits corporativos",
    "squeezes personalizados",
    "brindes para eventos",
    "brindes para empresas",
    "presentes personalizados",
    "endomarketing",
    "brinde promocional",
    "sacolas personalizadas",
  ],
  openGraph: {
    title: "Majestade Personalizados | Brindes Personalizados para Empresas e Eventos",
    description:
      "Brindes personalizados de alta qualidade para empresas, eventos e presentes especiais. Solicite um orçamento com a Majestade Personalizados.",
    locale: "pt_BR",
    type: "website",
    siteName: "Majestade Personalizados",
  },
  twitter: {
    card: "summary_large_image",
    title: "Majestade Personalizados | Brindes Personalizados",
    description:
      "Brindes personalizados de alta qualidade para empresas, eventos e presentes especiais. Solicite seu orçamento.",
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-icon.png" }],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
