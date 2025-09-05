import Container from "@/components/common/Container";
import { FilterSidebar } from "@/components/home/Filters";
import HeroSearch from "@/components/home/HeroSearch";
import Shows from "@/components/home/Shows";

export default async function Home() {  
  return (
    <div>
      {/* <HeroSearch /> */}
      <Container className="!px-0">
        <div className="relative min-h-screen">
          <HeroSearch />
          <div className="flex gap-[52px] mt-[34px]">
            {/* Filter Sidebar */}
            <div>
              <div className="flex items-center gap-[19px] pb-[13.37px]">
                <img
                  src="/filter.svg"
                  alt="Filters"
                  className="w-[12.67px] h-[14.25px]"
                />
                <div className="text-[15px] font-bold">Filters</div>
              </div>
              <FilterSidebar />
            </div>
            {/* Main Content */}
            <Shows />
          </div>
        </div>
      </Container>
    </div>
  );
}
