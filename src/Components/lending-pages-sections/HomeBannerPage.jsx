import { Search } from "lucide-react";
import React, { useState } from "react";
import PromptBox from "./PromptBox";
import { AnimatePresence } from "framer-motion";

const HomeBannerPage = () => {
  const [PromptOpen, setPromptOpen] = useState(false);

  return (
    <section className="w-full bg-black flex flex-col items-center justify-center py-16 px-4">
      {/* Content Wrapper */}
      <div className="w-full max-w-5xl flex flex-col items-center gap-6 text-center">
        {/* Small Heading */}
        <h2
          className="text-lg md:text-xl font-semibold bg-[linear-gradient(90deg,#FFFFFF_0%,#5D64EA_48.56%,#779EF2_100%)]
          bg-clip-text text-transparent"
        >
          Lead Tree Smart Assistant
        </h2>

        {/* Main Heading */}
        {/* <h1 className="sm:text-3xl md:text-6xl lg:text-2xl xl:text-6xl  font-semibold text-white"> */}
        <h1 className="text-2xl sm:text-3xl md:text-xl lg:text-4xl 2xl:text-7xl font-semibold text-white">
          Not Sure Where to Start? Just Ask.
        </h1>

        {/* Paragraph */}
        <p className="text-sm sm:text-base md:text-lg text-white max-w-2xl">
          Describe what you’re looking for and get tailored options instantly
        </p>

        {/* Search Form */}
        <form className="w-full flex flex-col items-center gap-4 mt-6">
          <div
            className="relative w-full max-w-2xl"
            onClick={() => setPromptOpen(true)}
          >
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9CA5AC] h-5 w-5" />

            <input
              type="text"
              readOnly
              className="w-full h-12 md:h-14 rounded-full bg-white pl-12 pr-4 text-sm md:text-base text-gray-800 
              focus:outline-none cursor-pointer"
              placeholder="Ask... “I want a home loan”"
            />
          </div>

          {/* Bottom Text */}
          <p className="text-xs md:text-sm text-[#D1D1D6] text-center">
            🔒 Secure · No impact on credit score · Takes under 2 minutes
          </p>
        </form>
      </div>

      {/* Prompt Modal */}
      <AnimatePresence>
        {PromptOpen && (
          <PromptBox open={PromptOpen} onClose={() => setPromptOpen(false)} />
        )}
      </AnimatePresence>
    </section>
  );
};

export default HomeBannerPage;
