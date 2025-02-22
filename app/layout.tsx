import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "我的Next.js应用",
  description: "使用Next.js创建的应用程序",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh">
      <body className={inter.className}>
        <nav className="border-b">
          <div className="container mx-auto px-4 py-3 flex items-center justify-between">
            <div className="text-xl font-bold">我的应用</div>
            <div className="flex gap-4">
              <a href="/" className="hover:text-blue-600">
                首页
              </a>
              <a href="/about" className="hover:text-blue-600">
                关于
              </a>
              <a href="/contact" className="hover:text-blue-600">
                联系我们
              </a>
            </div>
          </div>
        </nav>
        <main className="container mx-auto px-4 py-8">{children}</main>
      </body>
    </html>
  )
}

