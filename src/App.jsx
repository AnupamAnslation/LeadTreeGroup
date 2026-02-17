// src/App.jsx
import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Nav from "./Components/Nav";
import Home from "./Components/Home";


// import PersonalLoanBanner from "./LoanPagesBanners/PersonalLoanBanner";
import Footer from "./Components/Footer";

import HomePageChhoseReason from "./LoanPagesBanners/HomePageWorkBanner";

import FinanceSlider from "./SliderData/FinanceSlider";
import LoanTypesRouting from "./routingPages/LoanTypesRouting";
import AutoSellValuation from "./LoanForms/forms/components/AutoSellForm/AutoSellValuation";
import BikeValuationLoan from "./LoanForms/forms/components/BikeSellLoanForm/BikeValuationLoan";
// import CreditCardNavbar from "./Components/CreditCardNavbar";
// import AutoBuyForm from "./LoanForms/forms/components/AutoBuyForm/AutoBuyForm";

import FilterBuyedCar from "./LoanForms/forms/components/AutoBuyForm/FilterBuyedCar";
import SubmitNotificationPage from "./Components/SubmitNotificationPage";
import AboutUs from "./Components/LegalPagesRoutes/AboutUs";
import TermsAndCondition from "./Components/LegalPagesRoutes/TermsAndCondition";
import OurMission from "./Components/LegalPagesRoutes/OurMission";
import DisclaimerPage from "./Components/LegalPagesRoutes/DisclaimerPage";
import PrivacyPolicy from "./Components/LegalPagesRoutes/PrivacyPolicy";
import ContactPage from "./Components/ContactPage";
import AlreadySubmitPage from "./Components/AlreadySubmitPage";
import WhyTrustPage from "./Components/lending-pages-sections/WhyTrustPage";
import HowWorksPage from "./Components/lending-pages-sections/HowWorksPage";
import AboutPage from "./Components/lending-pages-sections/AboutPage";
import HomeBannerPage from "./Components/lending-pages-sections/HomeBannerPage";
import AssistantIntroPage from "./Components/lending-pages-sections/AssistantIntroPage";
import PromptBox from "./Components/lending-pages-sections/PromptBox";
import BlogsPage from "./Components/lending-pages-sections/blogsectionpage/BlogsPage";




// import FinanceBlogPage from "./LoanPagesBanners/FinanceBlogPage";

const MainLayout = () => (
  <div className="w-full min-h-screen bg-gray-100 ">
    <Nav />
    <HomeBannerPage/>
    <Home />
    <AssistantIntroPage/>
   <WhyTrustPage/>
    {/* <HomePageChhoseReason /> */}
    <HowWorksPage/>
    <AboutPage/>
    <FinanceSlider />
    <Footer />

  </div>
);

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
  },

 {
  path: "/forms",
  element: <LoanTypesRouting />,
},

  {
    path: "/Car-Valuation",
    element: <AutoSellValuation />,
  },

  {
    path: "/Bike-Valuation",
    element: <BikeValuationLoan />,
  },

  {
    path:"/Buycar-browse/FilteredCard",
    element:<FilterBuyedCar/>
  },

  

   {
    path:"/successPage",
    element:<SubmitNotificationPage/>
  },

{
    path:"//already-submitted",
    element:<AlreadySubmitPage/>
  },


{
    path:"/legal/aboutus",
    element:<AboutUs/>
    
  },

  
{
    path:"/blogs",
    element:<BlogsPage/>
    
  },



  
{
    path:"/ContactUs",
    element:<ContactPage/>
    
  },

  {
    path:"/promptpage",
    element:<PromptBox/>
  },


  {
    path:"/legal/Terms&Conditions",
    element:<TermsAndCondition/>
    
  },



  {
    path:"/legal/ourMission",
    element:<OurMission/>
    
  },

  
  {
    path:"/legal/disclaimer",
    element:<DisclaimerPage/>
    
  },

  {
    path:"/legal/privacyPolicy",
    element:<PrivacyPolicy/>
    
  },

]);



const App = () => {
  return (
    <div>
      <RouterProvider router={appRouter}></RouterProvider>
    </div>

    
  );
};

export default App;
