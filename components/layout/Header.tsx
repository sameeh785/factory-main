import Link from 'next/link'
import React from 'react'
import Container from '@/components/common/Container'
import Image from 'next/image'
import {SearchIcon} from 'lucide-react'
const Header: React.FC = () => {
  return (
    <header className="z-40 w-full bg-transparent">
      <Container className="flex items-center justify-between h-[83px] border-b border-secondary-900">
        <div className='flex gap-[33px] items-center'>
        <Link href="/" className="flex items-center gap-2">
          <Image src="/logo.svg" alt="Grand Tix" width={195} height={50} />
        </Link>
        <div className='w-[301px] h-[43px] rounded-[59px] flex gap-[12px] py-[14px] px-[24px] items-center bg-secondary-800'>
          <SearchIcon color='white' size={13}/>
          <input className="placeholder:text-secondary-700 bg-transparent outline-none flex-1 text-[12px]"  placeholder='Search Events, Comedians and more'/>
        </div>
        </div>

        <div className="flex items-center gap-[11px] text-white">
          <Link href="/shows" className="font-semibold text-[12px] hover:bg-primary-600">Browse Shows</Link>
          <Link href="/favorites" className="font-semibold text-[12px] hover:bg-primary-600">Favorites</Link>
          <Link href="/my-tickets" className="font-semibold text-[12px] hover:bg-primary-600">My Tickets</Link>
          <Link href="/signup" className="font-semibold text-[12px] hover:bg-primary-600">Sign Up</Link>
           <Image src="/user.svg" alt="User" width={25} height={25} />
        </div>
      </Container>
    </header>
  )
}

export default Header


