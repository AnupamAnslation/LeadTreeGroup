import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay } from "swiper/modules";



const FinanceSlider = () => {
  const [financeImageData, setFinanceImageData] = useState([]);

  useEffect(() => {
    const fetchFinanceImage = async () => {
      try {
        const data = await fetch("/FinanceSlideData/FinanceData.json");
        const response= await data.json();
        setFinanceImageData(response);
      } catch (error) {
        console.log("Error is", error);
      }
    };

    fetchFinanceImage();
  }, []);

  if (!financeImageData.length) return null;



  return (
    <div className="w-full py-10 min-h-[400px] relative md:top-15 top-25   ">
      <div className="flex  items-center flex-col justify-center">
        <h2 className="md:text-4xl text-[27px] text-center flex  md:flex-row flex-col">
      Trusted by 35000+<span className="text-blue-500 font-semibold">
            Top Partners
          </span>
        </h2>
      </div>

      <div className="md:mt-10 mt-5 flex items-center justify-center">
        <Swiper className=""
  modules={[Autoplay]}
  spaceBetween={25}
  slidesPerView={Math.min(financeImageData.length, 5)}
  loop={financeImageData.length > 5}
  speed={2000}
  autoplay={{
    delay: 0,
    disableOnInteraction: false,
    pauseOnMouseEnter: true,     
  }}
  grabCursor={true}
  allowTouchMove={true}
    breakpoints={{
    // Mobile (320px and up)
    320: {
      slidesPerView: 2,
      spaceBetween: 12,
    },

    // Large mobile
    480: {
      slidesPerView: 3,
      spaceBetween: 15,
    },

    // Tablet
    768: {
      slidesPerView: 4,
      spaceBetween: 20,
    },

    //  Desktop
    1024: {
      slidesPerView: Math.min(financeImageData.length, 5),
      spaceBetween: 25,
    },
  }}
>
  {financeImageData.map((item, idx) => (
    <SwiperSlide key={idx}>
      <div className="md:w-[200px] md:h-[100px] w-[150px] flex items-center justify-center bg-white rounded-xl p-5">
        <img
          src={item.image}
          className="h-[70px] w-[200px] object-contain"
          alt="partner"
        />
      </div>
    </SwiperSlide>
  ))}
</Swiper>

      </div>
    </div>
  );
};

export default FinanceSlider;



