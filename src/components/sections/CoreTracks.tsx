import React from "react";
import Wrapper from "../shared/Wrapper";
import Button from "../shared/Button";
import QuarterBox from "../shared/QuarterBox";

const CoreTrackData = [
  {
    header: "Quarter I",
    description: "CS-101: Object-Oriented Programming using TypeScript",
    number: 1,
  },
  {
    header: "Quarter II",
    description:
      "W2-201: Developing Planet-Scale Web 2.0 Serverless Cloud Apps and APIs using Next.js 13 and Cloud Development Kit (CDK) for Terraform",
    number: 2,
  },
  {
    header: "Quarter III",
    description:
      "$-101: Dollar Making Bootcamp - Full-Stack Template and API Product Development",
    number: 3,
  },
];

const CoreTracks = () => {
  return (
    <section className="sm:ms-6 md:ms-0 md:mt-16 py-3 lg:mt-28 font-manrope relative bg-white">

      {/* background blob */}
      <div className="absolute left-0 hidden sm:block">
        <div className="blur-[150px] -z-20 bg-[#05c19cb3] w-64 h-64 rounded-full" />
      </div>

      <Wrapper>

        {/* ---------- TEXT CONTENT ---------- */}
        {/* center on sm + md, left only on lg */}
        <div className="max-w-screen-sm mx-auto text-center lg:text-left lg:mx-0">
          <h4 className="text-teal-700 font-bold text-lg mt-4">
            Program of Studies
          </h4>

          <h2 className="text-3xl font-bold leading-8 text-black">
            Core Courses <br /> (Common in All Specializations):
          </h2>

          <p className="mt-3 text-lg text-slate-600 leading-[30px] max-w-xl mx-auto lg:mx-0">
            Every participant of the program will start by completing the following three core courses:
          </p>

          <div className="mt-4 flex justify-center lg:justify-start">
            <Button text="Enroll Now" />
          </div>
        </div>

        {/* ---------- CARDS GRID ---------- */}
        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-3
            gap-6
            lg:gap-10
            my-20
            w-full
            max-w-[1400px]
            mx-auto
            
          "
        >
          {CoreTrackData.map((item, index) => (
            <QuarterBox
              key={index}
              title={item.header}
              paragraph={item.description}
              num={item.number}
              haveBorder={true}
            />
          ))}
        </div>

      </Wrapper>
    </section>
  );
};

export default CoreTracks;
