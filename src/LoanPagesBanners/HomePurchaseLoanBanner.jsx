import React from "react";
import { useNavigate } from "react-router-dom";
import personalLoanMan from "../assets/loantypeimages/personalLoanMan.png";
import { navigateToLoanForm } from "../Utils/navigationHelpers.js";

const HomePurchaseLoanBanner = () => {
  const navigate = useNavigate();


  const handleCompareRates = () => {
    navigateToLoanForm(navigate, "homePurchaseLoan"); // This is for Home Purchase Navihation
  };


  
  return (
    <section
      id="personalLoan"
      className="flex lg:w-[87%] md:w-[85%] xl:w-[88%] mx-auto justify-center"
    >
      <div className="w-full md:min-h-[600px] h-[300px] rounded-2xl shadow-md flex items-center ">
        <div className="parent flex w-full items-center ">
          <div className="left relative flex md:w-[60%] w-full items-center justify-center md:top-20 top-0">
            <div className="w-full flex flex-col relative md:top-0 top-25 md:items-center md:px-0 px-3 min-h-[400px]">
              <h2 className="md:text-[35px] text-3xl text-[#434CEE] font-medium md:w-[460px] w-[330px]">
                Get the best home purchase loan rates for you
              </h2>
              <p className="md:w-[460px] w-[300px] md:text-[20px] text-[14px] text-[#545454] font-medium mt-2 ">
                We partner with trusted lenders to help you compare home purchase
                loan rates and choose an option 
              </p>

              <div className="flex mt-5 relative md:right-35 w-full md:items-center md:justify-center   ">
                <button
                  className="px-6 text-white rounded-4xl py-2  bg-[#434CEE] md:text-[20px] font-medium cursor-pointer "
                  onClick={handleCompareRates}
                >
                  Compare Rates
                </button>
              </div>
            </div>
          </div>

          <div className="hidden md:block right flex w-[40%] items-center justify-center mt-10 ">
            <img src={personalLoanMan} className="h-[420px]" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomePurchaseLoanBanner;
