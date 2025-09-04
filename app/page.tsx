import Container from "@/components/common/Container";
import { FilterSidebar } from "@/components/home/Filters";
import HeroSearch from "@/components/home/HeroSearch";
import { ShowsGrid } from "@/components/home/ShowsGrid";

export default async function Home() {
  return (
    <div>
      {/* <HeroSearch /> */}
      <Container>
        <div className="relative min-h-screen bg-gray-900 text-white z-10">
          <div className="flex">
            {/* Filter Sidebar */}
            <div className="w-80 flex-shrink-0">
              <FilterSidebar />
            </div>

            {/* Main Content */}
            <div className="flex-1 p-6">
              <ShowsGrid />
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
