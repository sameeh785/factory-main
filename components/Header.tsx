"use client"
import Link from 'next/link'
import Image from 'next/image'

export default function Header() {
  return (
    <header className="border-b border-secondary/10 bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-md bg-primary" />
            <span className="font-semibold text-secondary text-lg">Grand Tix</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-secondary/80">
            <Link href="/shows" className="hover:text-secondary">Browse Shows</Link>
            <Link href="#" className="hover:text-secondary">Clubs</Link>
            <Link href="#" className="hover:text-secondary">Comedians</Link>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="#" className="text-secondary/80 hover:text-secondary">Log in</Link>
            <Link href="#" className="inline-flex items-center rounded-full bg-primary px-4 py-2 text-white hover:brightness-95 transition">Sign up</Link>
          </div>
        </div>
      </div>
    </header>
  )
}


