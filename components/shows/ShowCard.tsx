import Image from 'next/image'
import React from 'react'
import Button from '@/components/common/Button'

interface ShowCardProps {
  title: string
  date: string
  venue: string
  imageUrl?: string
}

const ShowCard: React.FC<ShowCardProps> = ({ title, date, venue, imageUrl }) => {
  return (
    <div className="overflow-hidden rounded-lg border border-secondary-100 bg-white shadow-sm">
      <div className="relative h-44 w-full">
        <Image
          src={imageUrl || '/placeholder.png'}
          alt={title}
          fill
          className="object-cover"
        />
      </div>
      <div className="space-y-2 p-4">
        <div className="text-xs font-medium text-primary-600">{date}</div>
        <h3 className="line-clamp-2 text-base font-semibold text-secondary-900">{title}</h3>
        <p className="line-clamp-1 text-sm text-secondary-600">{venue}</p>
        <div className="pt-2">
          <Button size="sm" className="w-full">Buy Tickets</Button>
        </div>
      </div>
    </div>
  )
}

export default ShowCard


