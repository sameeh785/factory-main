import Container from '@/components/common/Container'
import FiltersSidebar from '@/components/shows/FiltersSidebar'
import ShowCard from '@/components/shows/ShowCard'

export default function ShowsPage() {
  const shows = Array.from({ length: 9 }).map((_, i) => ({
    title: `The Dope Show ${i + 1}`,
    date: 'Fri, 18 Aug',
    venue: 'Comedy Club, Los Angeles, USA',
    imageUrl: '/placeholder.png',
  }))

  return (
    <Container className="py-10">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-secondary-900">Browse Shows</h1>
      </div>
      <div className="flex gap-8">
        <FiltersSidebar />
        <div className="flex-1">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {shows.map((s, idx) => (
              <ShowCard key={idx} {...s} />
            ))}
          </div>
        </div>
      </div>
    </Container>
  )
}


