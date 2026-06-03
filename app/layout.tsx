import type React from "react"
import type { Metadata } from "next"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/toaster"
import { AIAssistantProvider } from "@/components/ai-assistant/ai-assistant-provider"

export const metadata: Metadata = {
  title: "فروش کانفیگ V2rayNG - سریع، امن و قابل اعتماد",
  description: "خرید بهترین کانفیگ های V2rayNG با کیفیت بالا، سرعت عالی و پشتیبانی 24 ساعته",
  keywords: "v2rayng, کانفیگ, vpn, فیلترشکن, ایران",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <head>
        <link
          href="https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css"
          rel="stylesheet"
          type="text/css"
        />
      </head>
      <body className="font-vazir">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange={false}>
          <AIAssistantProvider>
            {children}
            <Toaster />
          </AIAssistantProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
