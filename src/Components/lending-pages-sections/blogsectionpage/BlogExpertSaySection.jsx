import React, { useState } from "react";
import { ExpertsData } from "./ExpertData.js";
import { Clock, Heart } from "lucide-react";

const BlogExpertSaySection = () => {
  const [showAll, setShowAll] = useState(false);

  const visibleExperts = showAll ? ExpertsData : ExpertsData.slice(0, 4);

  return (
    <section className="md:py-8 py-5 px-4 md:px-10 bg-gray-50">
      <div className="text-center mb-10">
        <h2 className="text-2xl md:text-4xl font-semibold">
          Hear It From the Experts
        </h2>
        <p className="text-gray-600 md:text-md text-sm">
          Quick videos and conversations that break down financial topics simply
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 place-items-center">
        {visibleExperts.map((expert) => (
          <div
            key={expert.id}
            className="bg-white rounded-xl shadow-md hover:shadow-lg 
                       transition-all duration-300 hover:-translate-y-1
                       flex flex-col h-full min-h-[320px]
                       w-full sm:w-full"
          >
            {/* Top Image */}
            <img
              src={expert.image}
              alt={expert.name}
              className="w-full h-30 object-cover rounded-t-xl"
            />

            {/* Tags */}
            <div className="flex items-center justify-between mt-2 px-3">
              <div className="bg-[#ECEBFF] rounded-full px-3 py-1 text-[#434CEE] text-[12px] font-medium">
                Company
              </div>
              <div className="bg-[#ECEBFF] rounded-full px-3 py-1 text-[#434CEE] text-[12px] font-medium flex items-center gap-1">
                <Clock className="h-4 w-4 text-[#818183]" />
                1h 30m
              </div>
            </div>

            {/* Content */}
            <div className="flex flex-col flex-grow px-3 pt-3">
              <h3 className="text-md font-semibold mb-2">
                {expert.title}
              </h3>

              {/* 👇 This makes height equal */}
              <p className="text-gray-600 text-sm flex-grow">
                {expert.description}
              </p>

              {/* Bottom Fixed Section */}
              <div className="flex items-center justify-between relative bottom-2">
                <div className="flex items-center gap-2">
                  <img
                    src={expert.profileImg}
                    alt={expert.name}
                    className="h-9 w-9 rounded-full object-cover"
                  />
                  <p className="font-medium text-[14px]">
                    {expert.name}
                  </p>
                </div>

                <div className="h-9 w-9 rounded-full flex items-center justify-center bg-[#CCCCCC80]">
                  <Heart className="h-5 w-5 text-white" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* View All Button */}
      {!showAll && (
        <div className="flex items-center w-full justify-end mt-5">
          <button
            onClick={() => setShowAll(true)}
            className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition cursor-pointer"
          >
            View All Experts
          </button>
        </div>
      )}
    </section>
  );
};

export default BlogExpertSaySection;
