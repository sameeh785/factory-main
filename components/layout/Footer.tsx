import React from 'react'
import Container from '@/components/common/Container'
import Link from 'next/link'
import { Roboto } from 'next/font/google'

const roboto = Roboto({
  weight: ['400', '500', '700'],
  subsets: ['latin'],
})

const Footer: React.FC = () => {
  const links = [
     {
      label: 'License Terms',
      href: '/license-terms'
    },
    {
      label: 'General Conditions',
      href: '/general-conditions'
    },
    
    {
      label: 'Privacy Policy',
      href: '/privacy-policy'
    },
    {
      label: 'Acceptable',
      href: '/acceptable'
    },
    {
      label: 'User Rules',
      href: '/acceptable'
    },
    {
      label: 'Fair Use Rules',
      href: '/rules'
    },
    {
      label: 'Cookies',
      href: '/cookies'
    },

  ]
  return (
    <footer className='my-[27px]'>
      <Container className="py-[25px] px-[35px] h-[100px] flex justify-between items-center text-white bg-secondary-600 rounded-[5px] border border-secondary-300">
        <div className={`font-bold text-[16px] flex items-center h-full ${roboto.className}`}><div>Copyright © 2025 Grand Tix. All Rights Reserved.</div></div>
        <div className='flex justify-end gap-x-[17px] flex-wrap max-w-[641px]'>
          {links.map((link) => (
            <Link href={link.href} key={link.label} className={`font-semibold text-[18px] ${link.label === 'License Terms' ? 'border-b border-primary-500' : ''}`}>
              {link.label}
            </Link>
          ))}
        </div>
      </Container>
    </footer>
  )
}

export default Footer


