import Container from './ui/Container'
import SearchBar from './SearchBar'

export default function Hero() {
  return (
    <section className="relative isolate">
      <div className="absolute inset-0 -z-10">
        <div className="h-full w-full bg-[url('https://picsum.photos/1200/400?blur=3')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-black/40" />
      </div>
      <Container>
        <div className="py-14 sm:py-20 text-center text-white">
          <h1 className="text-2xl sm:text-4xl font-semibold">Discover Comedy Shows</h1>
          <p className="mt-2 text-white/80">Ready to laugh out loud? Grab your tickets now.</p>
          <div className="mt-6">
            <SearchBar />
          </div>
        </div>
      </Container>
    </section>
  )
}


