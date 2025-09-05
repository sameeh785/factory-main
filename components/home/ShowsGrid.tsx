import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Grid, List, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

export function ShowsGrid() {
  const shows = [
    {
      id: 1,
      title: "MIX TAPE COMEDY SHOW",
      date: "Mon Oct 13 at 7:30pm",
      venue: "V Theater at Planet Hollywood Resort and Casino Las Vegas, NV",
      price: "From 27.45$",
      image: "/showImage.svg",
    },
    {
      id: 2,
      title: "PETE HOLMES",
      date: "Mon Oct 13 at 7:30pm",
      venue: "V Theater at Planet Hollywood Resort and Casino Las Vegas, NV",
      price: "From 27.45$",
      image: "/showImage.svg",
    },
    {
      id: 3,
      title: "THE DOPE SHOW",
      date: "Mon Oct 13 at 7:30pm",
      venue: "V Theater at Planet Hollywood Resort and Casino Las Vegas, NV",
      price: "From 27.45$",
      image: "/showImage.svg",
    },
  ];

  return (
    <div>
      {/* Shows Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8 mt-[34px]">
        {shows.map((show) => (
          <Card key={show.id} className="overflow-hidden border-none">
            <div className="aspect-video relative">
              <Image
                src={show.image || "/placeholder.svg"}
                alt={show.title}
                className="w-full h-[323px] object-cover"
                height={323}
                width={100}
              />
            </div>
            <div className="py-[6px]">
              <p className="text-lg font-semibold text-white mb-2">
                {show.title}
              </p>
              <div className="text-secondary-50 flex flex-col gap-1 mt-[10px]">
                <p className="text-[12px]">{show.date}</p>
                <p className="text-[12px]">{show.venue}</p>
                <p className="text-[12px]">{show.price}</p>
              </div>
              <Button className="w-full bg-gradient-to-b from-[#FE250C] to-[#F88F14] text-white mt-[22px] rounded-[100px] text-[12px]">
                <svg
                  width="16"
                  height="13"
                  viewBox="0 0 16 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                > 
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M9.66122 11.4621L9.66572 9.95984C9.66572 9.76043 9.74494 9.56919 9.88594 9.42818C10.0269 9.28718 10.2182 9.20796 10.4176 9.20796C10.617 9.20796 10.8082 9.28718 10.9493 9.42818C11.0903 9.56919 11.1695 9.76043 11.1695 9.95984V11.4426C11.1695 11.8033 11.1695 11.9841 11.285 12.0951C11.4012 12.2053 11.5775 12.1978 11.9322 12.1828C13.3295 12.1236 14.1882 11.9353 14.7927 11.3308C15.4002 10.7263 15.5885 9.86759 15.6477 8.46809C15.659 8.19059 15.665 8.05109 15.6132 7.95884C15.5607 7.86659 15.3545 7.75109 14.9405 7.51934C14.7073 7.38933 14.513 7.19941 14.3778 6.96919C14.2426 6.73898 14.1713 6.47683 14.1713 6.20984C14.1713 5.94285 14.2426 5.6807 14.3778 5.45049C14.513 5.22027 14.7073 5.03035 14.9405 4.90034C15.3545 4.66934 15.5615 4.55309 15.6132 4.46084C15.665 4.36859 15.659 4.22984 15.647 3.95159C15.5885 2.55209 15.3995 1.69409 14.7927 1.08884C14.135 0.431839 13.1765 0.266089 11.5512 0.224089C11.5015 0.222787 11.4519 0.231466 11.4056 0.249615C11.3592 0.267763 11.317 0.295013 11.2813 0.329757C11.2457 0.3645 11.2173 0.406033 11.198 0.451905C11.1787 0.497777 11.1687 0.547057 11.1687 0.596839V2.45984C11.1687 2.65925 11.0895 2.85049 10.9485 2.99149C10.8075 3.1325 10.6163 3.21171 10.4168 3.21171C10.2174 3.21171 10.0262 3.1325 9.88519 2.99149C9.74418 2.85049 9.66497 2.65925 9.66497 2.45984L9.65972 0.584089C9.65952 0.484763 9.61992 0.389573 9.54962 0.319409C9.47932 0.249245 9.38405 0.209839 9.28472 0.209839H6.65072C3.81572 0.209839 2.39822 0.209839 1.51697 1.08884C0.90947 1.69334 0.72122 2.55209 0.66197 3.95159C0.65072 4.22909 0.64472 4.36859 0.69647 4.46084C0.74897 4.55309 0.95522 4.66934 1.36922 4.90034C1.60242 5.03035 1.79667 5.22027 1.9319 5.45049C2.06713 5.6807 2.13843 5.94285 2.13843 6.20984C2.13843 6.47683 2.06713 6.73898 1.9319 6.96919C1.79667 7.19941 1.60242 7.38933 1.36922 7.51934C0.95522 7.75109 0.74822 7.86659 0.69647 7.95884C0.64472 8.05109 0.65072 8.18984 0.66272 8.46734C0.72122 9.86759 0.91022 10.7263 1.51697 11.3308C2.39822 12.2098 3.81572 12.2098 6.65147 12.2098H8.90897C9.26297 12.2098 9.43922 12.2098 9.54947 12.1003C9.65972 11.9908 9.66047 11.8153 9.66122 11.4621ZM11.1687 6.95984V5.45984C11.1687 5.26043 11.0895 5.06919 10.9485 4.92818C10.8075 4.78718 10.6163 4.70796 10.4168 4.70796C10.2174 4.70796 10.0262 4.78718 9.88519 4.92818C9.74418 5.06919 9.66497 5.26043 9.66497 5.45984V6.95984C9.66497 7.15935 9.74422 7.35069 9.8853 7.49176C10.0264 7.63283 10.2177 7.71209 10.4172 7.71209C10.6167 7.71209 10.8081 7.63283 10.9491 7.49176C11.0902 7.35069 11.1687 7.15935 11.1687 6.95984Z"
                    fill="white"
                  />
                </svg> &nbsp;
                Buy Tickets
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Second Row Header */}
      <div className="text-[20px] font-bold mt-[36px]">
        Popular Comedy Shows
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8 mt-[34px]">
        {shows.map((show) => (
           <Card key={show.id} className="overflow-hidden border-none">
           <div className="aspect-video relative">
             <Image
               src={show.image || "/placeholder.svg"}
               alt={show.title}
               className="w-full h-[323px] object-cover"
               height={323}
               width={100}
             />
           </div>
           <div className="py-[6px]">
             <p className="text-lg font-semibold text-white mb-2">
               {show.title}
             </p>
             <div className="text-secondary-50 flex flex-col gap-1 mt-[10px]">
               <p className="text-[12px]">{show.date}</p>
               <p className="text-[12px]">{show.venue}</p>
               <p className="text-[12px]">{show.price}</p>
             </div>
             <Button className="w-full bg-gradient-to-b from-[#FE250C] to-[#F88F14] text-white mt-[22px] rounded-[100px] text-[12px]">
               <svg
                 width="16"
                 height="13"
                 viewBox="0 0 16 13"
                 fill="none"
                 xmlns="http://www.w3.org/2000/svg"
               > 
                 <path
                   fill-rule="evenodd"
                   clip-rule="evenodd"
                   d="M9.66122 11.4621L9.66572 9.95984C9.66572 9.76043 9.74494 9.56919 9.88594 9.42818C10.0269 9.28718 10.2182 9.20796 10.4176 9.20796C10.617 9.20796 10.8082 9.28718 10.9493 9.42818C11.0903 9.56919 11.1695 9.76043 11.1695 9.95984V11.4426C11.1695 11.8033 11.1695 11.9841 11.285 12.0951C11.4012 12.2053 11.5775 12.1978 11.9322 12.1828C13.3295 12.1236 14.1882 11.9353 14.7927 11.3308C15.4002 10.7263 15.5885 9.86759 15.6477 8.46809C15.659 8.19059 15.665 8.05109 15.6132 7.95884C15.5607 7.86659 15.3545 7.75109 14.9405 7.51934C14.7073 7.38933 14.513 7.19941 14.3778 6.96919C14.2426 6.73898 14.1713 6.47683 14.1713 6.20984C14.1713 5.94285 14.2426 5.6807 14.3778 5.45049C14.513 5.22027 14.7073 5.03035 14.9405 4.90034C15.3545 4.66934 15.5615 4.55309 15.6132 4.46084C15.665 4.36859 15.659 4.22984 15.647 3.95159C15.5885 2.55209 15.3995 1.69409 14.7927 1.08884C14.135 0.431839 13.1765 0.266089 11.5512 0.224089C11.5015 0.222787 11.4519 0.231466 11.4056 0.249615C11.3592 0.267763 11.317 0.295013 11.2813 0.329757C11.2457 0.3645 11.2173 0.406033 11.198 0.451905C11.1787 0.497777 11.1687 0.547057 11.1687 0.596839V2.45984C11.1687 2.65925 11.0895 2.85049 10.9485 2.99149C10.8075 3.1325 10.6163 3.21171 10.4168 3.21171C10.2174 3.21171 10.0262 3.1325 9.88519 2.99149C9.74418 2.85049 9.66497 2.65925 9.66497 2.45984L9.65972 0.584089C9.65952 0.484763 9.61992 0.389573 9.54962 0.319409C9.47932 0.249245 9.38405 0.209839 9.28472 0.209839H6.65072C3.81572 0.209839 2.39822 0.209839 1.51697 1.08884C0.90947 1.69334 0.72122 2.55209 0.66197 3.95159C0.65072 4.22909 0.64472 4.36859 0.69647 4.46084C0.74897 4.55309 0.95522 4.66934 1.36922 4.90034C1.60242 5.03035 1.79667 5.22027 1.9319 5.45049C2.06713 5.6807 2.13843 5.94285 2.13843 6.20984C2.13843 6.47683 2.06713 6.73898 1.9319 6.96919C1.79667 7.19941 1.60242 7.38933 1.36922 7.51934C0.95522 7.75109 0.74822 7.86659 0.69647 7.95884C0.64472 8.05109 0.65072 8.18984 0.66272 8.46734C0.72122 9.86759 0.91022 10.7263 1.51697 11.3308C2.39822 12.2098 3.81572 12.2098 6.65147 12.2098H8.90897C9.26297 12.2098 9.43922 12.2098 9.54947 12.1003C9.65972 11.9908 9.66047 11.8153 9.66122 11.4621ZM11.1687 6.95984V5.45984C11.1687 5.26043 11.0895 5.06919 10.9485 4.92818C10.8075 4.78718 10.6163 4.70796 10.4168 4.70796C10.2174 4.70796 10.0262 4.78718 9.88519 4.92818C9.74418 5.06919 9.66497 5.26043 9.66497 5.45984V6.95984C9.66497 7.15935 9.74422 7.35069 9.8853 7.49176C10.0264 7.63283 10.2177 7.71209 10.4172 7.71209C10.6167 7.71209 10.8081 7.63283 10.9491 7.49176C11.0902 7.35069 11.1687 7.15935 11.1687 6.95984Z"
                   fill="white"
                 />
               </svg> &nbsp;
               Buy Tickets
             </Button>
           </div>
         </Card>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-end mt-[36px]">
        <div className="rounded-[5px] bg-[linear-gradient(256.36deg,#FFFFFF_14.43%,rgba(153,153,153,0)_45.77%,#999999_87.58%)] p-[0.5px]">
          <div className="flex items-center bg-secondary-600  rounded-[5px] w-[113px] py-[12px] px-[14px] ">
            {/* <Image src="/leftArrow.svg" alt="chevron-left" width={7} height={5} /> */}
            <svg
              width="12"
              height="13"
              viewBox="0 0 12 13"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M7 9.20984L4 6.20984L7 3.20984L7 9.20984Z"
                fill="white"
                stroke="white"
                stroke-width="2"
                stroke-linejoin="round"
              />
            </svg>

            <div className="text-white text-[10px] flex-1 text-center">
              1 of 5
            </div>
            <svg
              width="10"
              height="13"
              viewBox="0 0 10 13"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M4.16797 3.20984L6.66797 6.20984L4.16797 9.20984L4.16797 3.20984Z"
                fill="white"
                stroke="white"
                stroke-width="2"
                stroke-linejoin="round"
              />
            </svg>

            {/* <Image src="/rightArrow.svg" alt="chevron-right" width={7} height={5} /> */}
          </div>
        </div>
      </div>
    </div>
  );
}
