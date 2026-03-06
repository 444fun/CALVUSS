import { Analytics } from "@vercel/analytics/next"
import { Metadata } from "next"
import "./styles.css"

export const metadata: Metadata = {
  title: "Nfumu Ngui",
  description: "Nfumu Ngui - Next.js Application with Vercel Web Analytics",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
