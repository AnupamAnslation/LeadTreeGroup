import React from "react";
import { useNavigate } from "react-router-dom";
import personalLoanMan from "../assets/loantypeimages/personalLoanMan.png";
import { navigateToLoanForm } from "../Utils/navigationHelpers.js";

const HomeSellLoanBanner = () => {
  const navigate = useNavigate();


  const handleCompareRates = () => {
    navigateToLoanForm(navigate, "homeSell"); // This is for home sell navigation
  };


  
  return (
    <section
      id="homesellLoan"
      className="flex lg:w-[87%] md:w-[85%] xl:w-[88%]  items-center justify-center mx-auto"
    >
      <div className="w-[1235px] min-h-[700px]  rounded-2xl shadow-md flex items-center ">
        <div className="parent flex w-full items-center ">
          <div className="left relative flex w-[60%] top-20">
            <div className="w-full flex flex-col items-center relative top-0 min-h-[400px]">
              <h2 className="md:text-[35px] text-[#434CEE] font-medium w-[460px]">
                Get the best business cover loans for your business.
              </h2>
              <p className="w-[460px] md:text-[20px] text-[#545454] font-medium mt-2 ">
                We partner with trusted lenders to help you compare best & affordable
                relief rates for your home sell and choose an option that works best for you
              </p>

              <div className=" flex items-center justify-center w-full mt-5 relative right-35">
                <button
                  className="px-6 text-white rounded-4xl  py-2 bg-[#434CEE] md:text-[20px] font-medium cursor-pointer "
                  onClick={handleCompareRates}
                >
                  Compare Rates
                </button>
              </div>
            </div>
          </div>

          <div className="right flex w-[40%] items-center justify-center mt-10">
            <img src={personalLoanMan} className="h-[420px]" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default  HomeSellLoanBanner;
