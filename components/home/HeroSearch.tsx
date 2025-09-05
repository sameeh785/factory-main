import React from 'react'
import Container from '@/components/common/Container'
import Button from '@/components/common/Button'

const HeroSearch: React.FC = () => {
  return (
      <Container className="relative py-[27px] border-b-[1px] border-secondary-900 !px-0 h-[392px]">
        <div className='mt-[71px]'>
        <p className="font-bold text-[42px]">Discover Comedy Shows</p>
        <p className="text-[16px] mt-[8px]">Ready to laugh out loud? Grab your comedy show tickets now!</p>
        </div>
        <div className='grid grid-cols-4 gap-[20px] mt-[95px]'>
          <div className='flex flex-col py-[22px] px-[20px] bg-white rounded-[7px] h-[78px]'>
          <label className='text-[16px] font-semibold bg-gradient-to-b from-[#FE250C] to-[#F88F14] bg-clip-text text-transparent'>Location</label>
          <input className="outline-none text-[12px] font-semibold border-none " placeholder="Search city or venue" />
          </div>
        </div>
      </Container>
  )
}

export default HeroSearch


