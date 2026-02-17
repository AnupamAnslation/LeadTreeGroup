import React from "react";
import LoanType from "../../assets/loantypeimages/LoanTypes.png";
import FillingForm from "../../assets/loantypeimages/FillForm.png";
import getConnected from "../../assets/loantypeimages/GetConnected.png";
import compare from "../../assets/loantypeimages/Compare&Choose.png";
import arrowImg from "../../assets/loantypeimages/RightArrow.png";
import { motion } from "framer-motion";

const HowWorksPage = () => {
  const howWorksData = [
    {
      label: "Select loan Type",
      title:
        "Choose the loan that fits your need from our comprehensive list of options.",
      // img: LoanType,
      arrow: arrowImg,
    },

    {
      label: "Fill Forms",
      title: "Answer a few quick questions about your needs.",
      // img: FillingForm,
      arrow: arrowImg,
    },

    {
      label: "Get Connected with local vendors",
      title: "We match you with trusted lenders in your area.",
      // img: getConnected,
      arrow: arrowImg,
    },

    {
      label: "Compare & Choose",
      title: "Review options, compare rates, and choose what’s best for you.",
      // img: compare,
    },
  ];

  return (
    <motion.div className=" relative md:top-20  top-10 w-full flex md:min-h-[550px] justify-center min-h-screen"     initial={{ opacity: 0, y: 20 }}        
      whileInView={{ opacity: 1, y: -15 }}      
      transition={{ duration: 1, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.3 }} >
      <section id="howWork">
        <div className="flex w-full items-center flex-col mt-3">
          <div className="flex items-center flex-col ">
            <h1 className="md:text-[35px] text-[25px] font-semibold ">
              Get Matched in <span className="text-blue-500 font-semibold">Minutes</span>
            </h1>
            <p className="md:text-[18px] text-[14px] text-[#8D929A]">
              Simple steps. Clear options. Quick results.
            </p>
          </div>

          <div className="flex w-full items-center justify-between gap-3  relative top-10 md:flex-row flex-col">
            {howWorksData.map((data, idx) => {
              return (
                <div
                  key={idx}
                  className="flex h-[320px] w-[280px] rounded-xl bg-[#d3d3e9b1] flex-col items-center "
                >
                  <div className="flex gap-2 flex-col px-4 mt-10">
                    <h1 className="text-[#0E1828] font-semibold text-[20px]">
                      {data.label}
                    </h1>
                    <p className="text-[#9CA5AC] font-medium text-[12px]">
                      {data.title}
                    </p>
                  </div>
<div className="w-[250px] flex items-center justify-center p-2">
{/* <img src={data.img} className=" md:h-[150px] h-[120px] w-full mt-5" /> */}
</div>
                  

                  {idx !== howWorksData.length - 1 && (
                    <div className="absolute bottom-0 ml-55">
                      <img src={data.arrow} className="w-[50px] h-[50px]" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default HowWorksPage;
