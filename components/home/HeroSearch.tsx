import React from 'react'
import Container from '@/components/common/Container'
import Button from '@/components/common/Button'

const HeroSearch: React.FC = () => {
  return (
    <section className="relative mb-10 bg-gradient-to-br from-secondary-900 via-secondary-800 to-secondary-900">
      <Container className="relative py-14 text-center text-white">
        <h1 className="mb-2 text-3xl font-bold md:text-4xl">Discover Comedy Shows</h1>
        <p className="mb-6 text-white/80">Ready to laugh out loud? Grab your comedy show tickets now!</p>
        <div className="mx-auto grid max-w-3xl grid-cols-1 gap-2 rounded-lg bg-white p-2 text-left text-secondary-700 shadow md:grid-cols-5">
          <input className="col-span-2 rounded border border-secondary-200 px-3 py-2 text-sm outline-none" placeholder="Location" />
          <input className="rounded border border-secondary-200 px-3 py-2 text-sm outline-none" placeholder="Date" />
          <input className="rounded border border-secondary-200 px-3 py-2 text-sm outline-none" placeholder="Comedy Club" />
          <input className="rounded border border-secondary-200 px-3 py-2 text-sm outline-none" placeholder="Comedians" />
          <Button className="col-span-1 md:col-span-1">Search</Button>
        </div>
      </Container>
    </section>
  )
}

export default HeroSearch


