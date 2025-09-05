import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordian"
import { Filter } from "lucide-react"

export function FilterSidebar() {
  return (
    <div className="bg-secondary-600 px-[13px] py-[20.5px]  border-[0.5px] border-secondary-900 rounded-[5px] w-[260px]">
      {/* Filters */}
      <Accordion type="multiple">
        {/* Date Filter */}
        <AccordionItem value="date" className="border-secondary-80 border-b-[0.5px]">
          <AccordionTrigger className="text-white hover:text-gray-300 pb-3 pt-0 ">
            <div className="flex items-center justify-between w-full">
              <span className="text-[12px] font-medium ml-[14px]">Date</span>
              <Button variant="ghost" size="sm" className="text-secondary-70 text-[10px] hover:text-white h-auto p-0">
                Clear
              </Button>
            </div>
          </AccordionTrigger>
          <AccordionContent className="space-y-2 pt-2">
            <div className="grid grid-cols-2 gap-2">
            <Button variant="outline" className="hover:border-none hover:bg-gradient-to-b from-[#FE250C] to-[#F88F14] border-[0.5px] border-secondary-60 bg-transparent h-[23px] text-[8px] font-medium rounded-[2px] py-[6px]">
                Today
              </Button>
              <Button variant="outline" className="hover:border-none hover:bg-gradient-to-b from-[#FE250C] to-[#F88F14] border-[0.5px] border-secondary-60 bg-transparent h-[23px] text-[8px] font-medium rounded-[2px] py-[6px]">
                Tomorrow
              </Button>
            </div>
            <Button variant="outline" className="hover:border-none hover:bg-gradient-to-b from-[#FE250C] to-[#F88F14] border-[0.5px] border-secondary-60 bg-transparent h-[23px] text-[8px] font-medium rounded-[2px] py-[6px]">
              This weekend
            </Button>
          </AccordionContent>
        </AccordionItem>

        {/* Clubs Filter */}
        <AccordionItem value="clubs" className="border-secondary-80 border-b-[0.5px]">
          <AccordionTrigger className="text-white hover:text-gray-300 py-3">
            <div className="flex items-center justify-between w-full">
              <span className="text-[12px] font-medium ml-[14px]">Clubs</span>
              <Button variant="ghost" size="sm" className="text-secondary-70 text-[10px] hover:text-white h-auto p-0">
                Clear
              </Button>
            </div>
          </AccordionTrigger>
          <AccordionContent className="space-y-2 pt-2">
            <div className="grid grid-cols-2 gap-2">
            <Button variant="outline" className="hover:border-none hover:bg-gradient-to-b from-[#FE250C] to-[#F88F14] border-[0.5px] border-secondary-60 bg-transparent h-[23px] text-[8px] font-medium rounded-[2px] py-[6px]">
                Hollywood
              </Button>
              <Button variant="outline" className="hover:border-none hover:bg-gradient-to-b from-[#FE250C] to-[#F88F14] border-[0.5px] border-secondary-60 bg-transparent h-[23px] text-[8px] font-medium rounded-[2px] py-[6px]">
                Long Beach
              </Button>
            </div>
            <Button variant="outline" className="hover:border-none hover:bg-gradient-to-b from-[#FE250C] to-[#F88F14] border-[0.5px] border-secondary-60 bg-transparent h-[23px] text-[8px] font-medium rounded-[2px] py-[6px]">
              Covina
            </Button>
            <Button variant="outline" className="hover:border-none hover:bg-gradient-to-b from-[#FE250C] to-[#F88F14] border-[0.5px] border-secondary-60 bg-transparent h-[23px] text-[8px] font-medium rounded-[2px] py-[6px]">
              San Diego
            </Button>
            <Button variant="outline" className="hover:border-none hover:bg-gradient-to-b from-[#FE250C] to-[#F88F14] border-[0.5px] border-secondary-60 bg-transparent h-[23px] text-[8px] font-medium rounded-[2px] py-[6px]">
              Chicago
            </Button>
            <Button variant="outline" className="hover:border-none hover:bg-gradient-to-b from-[#FE250C] to-[#F88F14] border-[0.5px] border-secondary-60 bg-transparent h-[23px] text-[8px] font-medium rounded-[2px] py-[6px]">
              Reno
            </Button>
            <Button variant="outline" className="hover:border-none hover:bg-gradient-to-b from-[#FE250C] to-[#F88F14] border-[0.5px] border-secondary-60 bg-transparent h-[23px] text-[8px] font-medium rounded-[2px] py-[6px]">
              Hollywood
            </Button>
          </AccordionContent>
        </AccordionItem>


        {/* Language Filter */}
        <AccordionItem value="language" className="border-secondary-80 border-b-[0.5px]">
          <AccordionTrigger className="text-white hover:text-gray-300 py-3">
            <div className="flex items-center justify-between w-full">
              <span className="text-[12px] font-medium ml-[14px]">Language</span>
              <Button variant="ghost" size="sm" className="text-secondary-70 text-[10px] hover:text-white h-auto p-0">
                Clear
              </Button>
            </div>
          </AccordionTrigger>
          <AccordionContent className="space-y-2 pt-2">
            <div className="grid grid-cols-2 gap-2">
            <Button variant="outline" className="hover:border-none hover:bg-gradient-to-b from-[#FE250C] to-[#F88F14] border-[0.5px] border-secondary-60 bg-transparent h-[23px] text-[8px] font-medium rounded-[2px] py-[6px]">
                English
              </Button>
              <Button variant="outline" className="hover:border-none hover:bg-gradient-to-b from-[#FE250C] to-[#F88F14] border-[0.5px] border-secondary-60 bg-transparent h-[23px] text-[8px] font-medium rounded-[2px] py-[6px]">
                Spanish
              </Button>
            </div>
            <Button variant="outline" className="hover:border-none hover:bg-gradient-to-b from-[#FE250C] to-[#F88F14] border-[0.5px] border-secondary-60 bg-transparent h-[23px] text-[8px] font-medium rounded-[2px] py-[6px]">
              French
            </Button>
          </AccordionContent>
        </AccordionItem>


        {/* Price Filter */}
        <AccordionItem value="price" className="border-secondary-80 border-b-[0.5px]">
          <AccordionTrigger className="text-white hover:text-gray-300 py-3">
            <div className="flex items-center justify-between w-full">
              <span className="text-[12px] font-medium ml-[14px]">Price</span>
              <Button variant="ghost" size="sm" className="text-secondary-70 text-[10px] hover:text-white h-auto p-0">
                Clear
              </Button>
            </div>
          </AccordionTrigger>
          <AccordionContent className="space-y-2 pt-2">
            <div className="grid grid-cols-2 gap-2">
            <Button variant="outline" className="hover:border-none hover:bg-gradient-to-b from-[#FE250C] to-[#F88F14] border-[0.5px] border-secondary-60 bg-transparent h-[23px] text-[8px] font-medium rounded-[2px] py-[6px]">
                Today
              </Button>
              <Button variant="outline" className="hover:border-none hover:bg-gradient-to-b from-[#FE250C] to-[#F88F14] border-[0.5px] border-secondary-60 bg-transparent h-[23px] text-[8px] font-medium rounded-[2px] py-[6px]">
                Tomorrow
              </Button>
            </div>
            <Button variant="outline" className="hover:border-none hover:bg-gradient-to-b from-[#FE250C] to-[#F88F14] border-[0.5px] border-secondary-60 bg-transparent h-[23px] text-[8px] font-medium rounded-[2px] py-[6px]">
              This weekend
            </Button>
          </AccordionContent>
        </AccordionItem>
      
      </Accordion>

      {/* Bottom Actions */}
      <div className="flex justify-between items-center mt-[20px]">
        <div className="text-gray-300 text-[10px] hover:text-white">
          Clear all
        </div>
        <Button className="bg-white text-black-50 font-semibold text-[10px] px-[14px] py-[4.5px] rounded-[100px] h-[21px] hover:text-white">Show 50 results</Button>
      </div>
    </div>
  )
}
