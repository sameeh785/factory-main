import Container from "@/components/common/Container";
import { FilterSidebar } from "@/components/home/Filters";
import HeroSearch from "@/components/home/HeroSearch";
import { ShowsGrid } from "@/components/home/ShowsGrid";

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
            <div className="flex-1">
              <div className="flex justify-between">
                <div className="text-[20px] font-bold">
                  Popular Comedy Shows
                </div>

                  <div className="rounded-[5px] bg-[linear-gradient(256.36deg,#FFFFFF_14.43%,rgba(153,153,153,0)_45.77%,#999999_87.58%)] p-[0.5px]">
                  <div className="bg-secondary-300 flex items-center gap-2 pl-[13px] pr-[3px] py-[4px] rounded-[5px]">
                  <img
                      src="/list.svg"
                      alt="List"
                      className="w-[24px] h-[13px]"
                    />
                    <div className="border border-[0.5] border-white py-[2px] px-[8px] rounded-[5px] bg-gradient-to-b from-[#FE250C] to-[#F88F14]">
                      <img
                        src="/grid.svg"
                        alt="Grid"
                        className="w-[24px] h-[24px]"
                      />
                    </div>
                  </div>
                  </div>
           
              </div>
              <ShowsGrid />
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
