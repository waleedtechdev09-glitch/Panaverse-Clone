"use client";

import React, { useState } from "react";
import Wrapper from "../shared/Wrapper";
import QuarterBox from "../shared/QuarterBox";
import Image from "next/image";

import metaverse from "@/assets/metaverse.png";
import ai from "@/assets/ai.png";
import cnc from "@/assets/cnc.png";
import iot from "@/assets/iot.png";
import genetics from "@/assets/gbs.png";
import network from "@/assets/network.png";

const data = [
  {
    slug: "wmd",
    header: "Web 3.0 (Blockchain) and Metaverse Specialization",
    description:
      "This Web 3.0 and Metaverse specialization focuses on developing full-stack Web 3.0 and Metaverse experiences...",
    image: metaverse,
    quarters: [
      { header: "Quarter IV", description: "W2-201: Developing Planet-Scale Web 2.0 Serverless Cloud Cloud Apps and APIs using Next.js 13 and Cloud Development Kit (CDK) for Terraform", number: 4 },
      { header: "Quarter V", description: "W2-201: Developing Planet-Scale Web 2.0 Serverless Cloud Cloud Apps and APIs using Next.js 13 and Cloud Development Kit (CDK) for Terraform", number: 5 },
    ],
  },
  {
    slug: "ai",
    header: "Artificial Intelligence (AI) and Deep Learning Specialization",
    description: "The AI and Deep Learning specialization focuses...",
    image: ai,
    quarters: [
      { header: "Quarter IV", description: "W2-201: Developing Planet-Scale Web 2.0 Serverless Cloud Cloud Apps and APIs using Next.js 13 and Cloud Development Kit (CDK) for Terraform", number: 4 },
      { header: "Quarter V", description: "AI-361: Deep Learning and MLOps", number: 5 },
    ],
  },
  {
    slug: "cnc",
    header: "Cloud-Native Computing Specialization",
    description: "The Cloud-Native Computing Specialization focuses...",
    image: cnc,
    quarters: [
      { header: "Quarter IV", description: "W2-201: Developing Planet-Scale Web 2.0 Serverless Cloud Cloud Apps and APIs using Next.js 13 and Cloud Development Kit (CDK) for Terraform", number: 4 },
      { header: "Quarter V", description: "W2-201: Developing Planet-Scale Web 2.0 Serverless Cloud Cloud Apps and APIs using Next.js 13 and Cloud Development Kit (CDK) for Terraform", number: 5 },
    ],
  },
  {
    slug: "iot",
    header: "Ambient Computing and IoT Specialization",
    description: "The Ambient Computing and IoT Specialization focuses...",
    image: iot,
    quarters: [
      { header: "Quarter IV", description: "W2-201: Developing Planet-Scale Web 2.0 Serverless Cloud Cloud Apps and APIs using Next.js 13 and Cloud Development Kit (CDK) for Terraform", number: 4 },
      { header: "Quarter V", description: "W2-201: Developing Planet-Scale Web 2.0 Serverless Cloud Cloud Apps and APIs using Next.js 13 and Cloud Development Kit (CDK) for Terraform", number: 5 },
    ],
  },
  {
    slug: "gbs",
    header: "Genomics and Bioinformatics Specialization",
    description: "Genomics is the study...",
    image: genetics,
    quarters: [
      { header: "Quarter IV", description: "W2-201: Developing Planet-Scale Web 2.0 Serverless Cloud Cloud Apps and APIs using Next.js 13 and Cloud Development Kit (CDK) for Terraform", number: 4 },
      { header: "Quarter V", description: "W2-201: Developing Planet-Scale Web 2.0 Serverless Cloud Cloud Apps and APIs using Next.js 13 and Cloud Development Kit (CDK) for Terraform", number: 5 },
    ],
  },
  {
    slug: "npt",
    header: "Network Programmability and Automation Specialization",
    description: "More than ever, network engineers are finding...",
    image: network,
    quarters: [
      { header: "Quarter IV", description: "W2-201: Developing Planet-Scale Web 2.0 Serverless Cloud Cloud Apps and APIs using Next.js 13 and Cloud Development Kit (CDK) for Terraform", number: 4 },
      { header: "Quarter V", description: "W2-201: Developing Planet-Scale Web 2.0 Serverless Cloud Cloud Apps and APIs using Next.js 13 and Cloud Development Kit (CDK) for Terraform", number: 5 },
    ],
  },
];

const SpecializedTracks = () => {
  const [selectedItem, setSelectedItem] = useState("wmd");
  const selectedItemData = data.find((item) => item.slug === selectedItem);

  return (
    <section className="font-manrope px-4 md:px-6 lg:px-0 md:py-0 py-3 md:mt-24 bg-white">
      <Wrapper>

        {/* -------- HEADER -------- */}
        <div className="max-w-2xl mx-auto text-center lg:text-left lg:mx-0">
          <h2 className="text-3xl md:text-4xl font-bold">
            Specialized Tracks:
          </h2>

          <p className="mt-3 text-base md:text-lg text-slate-600 leading-[28px]">
            After completing the first three quarters the participants will select one:
          </p>
        </div>

        {/* -------- LAYOUT -------- */}
        <div className="mt-10 flex flex-col lg:flex-row gap-6">

          {/* LEFT CONTENT */}
          <div className="w-full lg:w-2/3 shadow-xl rounded-xl border border-slate-200 py-6 px-6 lg:py-10 lg:px-10 lg:sticky lg:top-28 bg-white">
            <h4 className="text-teal-700 text-sm md:text-base lg:text-lg font-medium">
              Specialized Program
            </h4>

            <h3 className="text-lg md:text-xl lg:text-2xl font-bold mt-2">
              {selectedItemData?.header}
            </h3>

            <p className="text-sm md:text-base lg:text-lg text-slate-600 mt-3 leading-[26px]">
              {selectedItemData?.description}
            </p>

            <button className="text-teal-700 text-base md:text-lg mt-4 underline flex gap-x-2 items-end">
              Learn more
            </button>

            {/* QUARTERS */}
            <div className="flex flex-col md:flex-row gap-4 mt-12 lg:mt-16">
              {selectedItemData?.quarters.map((q, idx) => (
                <QuarterBox
                  key={idx}
                  title={q.header}
                  paragraph={q.description}
                  num={q.number}
                  haveBorder={false}    
                />
              ))}
            </div>
          </div>

          {/* RIGHT LIST */}
          <div className="w-full lg:w-1/3 bg-white py-2 space-y-2">
            {data.map((item, index) => (
              <div key={index}>
                <div
                  onClick={() => setSelectedItem(item.slug)}
                  className="flex space-x-3 group cursor-pointer border border-transparent hover:border-slate-300 rounded-lg p-2 transition"
                >
                  <div className="w-14 h-14 md:w-20 md:h-20 rounded-md overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.header}
                      className="object-cover w-full h-full"
                    />
                  </div>

                  <div>
                    <h4 className="text-teal-700 text-xs md:text-sm font-medium">
                      Specialized Program
                    </h4>

                    <h3 className="text-sm md:text-base font-bold leading-tight">
                      {item.header}
                    </h3>
                  </div>
                </div>

                <div className="border-b border-slate-200 mt-2"></div>
              </div>
            ))}
          </div>

        </div>
      </Wrapper>
    </section>
  );
};

export default SpecializedTracks;
