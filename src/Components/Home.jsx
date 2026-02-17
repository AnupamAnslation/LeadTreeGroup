import React, { useRef, useState } from "react";

import { motion, AnimatePresence } from "framer-motion";

import personalLoanImg from "../assets/loantypeimages/personalImg.png";
import homeLoanImg from "../assets/loantypeimages/homeLoan.png";
import homePurchase from "../assets/loantypeimages/homePurchase.png";
import businessLoan from "../assets/loantypeimages/businessLoan.png";
import insurance from "../assets/loantypeimages/insurance.png";

// 👇 Import all your banner components
import PersonalLoanBanner from "../LoanPagesBanners/PersonalLoanBanner";
import HomeLoanBanner from "../LoanPagesBanners/HomeLoanBanner";
import HomePurchaseLoanBanner from "../LoanPagesBanners/HomePurchaseLoanBanner";
import BusinessLoanBanner from "../LoanPagesBanners/BusinessLoanBanner";
import AutoLoanBanner from "../LoanPagesBanners/AutoLoanBanner";
import DebtReliefBanner from "../LoanPagesBanners/DebtReliefBanner";
import VehicleBanner from "../LoanPagesBanners/VehicleBanner";
import CreditLoanBanner from "../LoanPagesBanners/CreditLoanBanner";
import AutoInsuranceBanner from "../LoanPagesBanners/AutoInsuranceBanner";
import HomeSellBanner from "../LoanPagesBanners/HomeSellBanner";
import { ArrowLeft, ArrowRight } from "lucide-react";

const HomeCarousel = () => {
  const [active, setActive] = useState(0);
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState(1);
  const itemsPerPage = 5;

  const allItems = [
    {
      name: "Personal Loans",
      iconImg: personalLoanImg,
      banner: <PersonalLoanBanner />,
    },
    {
      name: "Home Loans",
      iconImg: homeLoanImg,
      banner: <HomeLoanBanner />,
    },
    {
      name: "Home Purchase",
      iconImg: homePurchase,
      banner: <HomePurchaseLoanBanner />,
    },

    // { name: "Insurance", icon: <Shield size={24} /> },

    {
      name: "Business Loan",
      iconImg: businessLoan,
      banner: <BusinessLoanBanner />,
    },
    {
      name: "Credit Card",
      iconImg: insurance,
      banner: <CreditLoanBanner />,
    },
    { name: "Auto Loan",  banner: <AutoLoanBanner /> },
    {
      name: "Debt Relief",

      banner: <DebtReliefBanner />,
    },

    {
      name: "Vehicle Loan",

      banner: <VehicleBanner />,
    },

    {
      name: "Auto Insurance",

      banner: <AutoInsuranceBanner />,
    },

    {
      name: "Home Sell",

      banner: <HomeSellBanner />,
    },
  ];

  const startIndex = page * itemsPerPage;
  const visibleItems = allItems.slice(startIndex, startIndex + itemsPerPage);

  const isLastPage = startIndex + itemsPerPage >= allItems.length;
  const isFirstPage = 0;

  const nextPage = () => {
    if (startIndex + itemsPerPage < allItems.length) {
      setDirection(1);
      setPage(page + 1);
    }
  };

  const prevPage = () => {
    if (page > 0) {
      setDirection(-1);
      setPage(page - 1);
    }
  };

  // ✅ Smooth but subtle animation
  const variants = {
    enter: {
      opacity: 0,
      scale: 0.98,
    },
    center: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.25, ease: "easeOut" },
    },
    exit: {
      opacity: 0,
      scale: 0.98,
      transition: { duration: 0.2, ease: "easeIn" },
    },
  };

  const LoanOption = useRef(null);
  const LoanWorkOptions = useRef(null);

  const handleFindLoanOptions = () => {
    LoanOption.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleHowWorksPage = () => {
    LoanWorkOptions.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };


  return (
  <>
    <div className="w-full overflow-hidden min-h-screen ">
      <section ref={LoanOption} className="">
        <div className="flex flex-col items-center bg-gradient-to-r from-[#434CEE] to-[#3193EA] py-10 md:max-h-[210px] w-full ">

          {/* Heading */}
          <div className="max-w-2xl text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white">
              Find the Right Loan for You
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-white mt-2">
              Choose a category and connect with verified lenders
            </p>
          </div>

          {/* Carousel */}
          <div className="w-full max-w-6xl mt-5 ">
            <AnimatePresence mode="wait">
              <motion.div
                key={page}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 "
              >
                {visibleItems.map((item, index) => (
                  <div
                    key={index}
                    onClick={() => setActive(index + startIndex)}
                    className={`h-30 rounded-xl p-4 flex flex-col items-center justify-center cursor-pointer transition-all shadow-sm ${
                      active === index + startIndex
                        ? "bg-blue-600 text-white"
                        : "bg-white"
                    }`}
                  >
                    {item.iconImg && (
                      <img
                        src={item.iconImg}
                        alt={item.name}
                        className="md:h-12 md:w-12 h-8 w-8  object-contain mb-2"
                      />
                    )}
                    <span className="text-md text-center">
                      {item.name}
                    </span>
                  </div>
                ))}

                {/* Arrow */}
                {!isLastPage && (
                  <div
                    onClick={nextPage}
                    className="  flex items-center justify-center rounded-xl bg-white shadow cursor-pointer hover:bg-blue-50"
                  >
                    <ArrowRight size={28} className="text-[#444DEB]" />
                  </div>
                )}

                {isLastPage && page > 0 && (
                  <div
                    onClick={prevPage}
                    className=" flex items-center justify-center rounded-xl bg-white shadow cursor-pointer hover:bg-blue-50"
                  >
                    <ArrowLeft size={28} className="text-[#444DEB]" />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Banner Section */}
      <div className="">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {allItems[active]?.banner || <PersonalLoanBanner />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  </>
);

};

export default HomeCarousel;
