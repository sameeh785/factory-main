import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Grid, List, ChevronLeft, ChevronRight } from "lucide-react"

export function ShowsGrid() {
  const shows = [
    {
      id: 1,
      title: "MIX TAPE COMEDY SHOW",
      date: "Mon Oct 13 at 7:30pm",
      venue: "V Theater at Planet Hollywood Resort and Casino Las Vegas, NV",
      price: "From 27.45$",
      image: "/comedian-with-microphone-on-stage.jpg",
    },
    {
      id: 2,
      title: "PETE HOLMES",
      date: "Mon Oct 13 at 7:30pm",
      venue: "V Theater at Planet Hollywood Resort and Casino Las Vegas, NV",
      price: "From 27.45$",
      image: "/pete-holmes-comedian-smiling.jpg",
    },
    {
      id: 3,
      title: "THE DOPE SHOW",
      date: "Mon Oct 13 at 7:30pm",
      venue: "V Theater at Planet Hollywood Resort and Casino Las Vegas, NV",
      price: "From 27.45$",
      image: "/comedy-show-poster-with-two-comedians.jpg",
    },
  ]

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">Popular Comedy Shows</h1>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className="border-gray-600 text-gray-300 hover:bg-gray-700 bg-transparent"
          >
            <List className="w-4 h-4" />
          </Button>
          <Button size="sm" className="bg-orange-500 hover:bg-orange-600 text-white">
            <Grid className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Shows Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {shows.map((show) => (
          <Card key={show.id} className="bg-gray-800 border-gray-700 overflow-hidden">
            <div className="aspect-video relative">
              <img src={show.image || "/placeholder.svg"} alt={show.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-4">
              <h3 className="text-lg font-bold text-white mb-2">{show.title}</h3>
              <p className="text-gray-300 text-sm mb-1">{show.date}</p>
              <p className="text-gray-400 text-sm mb-3">{show.venue}</p>
              <p className="text-white font-semibold mb-4">{show.price}</p>
              <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white">🎫 Buy Tickets</Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Second Row Header */}
      <h2 className="text-2xl font-bold text-white mb-6">Popular Comedy Shows</h2>

      {/* Second Row - Partial Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {shows.slice(0, 2).map((show) => (
          <Card key={`second-${show.id}`} className="bg-gray-800 border-gray-700 overflow-hidden">
            <div className="aspect-video relative">
              <img src={show.image || "/placeholder.svg"} alt={show.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-4">
              <h3 className="text-lg font-bold text-white mb-2">{show.title}</h3>
              <p className="text-gray-300 text-sm mb-1">{show.date}</p>
              <p className="text-gray-400 text-sm mb-3">{show.venue}</p>
              <p className="text-white font-semibold mb-4">{show.price}</p>
              <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white">🎫 Buy Tickets</Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-end gap-2">
        <Button variant="outline" size="sm" className="border-gray-600 text-gray-300 hover:bg-gray-700 bg-transparent">
          <ChevronLeft className="w-4 h-4" />
        </Button>
        <span className="text-gray-300 text-sm">1 of 5</span>
        <Button variant="outline" size="sm" className="border-gray-600 text-gray-300 hover:bg-gray-700 bg-transparent">
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  )
}
