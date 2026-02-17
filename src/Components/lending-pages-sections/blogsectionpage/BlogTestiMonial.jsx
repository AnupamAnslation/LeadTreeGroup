import React, { useState, useRef } from "react";
import Slider from "react-slick";
import { testimonialData } from "./TestimonialData";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { ChevronLastIcon, ChevronLeft, ChevronRight } from "lucide-react";

const BlogTestimonial = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const sliderRef = useRef(null);

  const settings = {
    dots: false,
    infinite: true,
    speed: 600,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    centerMode: true,
    centerPadding: "0px",
    beforeChange: (_, newIndex) => setActiveIndex(newIndex),

    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          centerMode: false,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          centerMode: false,
        },
      },
    ],
    slidesToShow: 3,
  };

  return (
    <section className="md:py-12 py-10 px-4 md:px-6 bg-gray-50 overflow-hidden">
      <div className="flex w-full items-center justify-center flex-col gap-2">
  <h2 className="text-3xl md:text-4xl font-semibold text-center">
     Our Success Stories
        </h2>
        <p className="text-gray-600 md:text-md text-sm md:w-[450px] text-center">
          Real leaders share how they crushed dead-end leads and boosted sales with our game changing solutions.
        </p>
      
      </div>

      <div
        className="flex justify-center md:justify-center gap-4 mb-8
                      md:overflow-x-auto overflow-x-hidden md:overflow-visible
                      scrollbar-hide px-2 py-2  "
      >
        {testimonialData.map((item, index) => (
          <div
            key={item.id}
            onClick={() => sliderRef.current.slickGoTo(index)}
            className={`flex-shrink-0 cursor-pointer transition-all duration-300 py-3 
            ${
              index === activeIndex
                ? "-translate-y-3 scale-110 z-10"
                : "opacity-50 scale-95"
            }`}
          >
            <img
              src={item.image}
              alt={item.name}
              className="h-12 w-12 md:h-16 md:w-16 rounded-full border-4 border-white shadow-md"
            />
          </div>
        ))}
      </div>

      {/* SLIDER */}
      <Slider ref={sliderRef} {...settings}>
        {testimonialData.map((item, index) => (
          <div key={item.id} className="p-3">
            <div
              className={`p-6 md:p-8 rounded-xl shadow-md transition-all duration-300 text-center min-h-[200px] border border-gray-300 cursor-pointer hover:-translate-y-1 
              ${
                index === activeIndex
                  ? "bg-white scale-105"
                  : "bg-gray-100 scale-95 opacity-75"
              }`}
            >
              <div className="flex w-full gap-2">
                {" "}
                <img src={item.image} className="h-10 w-10 rounded-full" />{" "}
                <div className="flex flex-col ">
                  {" "}
                  <h4 className="font-semibold">{item.name}</h4>{" "}
                  <p className="text-xs text-gray-500">{item.role}</p>{" "}
                </div>{" "}
              </div>{" "}
              <div className="flex md:items-center justify-center mt-5">
                {" "}
                <p className="text-gray-800 text-sm font-sembold">
                  "{item.text}"
                </p>{" "}
              </div>{" "}
            </div>
          </div>
        ))}
      </Slider>

      {/* PREV NEXT */}
      <div className="flex md:justify-center  justify-end gap-6 md:mt-6 mt-3 ">
        <button
          onClick={() => sliderRef.current.slickPrev()}
          className="h-10 w-10 bg-gray-200 rounded-full transition-all duration-300 text-sm flex items-center justify-center hover:bg-blue-500 cursor-pointer hover:text-white text-gray-500"
        >
        <ChevronLeft className="h-7 w-7 "/>
        </button>

        <button
          onClick={() => sliderRef.current.slickNext()}
         className="h-10 w-10 bg-gray-200 rounded-full transition-all duration-300 text-sm flex items-center justify-center hover:bg-blue-500 cursor-pointer hover:text-white text-gray-500"
        >
        <ChevronRight className="h-7 w-7 "/>
        </button>
      </div>
    </section>
  );
};

export default BlogTestimonial;
