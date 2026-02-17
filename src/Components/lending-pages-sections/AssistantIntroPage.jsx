import React from "react";
import assistant from "../../assets/Assistant.png";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const AssistantIntroPage = () => {
  const navigate = useNavigate();

  const handlePromptNavigation = () => {
    navigate("/promptpage");
  };

  return (
    <motion.div
      className="w-full relative md:top-15 top-3 md:min-h-[600px]"
      initial={{ opacity: 0, y: 20 }}        
      whileInView={{ opacity: 1, y: -15 }}      
      transition={{ duration: 1, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.3 }} 
    >
      <section id="assistantIntro">
        <div className="flex items-center flex-col md:h-[550px]  bg-black py-1">

          <div className="w-full flex items-center md:flex-row flex-col justify-around md:relative md:top-20 relative top-2 md:gap-0 gap-10 p-2">

            {/* LEFT CONTENT */}
            <div className="left h-full flex items-center justify-start flex-col mt-2">
              <div className="md:w-[500px] w-full flex flex-col items-start justify-start gap-1 px-2">
                <p className="md:text-[18px] text-white font-medium">
                  Introducing
                </p>

                <h2
                  className="text-[20px] md:text-[30px] font-semibold font-sans 
                  bg-[linear-gradient(90deg,#FFFFFF_0%,#5D64EA_48.56%,#779EF2_100%)]
                  bg-clip-text text-transparent"
                >
                  Lead Tree Smart Assistant
                </h2>

                <p className="text-[16px] font-sans text-white">
                  A Smarter Way to Find solution for your problems
                </p>

                <button
                  className="md:w-[30%] w-full bg-linear-to-r from-[#434CEE] to-[#6C8BF0] md:py-1 py-2 mt-7 text-white rounded-4xl md:text-[22px] text-[18px] cursor-pointer"
                  onClick={handlePromptNavigation}
                >
                  Try Now
                </button>

                <div className="absolute md:bottom-0 bottom-2 text-white md:w-[450px] w-full flex justify-center md:text-[18px] text-[8px]">
                  Most loan websites make you dig through pages. Lead Tree works
                  differently.
                </div>
              </div>
            </div>

            {/* RIGHT IMAGE */}
            <div className="right hidden md:block">
              <img
                src={assistant}
                alt="assistant-logo"
                className="md:h-[370px] md:w-[460px] w-[260px] h-[190px] relative bottom-5"
              />
            </div>

          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default AssistantIntroPage;
