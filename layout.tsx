import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "WebGen — Générateur de sites IA",
  description: "Créez des sites web professionnels en quelques secondes avec l'IA",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className="dark">
      <body>{children}</body>
    </html>
  )
}
