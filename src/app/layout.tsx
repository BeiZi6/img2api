import type { Metadata } from "next"
import { cookies, headers } from "next/headers"
import { Cormorant_Garamond, EB_Garamond, IBM_Plex_Mono, Instrument_Serif } from "next/font/google"

import { Providers } from "@/components/providers"
import { Toaster } from "@/components/ui/sonner"
import { DEFAULT_LOCALE, getDocumentLang, LOCALE_COOKIE_KEY, resolveLocaleFrom, studioMessages } from "@/lib/i18n"
import "./globals.css"

const ebGaramond = EB_Garamond({
  variable: "--font-eb-garamond",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
})

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
})

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
})

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
})

export const metadata: Metadata = {
  title: "img2api · OpenAI-compatible Image WebUI",
  description:
    "Self-hosted, OpenAI-compatible image generation WebUI with serif typography, dual themes, and concurrent generation.",
  icons: {
    icon: "/icon.svg",
  },
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const cookieStore = await cookies()
  const headerStore = await headers()
  const locale = resolveLocaleFrom(
    cookieStore.get(LOCALE_COOKIE_KEY)?.value,
    headerStore.get("accept-language")
  )

  return (
    <html
      lang={getDocumentLang(locale)}
      translate="no"
      className={`${ebGaramond.variable} ${cormorant.variable} ${plexMono.variable} ${instrumentSerif.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var s=localStorage.getItem('img2api.theme');var t=s||'light';if(t!=='light'&&t!=='dark')t='light';document.documentElement.dataset.theme=t;document.documentElement.classList.toggle('dark',t==='dark');}catch(e){document.documentElement.dataset.theme='light';document.documentElement.classList.remove('dark');}",
          }}
        />
      </head>
      <body className="notranslate flex min-h-full flex-col" translate="no" suppressHydrationWarning>
        <Providers>
          {children}
          <Toaster richColors position="top-center" />
        </Providers>
      </body>
    </html>
  )
}
