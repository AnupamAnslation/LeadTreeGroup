import React, { useState } from "react";
import Nav from "./Nav";
import Footer from "./Footer";
import { Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

const ContactPage = () => {

  const navigate=useNavigate()

  

  const [FormData, setFormData] = useState({
    fname: "",
    lname: "",
    email: "",
    queryType: "",
    message: "",
  });

  const [Loader, setLoader] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...FormData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      setLoader(true);

      const payload = {
        fname: FormData.fname,
        lname: FormData.lname,
        email: FormData.email,
        queryType: FormData.queryType,
        message: FormData.message,
      };

      //  CALL BOTH APIS TOGETHER
      await Promise.all([
        fetch(
          "https://script.google.com/macros/s/AKfycbx-3kaLdimRP-wFAwhUio412QXsvFmpDTpnacz7SZMQT9VrnEXWEQlbte5KRvThfjIb/exec",
          {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          }
        ),

        fetch(
          "https://ads.ads-astra.com/api/ndatalab_workspace/receiver-bucket1",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "X-CSRFToken":
                "0SGf2FTPgeyUgPnYTYVc9anlbIQZGm7IxMpoojKCMfNlzykSuW93sk4yqD14TMPr",
            },
            body: JSON.stringify(payload),
          }
        ),
      ]);

      // ✅ CLEAR FORM
      setFormData({
        fname: "",
        lname: "",
        email: "",
        queryType: "",
        message: "",
      });

      navigate("/successPage")
      console.log("submitted data",FormData);
      
    } catch (error) {
      console.error("Submission failed:", error);
      
    } finally {
      setLoader(false);
    }
  };

  return (
    <>
      <Nav />

      <div className="flex w-full items-center justify-center min-h-screen px-4 py-10 bg-gray-50">
        <form
          className="flex flex-col bg-white shadow-md border border-gray-300 rounded-md p-5 w-full max-w-2xl h-auto md:h-[460px]"
          onSubmit={handleSubmit}
        >
          <div className="flex items-center flex-col">
            <h1 className="text-[22px] md:text-[28px] bg-linear-to-r from-green-500 to-green-700 bg-clip-text text-transparent font-bold text-center">
              Submit Your Query
            </h1>
            <p className="text-[12px] md:text-[14px] text-center">
              We're here to assist you with best
            </p>

            {/* First & Last Name */}
            <div className="flex w-full flex-col md:flex-row mt-8 gap-4">
              <input
                type="text"
                placeholder="Enter first name"
                name="fname"
                required
                value={FormData.fname}
                onChange={handleChange}
                className="px-3 py-2 border border-gray-200 rounded-md w-full focus:outline-none focus:ring-1 focus:ring-green-500"
              />
              <input
                type="text"
                name="lname"
                required
                value={FormData.lname}
                onChange={handleChange}
                placeholder="Enter last name"
                className="px-3 py-2 border border-gray-200 rounded-md w-full focus:outline-none focus:ring-1 focus:ring-green-500"
              />
            </div>

            {/* Email & Query Type */}
            <div className="flex w-full flex-col md:flex-row mt-5 gap-4">
              <input
                type="email"
                name="email"
                required
                value={FormData.email}
                onChange={handleChange}
                placeholder="Enter Email"
                className="px-3 py-2 border border-gray-200 rounded-md w-full focus:outline-none focus:ring-1 focus:ring-green-500"
              />

              <select
                name="queryType"
                onChange={handleChange}
                required
                value={FormData.queryType}
                className="px-3 py-2 border border-gray-200 rounded-md w-full focus:outline-none focus:ring-1 focus:ring-green-500 bg-white"
              >
                <option>Your query type</option>
                <option>Home Loan</option>
                <option>Personal Loan</option>
                <option>Home Purchase Loan</option>
                <option>Business Loan</option>
                <option>Auto Loan</option>
                <option>Debt Relief Loan</option>
                <option>Others</option>
              </select>
            </div>

            {/* Message */}
            <div className="flex w-full mt-5">
              <textarea
                name="message"
                value={FormData.message}
                onChange={handleChange}
                required
                placeholder="Write us your message in details"
                className="w-full px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-1 focus:ring-green-500 h-[120px] md:h-[150px] max-h-[150px]"
              ></textarea>
            </div>

            {/* Submit */}
            <div className="flex items-center justify-center w-full mt-4">
              {Loader ? (
                <button
                  className="bg-green-500  flex gap-1 items-center justify-center  hover:bg-green-600 transition px-10 py-2.5 rounded-md text-white font-medium cursor-pointer"
                  disabled={Loader}
                >
                  <Loader2 className="animate-spin h-5 w-5" />
                  Processing
                </button>
              ) : (
                <button className="bg-green-500 hover:bg-green-600 transition px-10 py-2.5 rounded-md text-white font-medium cursor-pointer">
                  Submit
                </button>
              )}
            </div>
          </div>
        </form>
      </div>

      <Footer />
    </>
  );
};

export default ContactPage;
