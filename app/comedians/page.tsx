import Container from '@/components/common/Container'
import Image from 'next/image'
import Button from '@/components/common/Button'

const comedians = Array.from({ length: 12 }).map((_, i) => ({
  name: `Comedian ${i + 1}`,
  imageUrl: '/placeholder.png',
}))

export default function ComediansPage() {
  return (
    <Container className="py-10">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-secondary-900">Comedians</h1>
      </div>
      <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
        {comedians.map((c, idx) => (
          <div key={idx} className="overflow-hidden rounded-lg border border-secondary-100 bg-white">
            <div className="relative h-40 w-full">
              <Image src={c.imageUrl} alt={c.name} fill className="object-cover" />
            </div>
            <div className="p-4">
              <h3 className="mb-2 text-base font-semibold text-secondary-900">{c.name}</h3>
              <Button variant="outline" size="sm" className="w-full">View Profile</Button>
            </div>
          </div>
        ))}
      </div>
    </Container>
  )
}


