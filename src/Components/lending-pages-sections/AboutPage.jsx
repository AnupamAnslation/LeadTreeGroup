import {
  AudioWaveform,
  GitCompare,
  HandHelping,
  PencilRuler,
} from "lucide-react";
import React from "react";
import Lottie from "lottie-react";
import aboutAnimation from "../../assets/About.json";
const AboutPage = () => {
  const aboutData = [
    {
      icon: <AudioWaveform size={20} className="text-[#434CEE]" />,
      desc: "Compare loans & credit cards from trusted lenders in minutes",
    },

    {
      icon: <GitCompare size={20} className="text-[#434CEE]" />,
      desc: "Shop insurance smarter and find coverage that fits your needs",
    },

    {
      icon: <HandHelping size={20} className="text-[#434CEE]" />,
      desc: "Track your credit for free and make informed money decisions",
    },

    {
      icon: <PencilRuler size={20} className="text-[#434CEE]" />,
      desc: "Use smart tools like our mortgage calculator to plan with confidence",
    },
  ];

  return (
    <div
      className=" relative md:top-10 top-30 flex w-full min-h-screen bg-linear-to-l from-[#434CEE] to-[#5E64D8A3] 
 "
    >
      <div className="flex w-full md:items-center md:justify-between  ">
        <div className="left md:w-[60%] w-full flex flex-col relative md:left-25 px-5 md:gap-0 gap-2 justify-center">
          <div className="flex md:top-0 relative top-5">
            <p className="text-[14px] text-[#434CEE] font-semibold flex items-center justify-center bg-[#E9F7EF] w-[75px]  border border-1 border-[#434CEE] rounded-2xl ">
              About
            </p>
          </div>

          <h2 className="md:w-[450px] font-bold md:text-[34px] text-[25px] w-[320px] text-[#FFFFFF] mt-5">
            Compare. Choose. Save. All in One Place.
          </h2>

          <h5 className="text-[#ECECEC]  md:text-[18px] text-[14px] md:mt-2 md:w-[536px] w-[300px] h-[72px] font-medium ">
            LeadTree helps you find the right financial productsfast, simple,
            and trusted. We don’t lend money. We help you find the best options
            from top lenders nationwide.
          </h5>

          <div className="flex flex-row mt-8 gap-5 items-center justify-center md:justify-start md:items-start">
            <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-4 gap-5 md:gap-4 lg:gap-4 xl:gap-4 py-2">
              {aboutData.map((item, idx) => {
                return (
                  <div
                    key={idx}
                    className="flex flex-col md:h-[170px] md:w-[170px] h-[160px] w-full md:gap-2 gap-5 bg-white rounded-xl px-3 "
                  >
                    <div className="h-[40px] w-[40px] flex items-center justify-center bg-[#E5E7FF] rounded-full mt-3 ">
                      {item.icon}
                    </div>

                    <h2 className="text-[#818181] md:text-[16px] text-[15px]">{item.desc}</h2>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className=" right md:block lg:block xl:block hidden sm:hidden right w-[35%] flex items-center justify-center overflow-hidden min-h-[500px]">
          <div className="w-[380px] h-[470px] max-w-full  ">
            <Lottie
              animationData={aboutAnimation}
              loop
              autoplay
              rendererSettings={{
                preserveAspectRatio: "xMidYMid meet",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
export default AboutPage;
