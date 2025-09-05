import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import Container from '@/components/common/Container'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Laughing Factory',
  description: 'A Next.js 13+ application with TypeScript and Tailwind CSS',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className}`}> 
        <div
        style={{
          backgroundImage:
            "linear-gradient(90deg, #050B0D 0%, rgba(5, 11, 13, 0) 100%), linear-gradient(270deg, #050B0D 0%, rgba(5, 11, 13, 0) 100%), linear-gradient(0deg, #050B0D 0%, rgba(5, 11, 13, 0) 100%), url(/banner.svg)",
          backgroundRepeat: 'no-repeat, no-repeat, no-repeat, no-repeat',
          backgroundSize: '361px 100%, 361px 100%, 100% 361px, cover',
          backgroundPosition: 'left top, right top, center bottom, center',
        }}
        className='w-full h-[592px] bg-cover bg-center absolute top-0 left-0 z-[-1]'
      ></div>
        <Header />
        <main className="min-h-[60vh]">{children}</main>
        <Footer />
      </body>
    </html>
  )
} 