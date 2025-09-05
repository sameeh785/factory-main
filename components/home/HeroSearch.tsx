import React from "react";
import Container from "@/components/common/Container";
import Button from "@/components/common/Button";

const HeroSearch: React.FC = () => {
  return (
    <Container className="relative py-[27px] border-b-[1px] border-secondary-900 !px-0 h-[392px]">
      <div className="mt-[71px]">
        <p className="font-bold text-[42px]">Discover Comedy Shows</p>
        <p className="text-[16px] mt-[8px]">
          Ready to laugh out loud? Grab your comedy show tickets now!
        </p>
      </div>
      <div className="grid grid-cols-4 gap-[20px] mt-[95px]">
        <div className="py-[22px] px-[20px] bg-white rounded-[7px]">
          <div className="flex justify-between items-center">
            <div className="flex flex-col">
              <div className="text-[16px] font-semibold bg-gradient-to-b from-[#FE250C] to-[#F88F14] bg-clip-text text-transparent">
                Location
              </div>
              <input
                className="outline-none text-[12px] font-semibold border-none text-secondary-40"
                placeholder="Search city or venue"
              />
            </div>
            <div>
              <svg
                width="16"
                height="25"
                viewBox="0 0 16 25"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g clip-path="url(#clip0_20_861)">
                  <path
                    d="M2.80679 14.4434H13.963C14.9662 14.4434 15.4677 15.6574 14.7599 16.3652L9.18179 21.9434C8.74117 22.384 8.02867 22.384 7.59273 21.9434L2.00991 16.3652C1.3021 15.6574 1.80366 14.4434 2.80679 14.4434Z"
                    fill="black"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_20_861">
                    <rect
                      width="15"
                      height="24"
                      fill="white"
                      transform="translate(0.885742 0.943359)"
                    />
                  </clipPath>
                </defs>
              </svg>
            </div>
          </div>
        </div>
     
        <div className="py-[22px] px-[20px] bg-white rounded-[7px]">
          <div className="flex justify-between items-center">
            <div className="flex flex-col">
              <div className="text-[16px] font-semibold bg-gradient-to-b from-[#FE250C] to-[#F88F14] bg-clip-text text-transparent">
                Date
              </div>
              <input
                className="outline-none text-[12px] font-semibold border-none text-secondary-40"
                placeholder="Pick a show date"
              />
            </div>
            <div>
              <svg
                width="16"
                height="25"
                viewBox="0 0 16 25"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g clip-path="url(#clip0_20_861)">
                  <path
                    d="M2.80679 14.4434H13.963C14.9662 14.4434 15.4677 15.6574 14.7599 16.3652L9.18179 21.9434C8.74117 22.384 8.02867 22.384 7.59273 21.9434L2.00991 16.3652C1.3021 15.6574 1.80366 14.4434 2.80679 14.4434Z"
                    fill="black"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_20_861">
                    <rect
                      width="15"
                      height="24"
                      fill="white"
                      transform="translate(0.885742 0.943359)"
                    />
                  </clipPath>
                </defs>
              </svg>
            </div>
          </div>
        </div>
        <div className="py-[22px] px-[20px] bg-white rounded-[7px]">
          <div className="flex justify-between items-center">
            <div className="flex flex-col">
              <div className="text-[16px] font-semibold bg-gradient-to-b from-[#FE250C] to-[#F88F14] bg-clip-text text-transparent">
                Comedy Club
              </div>
              <input
                className="outline-none text-[12px] font-semibold border-none text-secondary-40"
                placeholder="Select a nearby club"
              />
            </div>
            <div>
              <svg
                width="16"
                height="25"
                viewBox="0 0 16 25"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g clip-path="url(#clip0_20_861)">
                  <path
                    d="M2.80679 14.4434H13.963C14.9662 14.4434 15.4677 15.6574 14.7599 16.3652L9.18179 21.9434C8.74117 22.384 8.02867 22.384 7.59273 21.9434L2.00991 16.3652C1.3021 15.6574 1.80366 14.4434 2.80679 14.4434Z"
                    fill="black"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_20_861">
                    <rect
                      width="15"
                      height="24"
                      fill="white"
                      transform="translate(0.885742 0.943359)"
                    />
                  </clipPath>
                </defs>
              </svg>
            </div>
          </div>
        </div>
        <div className="py-[22px] px-[20px] bg-white rounded-[7px]">
          <div className="flex justify-between items-center">
            <div className="flex flex-col">
              <div className="text-[16px] font-semibold bg-gradient-to-b from-[#FE250C] to-[#F88F14] bg-clip-text text-transparent">
                Comedians
              </div>
              <input
                className="outline-none text-[12px] font-semibold border-none text-secondary-40"
                placeholder="Find your favorite acts"
              />
            </div>
            <div>
              <svg
                width="16"
                height="25"
                viewBox="0 0 16 25"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g clip-path="url(#clip0_20_861)">
                  <path
                    d="M2.80679 14.4434H13.963C14.9662 14.4434 15.4677 15.6574 14.7599 16.3652L9.18179 21.9434C8.74117 22.384 8.02867 22.384 7.59273 21.9434L2.00991 16.3652C1.3021 15.6574 1.80366 14.4434 2.80679 14.4434Z"
                    fill="black"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_20_861">
                    <rect
                      width="15"
                      height="24"
                      fill="white"
                      transform="translate(0.885742 0.943359)"
                    />
                  </clipPath>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default HeroSearch;
