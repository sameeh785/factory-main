'use client'
import { FilterSidebar } from "@/components/home/Filters";
import HeroSearch from "@/components/home/HeroSearch";
import Shows from "@/components/home/Shows";

export default function ShowsPage() {

  return (
    <div className="min-h-screen">
      <HeroSearch />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative">

          <div className="flex flex-col lg:flex-row gap-6 lg:gap-[19px] mt-6 lg:mt-8">
            {/* Filter Sidebar */}
            <div className={`md:w-full lg:w-64 xl:w-72 flex-shrink-0`}>
              <div className="flex items-center gap-4 pb-3 lg:pb-4">
                <svg
                  width="13"
                  height="14"
                  viewBox="0 0 13 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-3 h-3"
                >
                  <path d="M1 3.5H12M1 7H12M1 10.5H12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                <div className="text-sm lg:text-base font-bold text-white">Filters</div>
              </div>
              <FilterSidebar />
            </div>

            {/* Main Content */}
            <div className="flex-1 min-w-0">
              <Shows />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
