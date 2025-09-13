import type React from "react"
import Link from "next/link"
import { Roboto } from "next/font/google"

const roboto = Roboto({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
})

const Footer: React.FC = () => {
  const links = [
    {
      label: "License Terms",
      href: "/license-terms",
    },
    {
      label: "General Conditions",
      href: "/general-conditions",
    },
    {
      label: "Privacy Policy",
      href: "/privacy-policy",
    },
    {
      label: "Acceptable",
      href: "/acceptable",
    },
    {
      label: "User Rules",
      href: "/acceptable",
    },
    {
      label: "Fair Use Rules",
      href: "/rules",
    },
    {
      label: "Cookies",
      href: "/cookies",
    },
  ]

  return (
    <footer className="my-4 md:my-6 lg:my-[27px] max-w-7xl mx-auto px-4">
      <div className="py-4 px-4 md:py-6 md:px-8 lg:py-[25px] lg:px-[35px] min-h-[80px] md:min-h-[100px] flex flex-col md:flex-row md:justify-between md:items-center gap-4 md:gap-0 text-white bg-secondary-600 rounded-[5px] border border-secondary-300">
        <div
          className={`font-bold text-sm md:text-base lg:text-[16px] flex items-center justify-center md:justify-start text-center md:text-left ${roboto.className}`}
        >
          <div>Copyright © 2025 Grand Tix. All Rights Reserved.</div>
        </div>

        <div className="flex justify-center md:justify-end gap-x-3 gap-y-2 md:gap-x-4 lg:gap-x-[17px] flex-wrap max-w-full md:max-w-[641px]">
          {links.map((link) => (
            <Link
              href={link.href}
              key={link.label}
              className={`font-semibold text-sm md:text-base lg:text-[18px] hover:text-primary-300 transition-colors ${link.label === "License Terms" ? "border-b border-primary-500" : ""}`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  )
}

export default Footer
