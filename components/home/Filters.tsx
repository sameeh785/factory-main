import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordian"
import { Filter } from "lucide-react"

export function FilterSidebar() {
  return (
    <div className="h-screen bg-gray-800 p-6 border-r border-gray-700">
      {/* Header */}
      <div className="flex items-center gap-2 mb-6">
        <Filter className="w-5 h-5" />
        <h2 className="text-lg font-semibold text-white">Filters</h2>
      </div>

      {/* Filters */}
      <Accordion type="multiple" className="space-y-4">
        {/* Date Filter */}
        <AccordionItem value="date" className="border-gray-600">
          <AccordionTrigger className="text-white hover:text-gray-300 py-3">
            <div className="flex items-center justify-between w-full">
              <span>Date</span>
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white h-auto p-0">
                Clear
              </Button>
            </div>
          </AccordionTrigger>
          <AccordionContent className="space-y-2 pt-2">
            <div className="grid grid-cols-2 gap-2">
              <Button className="bg-orange-500 hover:bg-orange-600 text-white">Today</Button>
              <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-700 bg-transparent">
                Tomorrow
              </Button>
            </div>
            <Button variant="outline" className="w-full border-gray-600 text-gray-300 hover:bg-gray-700 bg-transparent">
              This weekend
            </Button>
          </AccordionContent>
        </AccordionItem>

        {/* Clubs Filter */}
        <AccordionItem value="clubs" className="border-gray-600">
          <AccordionTrigger className="text-white hover:text-gray-300 py-3">
            <div className="flex items-center justify-between w-full">
              <span>Clubs</span>
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white h-auto p-0">
                Clear
              </Button>
            </div>
          </AccordionTrigger>
          <AccordionContent className="space-y-2 pt-2">
            <div className="grid grid-cols-2 gap-2">
              <Button className="bg-orange-500 hover:bg-orange-600 text-white">Hollywood</Button>
              <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-700 bg-transparent">
                Long Beach
              </Button>
              <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-700 bg-transparent">
                Covina
              </Button>
            </div>
            <div className="grid grid-cols-3 gap-2 mt-2">
              <Button
                variant="outline"
                className="border-gray-600 text-gray-300 hover:bg-gray-700 text-xs bg-transparent"
              >
                San Diego
              </Button>
              <Button
                variant="outline"
                className="border-gray-600 text-gray-300 hover:bg-gray-700 text-xs bg-transparent"
              >
                Chicago
              </Button>
              <Button
                variant="outline"
                className="border-gray-600 text-gray-300 hover:bg-gray-700 text-xs bg-transparent"
              >
                Las Vegas
              </Button>
            </div>
            <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-700 bg-transparent">
              Reno
            </Button>
          </AccordionContent>
        </AccordionItem>

        {/* Second Clubs Filter (as shown in image) */}
        <AccordionItem value="clubs2" className="border-gray-600">
          <AccordionTrigger className="text-white hover:text-gray-300 py-3">
            <div className="flex items-center justify-between w-full">
              <span>Clubs</span>
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white h-auto p-0">
                Clear
              </Button>
            </div>
          </AccordionTrigger>
          <AccordionContent className="space-y-2 pt-2">
            <div className="grid grid-cols-2 gap-2">
              <Button className="bg-orange-500 hover:bg-orange-600 text-white">Hollywood</Button>
              <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-700 bg-transparent">
                Long Beach
              </Button>
              <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-700 bg-transparent">
                Covina
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-2">
              <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-700 bg-transparent">
                San Diego
              </Button>
              <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-700 bg-transparent">
                Chicago
              </Button>
            </div>
            <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-700 bg-transparent">
              Reno
            </Button>
          </AccordionContent>
        </AccordionItem>

        {/* Language Filter */}
        <AccordionItem value="language" className="border-gray-600">
          <AccordionTrigger className="text-white hover:text-gray-300 py-3">
            <div className="flex items-center justify-between w-full">
              <span>Language</span>
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white h-auto p-0">
                Clear
              </Button>
            </div>
          </AccordionTrigger>
          <AccordionContent className="pt-2">{/* Language options would go here */}</AccordionContent>
        </AccordionItem>

        {/* Price Filter */}
        <AccordionItem value="price" className="border-gray-600">
          <AccordionTrigger className="text-white hover:text-gray-300 py-3">
            <div className="flex items-center justify-between w-full">
              <span>Price</span>
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white h-auto p-0">
                Clear
              </Button>
            </div>
          </AccordionTrigger>
          <AccordionContent className="pt-2">{/* Price range options would go here */}</AccordionContent>
        </AccordionItem>
      </Accordion>

      {/* Bottom Actions */}
      <div className="mt-8 space-y-3">
        <Button variant="outline" className="w-full border-gray-600 text-gray-300 hover:bg-gray-700 bg-transparent">
          Clear all
        </Button>
        <Button className="w-full bg-gray-700 hover:bg-gray-600 text-white">Show 50 results</Button>
      </div>
    </div>
  )
}
