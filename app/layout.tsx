import React from 'react'
import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import type { ReactNode } from 'react'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'БГ-Хост Комплайнс | Автоматизирай регистрациите и данъците',
  description: 'Първият софтуер, създаден специално за български Airbnb и Booking домакини. Автоматизирайте регистрациите на гости в ЕСТИ и генерирайте данъчни справки с един клик.',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode
}>) {
  return (
    <html lang="bg">
      <body className={`${_geist.variable} ${_geistMono.variable} font-sans antialiased text-foreground bg-background`}>
        {children}
      </body>
    </html>
  )
}
