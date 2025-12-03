import React from "react";

const QuarterBox = ({ title, paragraph, num, haveBorder = false }) => {
  return (
    <div
      className={`
        relative 
        bg-white 
        rounded-md 
        overflow-hidden
        min-h-[230px]
        p-6 flex flex-col items-center justify-center text-center
        transition-all duration-200

        ${haveBorder ? "border-2 border-gray-300" : "border border-transparent"}
      `}
    >

      {/* Watermark Number */}
      <span
        className="
          absolute 
          font-bold 
          text-gray-200 
          leading-none 
          pointer-events-none
          top-2 right-4
          text-6xl sm:text-7xl md:text-[110px] lg:text-[140px]
        "
      >
        {num}
      </span>

      {/* Title */}
      <h3 className="text-lg md:text-xl font-bold text-black relative z-10">
        {title}
      </h3>

      {/* Description */}
      <p
        className="
          mt-2 text-sm md:text-base
          leading-6 text-slate-600 
          relative z-10
          max-w-xs
        "
      >
        {paragraph}
      </p>

    </div>
  );
};

export default QuarterBox;
