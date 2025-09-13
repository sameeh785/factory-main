import { Ticket } from "lucide-react";
import Image from "next/image";
import { Nunito } from "next/font/google";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "700"], // pick weights you need
});

export function ShowsList() {
  const comedians = [
    {
      name: "Justin",
      lastName: "Martindale",
      image: "/comedian-headshot-male.jpg",
    },
    {
      name: "Aida",
      lastName: "Rodriguez",
      image: "/comedian-headshot-female-latina.jpg",
    },
    {
      name: "Rick",
      lastName: "Glassman",
      image: "/comedian-headshot-male-glasses.jpg",
    },
    {
      name: "Justine",
      lastName: "Marino",
      image: "/comedian-headshot-female-brunette.jpg",
    },
    {
      name: "Ruben",
      lastName: "Paul",
      image: "/comedian-headshot-male-african-american.jpg",
    },
    {
      name: "Special",
      lastName: "Guest",
      image: "/question-mark-silhouette.jpg",
    },
  ];

  return (
    <div>
      {/* Shows List */}
      <div className="mt-[34px]">
        <div className="bg-secondary-30 flex items-center justify-center px-[12px] py-[14px] rounded-[5px] border border-secondary-10">
          <div className="max-w-4xl w-full bg-gray-900 rounded-2xl border border-gray-700 overflow-hidden">
            {/* Header with cosmic background */}
            <div
              className="h-[102px]"
              style={{
                backgroundImage: `url('/allstars.svg')`,
                backgroundSize: "contain",
                backgroundRepeat: "no-repeat",
              }}
            ></div>

            <div className="p-8 flex gap-8">
              {/* Main content */}
              <div className="flex-1">
                <h2
                  className={`${nunito.className} text-[28px] font-bold text-white mb-4`}
                >
                  Friday Night All-stars
                </h2>

                <p
                  className={`${nunito.className} text-[16px] mb-8 leading-relaxed text-secondary-70`}
                >
                  TGIF!!! The stars are out tonight at The World Famous Laugh
                  Factory! Let us roll out the red carpet for you and treat you
                  to a lineup of comedy's #1 All Stars. It's all in the name.
                </p>

                <h3
                  className={`${nunito.className} text-[20px] font-bold text-white mb-6`}
                >
                  Features comedians:
                </h3>

                <div className="grid grid-cols-6 gap-4 mb-8">
                  {comedians.map((comedian, index) => (
                    <div key={index} className="text-center">
                      <div className="relative mb-3">
                        <div className="w-20 h-20 rounded-full border-4 border-orange-500 overflow-hidden mx-auto">
                          <Image
                            src={comedian.image || "/placeholder.svg"}
                            alt={`${comedian.name} ${comedian.lastName}`}
                            className="w-full h-full object-cover"
                            height={80}
                            width={80}
                          />
                        </div>
                      </div>
                      <div className="text-white text-[16px] font-semibold">
                        <div>{comedian.name}</div>
                        <div>{comedian.lastName}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <button className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold py-4 px-8 rounded-full text-[22px] flex items-center justify-center gap-3 transition-all duration-200">
                  <svg
                    width="25"
                    height="20"
                    viewBox="0 0 25 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M14.8438 18.1203L14.8508 15.7835C14.8508 15.4733 14.974 15.1758 15.1933 14.9565C15.4127 14.7371 15.7102 14.6139 16.0204 14.6139C16.3306 14.6139 16.628 14.7371 16.8474 14.9565C17.0667 15.1758 17.1899 15.4733 17.1899 15.7835V18.09C17.1899 18.6512 17.1899 18.9323 17.3696 19.105C17.5504 19.2765 17.8246 19.2648 18.3764 19.2415C20.5499 19.1493 21.8858 18.8565 22.8261 17.9162C23.7711 16.9758 24.0639 15.64 24.1561 13.463C24.1736 13.0313 24.1829 12.8143 24.1024 12.6708C24.0208 12.5273 23.6999 12.3477 23.0559 11.9872C22.6932 11.7849 22.391 11.4895 22.1807 11.1314C21.9703 10.7733 21.8594 10.3655 21.8594 9.95015C21.8594 9.53483 21.9703 9.12705 22.1807 8.76894C22.391 8.41083 22.6932 8.11539 23.0559 7.91315C23.6999 7.55382 24.0219 7.37299 24.1024 7.22949C24.1829 7.08599 24.1736 6.87015 24.1549 6.43732C24.0639 4.26032 23.7699 2.92565 22.8261 1.98415C21.8029 0.962155 20.3119 0.704321 17.7838 0.638988C17.7064 0.636962 17.6293 0.650464 17.5572 0.678695C17.4851 0.706926 17.4194 0.749315 17.3639 0.80336C17.3085 0.857406 17.2644 0.922013 17.2343 0.993369C17.2042 1.06472 17.1887 1.14138 17.1888 1.21882V4.11682C17.1888 4.42701 17.0656 4.7245 16.8462 4.94384C16.6269 5.16318 16.3294 5.2864 16.0192 5.2864C15.709 5.2864 15.4115 5.16318 15.1922 4.94384C14.9728 4.7245 14.8496 4.42701 14.8496 4.11682L14.8414 1.19899C14.8411 1.04448 14.7795 0.896407 14.6702 0.787263C14.5608 0.678119 14.4126 0.616821 14.2581 0.616821H10.1608C5.75078 0.616821 3.54578 0.616821 2.17494 1.98415C1.22994 2.92449 0.93711 4.26032 0.844944 6.43732C0.827444 6.86899 0.81811 7.08599 0.89861 7.22949C0.980277 7.37299 1.30111 7.55382 1.94511 7.91315C2.30787 8.11539 2.61004 8.41083 2.82039 8.76894C3.03075 9.12705 3.14166 9.53483 3.14166 9.95015C3.14166 10.3655 3.03075 10.7733 2.82039 11.1314C2.61004 11.4895 2.30787 11.7849 1.94511 11.9872C1.30111 12.3477 0.97911 12.5273 0.89861 12.6708C0.81811 12.8143 0.827444 13.0302 0.84611 13.4618C0.93711 15.64 1.23111 16.9758 2.17494 17.9162C3.54578 19.2835 5.75078 19.2835 10.1619 19.2835H13.6736C14.2243 19.2835 14.4984 19.2835 14.6699 19.1132C14.8414 18.9428 14.8426 18.6698 14.8438 18.1203ZM17.1888 11.1168V8.78349C17.1888 8.47329 17.0656 8.17581 16.8462 7.95647C16.6269 7.73713 16.3294 7.6139 16.0192 7.6139C15.709 7.6139 15.4115 7.73713 15.1922 7.95647C14.9728 8.17581 14.8496 8.47329 14.8496 8.78349V11.1168C14.8496 11.4272 14.9729 11.7248 15.1923 11.9443C15.4118 12.1637 15.7094 12.287 16.0198 12.287C16.3301 12.287 16.6278 12.1637 16.8472 11.9443C17.0667 11.7248 17.1888 11.4272 17.1888 11.1168Z"
                      fill="white"
                    />
                  </svg>
                  Buy Tickets
                </button>
              </div>

              {/* Date sidebar */}
              <div className="flex flex-col gap-4">
                <div className="border-2 border-orange-500 rounded-lg p-6 text-center bg-gray-800/50">
                  <div className="text-orange-400 font-bold text-sm mb-2 tracking-wide">
                    FRI-AUG
                  </div>
                  <div className="text-white text-6xl font-black mb-2">01</div>
                  <div className="text-white text-lg font-semibold">
                    7:30 PM
                  </div>
                </div>

                <div className="border-2 border-orange-500 rounded-lg p-4 text-center bg-gray-800/50">
                  <div className="text-orange-400 text-sm">📍</div>
                  <div className="text-white font-bold text-lg">SAN DIEGO!</div>
                </div>
              </div>
            </div>
          </div>
        </div>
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
