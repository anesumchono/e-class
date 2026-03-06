import React from "react"
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { AuthProvider } from "@/lib/auth-context"

import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'Masvingo Teachers College - E-Classroom',
  description: 'Online classroom platform for Masvingo Teachers College',
  generator: 'v0.app',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  )
}
