import Wrapper from "@/components/shared/Wrapper";
import React from "react";
import Heroposter from "@/assets/Hero-Poster.png";
import Image from "next/image";
import Button from "../shared/Button";

const Hero = () => {
  return (
    <section className="px-4 sm:px-6 lg:px-0 py-10 bg-white">
      <Wrapper>
        {/* container */}
        <div className="grid lg:grid-cols-2 gap-10 items-center font-manrope">

          {/* left */}
          <div className="text-center lg:text-left">
            {/* heading small */}
            <h4 className="text-teal-700 text-sm sm:text-base font-bold mt-2">
              Presidential Initiative for Artificial Intelligence and Computing (PIAIC)
            </h4>

            {/* main heading */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 leading-[38px] sm:leading-[48px] md:leading-[60px]">
              Certified Web 3.0 and Metaverse Developer
            </h1>

            {/* para 1 */}
            <p className="mt-6 text-base sm:text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 leading-[28px]">
              A One and Quarter Years Panaverse DAO Earn as you Learn Program
              Getting Ready for the Next Generation of the Internet
            </p>

            {/* para 2 */}
            <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 leading-[28px]">
              Consolidating Web 3.0, Metaverse, Artificial Intelligence (AI),
              Cloud, Edge, Ambient Computing/IoT, Network Automation, and
              Bioinformatics Technologies
            </p>

            {/* button */}
            <div className="mt-6 flex justify-center lg:justify-start">
              <Button text="Learn More" />
            </div>
          </div>

          {/* right */}
          <div className="flex justify-center lg:justify-end">
            <Image
              src={Heroposter}
              alt="Hero Poster"
              className="w-[260px] sm:w-[340px] md:w-[420px] lg:w-[500px] h-auto"
              priority
            />
          </div>
        </div>
      </Wrapper>
    </section>
  );
};

export default Hero;
