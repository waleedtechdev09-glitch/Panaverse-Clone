import React from "react";
import female from "@/assets/Female.png";
import Wrapper from "../shared/Wrapper";
import Image from "next/image";

const outComePoint = [
  "Product Ownership",
  "Freelacing",
  "Global Marketing by DAO",
  "Boosting Economy",
];

const Outcome = () => {
  return (
    <section className="relative px-4 sm:px-6 lg:px-0 py-6 md:py-0 md:mt-20 lg:mt-28 bg-white overflow-hidden">
      <Wrapper>
        <div className="flex flex-col-reverse lg:flex-row items-center gap-10 lg:gap-16 relative">

          {/* background blob */}
          <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/4 -z-10">
            <div className="blur-[150px] bg-[#05C19C99] w-[280px] h-[280px] rounded-full"></div>
          </div>

          {/* left image */}
          <div className="w-full lg:w-1/2 flex justify-center">
            <Image
              src={female}
              alt="female employ"
              className="w-full max-w-md h-auto object-cover"
            />
          </div>

          {/* right content */}
          <div className="w-full lg:w-1/2">
            <h2 className="font-bold text-2xl sm:text-3xl lg:text-4xl font-manrope text-center lg:text-left">
              The Outcome for Participants of the Program
            </h2>

            <p className="mt-4 text-slate-600 text-base sm:text-lg leading-[26px] sm:leading-[30px] text-center lg:text-left">
              As a graduate of this program, you will own valuable products such
              as Full-Stack App Templates, AR and VR Experiences, and APIs that
              are marketed globally by the Panaverse DAO. You will also have the
              opportunity to offer your services at a rate of $50 per hour,
              providing a path to financial stability while contributing to the
              growth of Pakistan software exports.
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {outComePoint.map((item, index) => (
                <div key={index} className="flex items-start gap-2">
                  <svg
                    width="40"
                    height="40"
                    viewBox="0 0 52 52"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="flex-shrink-0"
                  >
                    <path
                      d="M20.3431 5.65686C23.4673 2.53266 28.5327 2.53266 31.6569 5.65685L46.3431 20.3431C49.4673 23.4673 49.4673 28.5327 46.3431 31.6569L31.6569 46.3431C28.5327 49.4673 23.4673 49.4673 20.3431 46.3431L5.65686 31.6569C2.53266 28.5327 2.53266 23.4673 5.65685 20.3431L20.3431 5.65686Z"
                      fill="url(#paint0_radial_1_48)"
                    />
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M17 24.9206C19.0707 25.3461 21.734 26.1698 23.75 27.465C26.1177 24.3345 30.371 21.406 35 19C30.6042 23.2739 26.9667 28.1236 24.5 33C22.5117 30.2129 20.3398 27.6189 17 24.9206Z"
                      fill="white"
                    />
                    <defs>
                      <radialGradient
                        id="paint0_radial_1_48"
                        cx="0"
                        cy="0"
                        r="1"
                        gradientUnits="userSpaceOnUse"
                        gradientTransform="translate(16.5455 -6.96429) rotate(59.1918) scale(77.3011 169.686)"
                      >
                        <stop offset="0.125" stopColor="#00E1F0" />
                        <stop offset="1" stopColor="#00616C" />
                      </radialGradient>
                    </defs>
                  </svg>

                  <h3 className="font-medium text-base sm:text-lg text-black leading-tight">
                    {item}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Wrapper>
    </section>
  );
};

export default Outcome;