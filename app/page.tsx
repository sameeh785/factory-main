
import Container from '@/components/common/Container'
import HeroSearch from '@/components/home/HeroSearch'
import ShowCard from '@/components/shows/ShowCard'

export default async function Home() {
    const dummyShows = Array.from({ length: 6 }).map((_, i) => ({
        title: `Open Mic Night ${i + 1}`,
        date: 'Fri, 18 Aug',
        venue: 'Laugh Factory, Long Beach, USA',
        imageUrl: '/placeholder.png',
    }))

    return (
        <div>
            <HeroSearch />
            <Container>
                <div></div>
            </Container>
        </div>
    )
}