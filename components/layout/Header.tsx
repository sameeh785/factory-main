"use client"
import Link from "next/link"
import type React from "react"
import { useState } from "react"
import Image from "next/image"
import { SearchIcon, Menu, X } from "lucide-react"

const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <header className="z-40 w-full bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 sm:h-20 lg:h-[83px] border-b border-gray-800">
        {/* Logo and Search - Desktop */}
        <div className="flex gap-2 sm:gap-4 lg:gap-[33px] items-center flex-1 lg:flex-none">
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <Image src="/logo.svg" alt="Grand Tix" width={195} height={50} className="w-auto h-6 sm:h-8 lg:h-[50px]" />
          </Link>

          {/* Search Bar - Hidden on mobile, shown on tablet+ */}
          <div className="hidden sm:flex w-full sm:w-64 md:w-72 lg:w-[301px] xl:w-[350px] h-10 lg:h-[43px] rounded-full gap-3 py-2 lg:py-[14px] px-4 lg:px-[24px] items-center bg-gray-800">
            <SearchIcon color="white" size={16} className="lg:w-[13px] lg:h-[13px]" />
            <input
              className="placeholder:text-gray-400 bg-transparent outline-none flex-1 text-xs lg:text-[12px]"
              placeholder="Search Events, Comedians and more"
            />
          </div>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden xl:flex items-center gap-2 lg:gap-[11px] text-white">
          <Link
            href="/shows"
            className="font-semibold text-xs lg:text-[12px] hover:bg-blue-600 px-2 lg:px-3 py-2 rounded transition-colors"
          >
            Browse Shows
          </Link>
          <Link
            href="/favorites"
            className="font-semibold text-xs lg:text-[12px] hover:bg-blue-600 px-2 lg:px-3 py-2 rounded transition-colors"
          >
            Favorites
          </Link>
          <Link
            href="/my-tickets"
            className="font-semibold text-xs lg:text-[12px] hover:bg-blue-600 px-2 lg:px-3 py-2 rounded transition-colors"
          >
            My Tickets
          </Link>
          <Link
            href="/signup"
            className="font-semibold text-xs lg:text-[12px] hover:bg-blue-600 px-2 lg:px-3 py-2 rounded transition-colors"
          >
            Sign Up
          </Link>
          <Image src="/user.svg" alt="User" width={25} height={25} className="w-5 h-5 lg:w-[25px] lg:h-[25px]" />
        </div>

        {/* Mobile Menu Button */}
        <button
          className="xl:hidden text-white p-2 hover:bg-gray-800 rounded transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle mobile menu"
        >
          {isMobileMenuOpen ? <X size={20} className="sm:w-6 sm:h-6" /> : <Menu size={20} className="sm:w-6 sm:h-6" />}
        </button>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="xl:hidden absolute top-16 sm:top-20 lg:top-[83px] left-0 right-0 bg-black/95 backdrop-blur-sm border-t border-gray-800 z-50  bg-black-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
              {/* Mobile Search - Only show on very small screens */}
              <div className="sm:hidden w-full h-10 rounded-full flex gap-3 py-2 px-4 items-center bg-gray-800 mb-4">
                <SearchIcon color="white" size={16} />
                <input
                  className="placeholder:text-gray-400 bg-transparent outline-none flex-1 text-xs"
                  placeholder="Search Events, Comedians and more"
                />
              </div>

              {/* Mobile Navigation Links */}
              <div className="flex flex-col gap-1 text-white">
                <Link
                  href="/shows"
                  className="font-semibold text-sm hover:bg-blue-600 px-3 py-3 rounded transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Browse Shows
                </Link>
                <Link
                  href="/favorites"
                  className="font-semibold text-sm hover:bg-blue-600 px-3 py-3 rounded transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Favorites
                </Link>
                <Link
                  href="/my-tickets"
                  className="font-semibold text-sm hover:bg-blue-600 px-3 py-3 rounded transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  My Tickets
                </Link>
                <Link
                  href="/signup"
                  className="font-semibold text-sm hover:bg-blue-600 px-3 py-3 rounded transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Sign Up
                </Link>
                <div className="flex items-center gap-2 px-3 py-3 hover:bg-gray-800 rounded transition-colors">
                  <Image src="/user.svg" alt="User" width={20} height={20} />
                  <span className="text-sm">Profile</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
