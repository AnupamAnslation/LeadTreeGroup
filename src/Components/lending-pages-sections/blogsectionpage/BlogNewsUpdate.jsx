import { ArrowDown, ArrowRight } from "lucide-react";
import React from "react";

const BlogNewsUpdate = () => {
  return (
    <section className="w-full flex justify-center md:px-4 md:py-8">
      <div
        className="w-full md:max-w-6xl bg-gray-50
                      md:rounded-2xl p-5 md:p-15 shadow-xs"
      >
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* LEFT CONTENT */}
          <div className="text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-semibold text-center">
              Stay Up to Date!
            </h2>
            <p className="text-gray-600 mt-2 md:text-md text-sm md:w-[450px] text-center">
              Subscribe to our newsletter to get the latest updates.
            </p>
          </div>

          {/* RIGHT INPUT SECTION */}
          <div className="w-full md:w-auto">
            <p className="flex items-center w-full gap-1 text-gray-700 ">
              Sign up to our newsletter <ArrowDown className="h-5 w-5" />
            </p>
            <div className="relative w-full md:w-[400px]  flex  items-center mt-3 md:flex-row flex-col md:gap-0 gap-1">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full py-3 pl-5  rounded-2xl 
                           border border-gray-300 
                           focus:outline-none focus:ring-1 
                           focus:ring-blue-500 
                           bg-white text-sm"
              />
              <div className="">
                <button
                  className=" md:w-30 w-full absolute right-0 md:bottom-0 md:mt-0 mt-1 rounded-2xl py-3 justify-center 
                           px-5 
                           bg-blue-600 text-white 
                           flex items-center gap-2 
                           hover:bg-blue-700 transition"
                >
                  Subscribe
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogNewsUpdate;
