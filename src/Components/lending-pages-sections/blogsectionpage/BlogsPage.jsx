import React, { useRef, useState } from "react";
import { blogData } from "./BlogData.js";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Nav from "../../Nav";
import BlogExpertSaySection from "./BlogExpertSaySection.jsx";
import BlogTestiMonial from "./BlogTestiMonial.jsx";
import BlogNewsUpdate from "./BlogNewsUpdate.jsx";
import Footer from "../../Footer.jsx";

const BlogsPage = () => {
  const sliderRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const settings = {
    arrows: false,
    dots: true,
     infinite: true, 
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    afterChange: (index) => setCurrentSlide(index),

    appendDots: (dots) => (
      <div className="mt-3">
        <ul className="flex justify-center ">{dots}</ul>
      </div>
    ),

    customPaging: (i) => (
      <div
        className={`w-2 h-2 rounded-full transition-all duration-200 ${
          i === currentSlide ? "bg-blue-500 scale-125" : "bg-gray-300"
        }`}
      />
    ),
  };

  return (
    <>
      <Nav />

      <div className="w-full mx-auto  ">
<div className="w-full py-2">
{/* SLIDER */}
        <Slider ref={sliderRef} {...settings}>
          {blogData.map((blog) => (
            <div key={blog.id} className="flex flex-col gap-6 p-2">

              {/* TOP CONTENT */}
              <div className="flex flex-col md:flex-row justify-between gap-6 md:px-5 px-2">
                <div className="md:w-2/5">
                  <h1 className="text-xl md:text-5xl lg:text-3xl xl:text-3xl 2xl:text-4xl  font-bold">
                    {blog.title}
                  </h1>
                </div>

                <div className="md:w-1/3 md:p-2 flex flex-col gap-2 ">
                  <p className="text-gray-600 text-sm">
                    A practical guide to {blog.title} finding the best loan with best vendors
                  </p>
                  <button className="md:w-[40%] w-full px-2 py-2 rounded-full border border-gray-800 hover:bg-black hover:text-white transition flex items-center gap-1 cursor-pointer justify-center">
                    Read More <ChevronRight size={18}/>
                  </button>
                </div>
              </div>

              {/* IMAGE */}
              <div className="md:w-6xl lg:w-full mx-auto mt-4  md:px-5 ">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-[310px] md:h-[300px] object-cover rounded-xl"
                />
              </div>
            </div>
          ))}
        </Slider>

        {/* CUSTOM ARROWS BELOW SLIDER */}
        <div className="flex justify-end items-center gap-6 md:mt-1 mt-4 px-3 py-2">

          {/* PREV */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => sliderRef.current.slickPrev()}
            disabled={currentSlide === 0}
            className={`md:w-12 md:h-12 h-8 w-8  border border-gray-400 rounded-full flex items-center justify-center transition cursor-pointer
              ${
                currentSlide === 0
                  ? "bg-gray-200 opacity-50 cursor-not-allowed"
                  : "bg-gray-100 hover:bg-blue-500 hover:text-white"
              }`}
          >
            <ChevronLeft className="md:h-6 md:w-6 w-5 h-5" />
          </motion.button>

          {/* NEXT */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => sliderRef.current.slickNext()}
            disabled={currentSlide === blogData.length - 1}
            className={`md:w-12 md:h-12 h-8 w-8  border border-gray-400 rounded-full flex items-center justify-center transition cursor-pointer
              ${
                currentSlide === blogData.length - 1
                  ? "bg-gray-200 opacity-50 cursor-not-allowed"
                  : "bg-gray-100 hover:bg-blue-500 hover:text-white"
              }`}
          >
            <ChevronRight className="md:h-6 md:w-6 w-5 h-5" />
          </motion.button>
        </div>
</div>
        <BlogExpertSaySection/>
        <BlogTestiMonial/>
      <BlogNewsUpdate/>
      <Footer/>
      </div>
    </>
  );
};

export default BlogsPage;
