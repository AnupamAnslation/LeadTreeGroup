import React, { useRef, useState } from "react";
import Slider from "react-slick";
import { motion } from "framer-motion";
import { Security } from "@mui/icons-material";
import TrustHand from "../../assets/TrustHand.png"


import {
  
  Headset,
  ShieldAlert,
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  HandCoinsIcon,
} from "lucide-react";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// ---- SLIDE DATA ----
const trustData = [
  {
    title: "Security",
    desc: "Your Information is protected with bank level 258 bit encryption who never share your data without your permission.",
    icon: <ShieldAlert size={30} className="text-blue-500" />,
    img: TrustHand,
  },
  {
    title: "100% Transparency",
    desc: " We have No hidden charges, we follow Clear process from start to finish without any bogus",
    icon: <Security sx={{ fontSize: 30, color: "#3B82F6" }} />,
    img: TrustHand,
  },
  {
    title: "Trusted Partners",
    desc: "We work only with verified and reliable financial vendors. Always cross check about our partners before applying",
    icon: <HandCoinsIcon size={30} className="text-blue-500" />,
     img: TrustHand,
  },
  {
    title: "Support",
    desc: "Our experts are always available to help you. We love to assist our customers with best expertise support",
    icon: <Headset size={30} className="text-blue-500" />,
     img: TrustHand,
  },
];



const WhyTrustPage = () => {
  const sliderRef = useRef(null);
const [currentSlide, setCurrentSlide] = useState(0);

const isFirstSlide = currentSlide === 0;
const isLastSlide = currentSlide === trustData.length - 1;


const settings = {
  arrows: false,
  dots: false,
  infinite: true,
  speed: 1000,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 2000,
  pauseOnHover: true,
  afterChange: (index) => setCurrentSlide(index),
};

  return (
    <motion.div className="w-full relative md:top-22 top-8 md:min-h-[700px]  "
      initial={{ opacity: 0, y: 20 }}        
      whileInView={{ opacity: 1, y: -15 }}      
      transition={{ duration: 1, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.3 }}  >
      {/* HEADING */}
      <div className="flex flex-col items-center text-center px-4 mt-2">
        <h2 className="font-semibold text-[27px] md:text-[35px]">
          Why <span className="text-blue-500">Millions</span> trust us?
        </h2>
        <p className="md:text-[18px] text-[15px] text-[#8D929A] md:w-[600px] w-[320px]">
          We're committed to transparency, security, and helping you find the
          best financial solutions.
        </p>
      </div>

      {/* SLIDER */}
      <Slider ref={sliderRef} {...settings}>
        {trustData.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="p-2 items-center flex justify-center w-full "
          >
            <div className="flex flex-col md:flex-row items-center justify-around  px-2 md:px-20 py-5 md:min-h-[300px]  rounded-md mt-10">
              {/* LEFT SIDE */}
              <div className="md:w-1/3 flex flex-col px-3 items-start">
                <div className=" flex items-center gap-4  ">
                  <div className="h-10 w-10 rounded-full bg-[#C7C9FA47] flex items-center justify-center">
                    {item.icon}
                  </div>
                  <h3 className="text-[24px] md:text-[28px] font-semibold text-[#0E1828]">
                    {item.title}
                  </h3>
                </div>

                <div>
                  <p className="text-[#8E8E93] text-[15px] md:text-[16px] w-[320px] font-sans px-4">
                    {item.desc}
                  </p>
                </div>
              </div>

              {/* RIGHT SIDE */}
              <div className="md:w-1/2 flex justify-center">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-[370px] md:w-[600px]  "
                />
              </div>
            </div>
          </motion.div>
        ))}
      </Slider>

 
      <div className="flex justify-end md:gap-6 gap-3 p-2">

  {/* PREVIOUS BUTTON */}
  <motion.button
    whileHover={!isFirstSlide ? { scale: 1.1 } : {}}
    whileTap={!isFirstSlide ? { scale: 0.9 } : {}}
    onClick={() => !isFirstSlide && sliderRef.current.slickPrev()}
    disabled={isFirstSlide}
    className={`w-10 h-10 rounded-full shadow-sm flex items-center justify-center transition cursor-pointer
      ${isFirstSlide 
        ? "bg-gray-200 cursor-not-allowed opacity-50" 
        : "bg-[#F2F2F7] hover:bg-blue-500 hover:text-white"
      }`}
  >
    <ChevronLeft className="text-[#AEAEB2] hover:text-white" />
  </motion.button>

  {/* NEXT BUTTON */}
  <motion.button
    whileHover={!isLastSlide ? { scale: 1.1 } : {}}
    whileTap={!isLastSlide ? { scale: 0.9 } : {}}
    onClick={() => !isLastSlide && sliderRef.current.slickNext()}
    disabled={isLastSlide}
    className={`w-10 h-10 rounded-full shadow-sm flex items-center justify-center transition cursor-pointer
      ${isLastSlide 
        ? "bg-gray-200 cursor-not-allowed opacity-50" 
        : "bg-[#F2F2F7] hover:bg-blue-500 hover:text-white"
      }`}
  >
    <ChevronRight className="text-[#AEAEB2] hover:text-white" />
  </motion.button>

</div>

<div className="w-full flex  items-center justify-center p-2 mt-3">
<div className="w-5xl flex items-center justify-center md:gap-8 gap-5  flex-col md:flex-row ">
<h2 className="md:w-[135px] w-full font-semibold text-[#6B7280] md:text-[18px] text-[19px]">Verified by the Best</h2>
<div className="w-[220px] h-[90px] rounded-md bg-[#D0D4DA]"></div>
<div className="w-[220px] h-[90px] rounded-md bg-[#D0D4DA]"></div>
</div>

</div>

    </motion.div>
  );
};

export default WhyTrustPage;
