"use client";

import React, { useState, useRef, useEffect } from "react";
import { Send, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { navigateToLoanForm } from "../../Utils/navigationHelpers.js";
import logo from "../../assets/LeadTreeLogo.png";

const PromptBox = ({ open, onClose }) => {
  const navigate = useNavigate();
  const bottomRef = useRef(null);

  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);

  const categories = [
    { label: "Home Loan", key: "homeLoan" },
    { label: "Personal Loan", key: "personalLoan" },
    { label: "Home Purchase", key: "homePurchase" }
  ];

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (!open) return null;

  
  const detectLoan = (text) => {
    const value = text.toLowerCase();

    if (value.includes("home purchase"))
      return { label: "Home Purchase", key: "homePurchase" };

    if (value.includes("home"))
      return { label: "Home Loan", key: "homeLoan" };

    if (value.includes("personal"))
      return { label: "Personal Loan", key: "personalLoan" };

    return null;
  };

  const redirectToLoan = (loan) => {
    setMessages((prev) => [
      ...prev,
      { type: "bot", text: "Congratulations I am redirecting you to the loan form..." }
    ]);

    setTimeout(() => {
      navigateToLoanForm(navigate, loan.key);
      onClose();
    }, 2000);
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = { type: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);

    const detected = detectLoan(input);

    if (detected) {
      setMessages((prev) => [
        ...prev,
        {
          type: "bot",
          text: `Yes ✅ We have ${detected.label} available. I am redirecting you to the loan form...`
        }
      ]);

      setTimeout(() => {
        navigateToLoanForm(navigate, detected.key);
        onClose();
      }, 2000);
    } else {
      setMessages((prev) => [
        ...prev,
        { type: "bot", text: "Sorry, please select from available categories." }
      ]);
    }

    setInput("");
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-white z-50 flex flex-col"
      >
        {/* HEADER */}
        <div className="flex items-center justify-between px-6 py-4 ">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Logo" className="w-8 h-8" />
            <h2 className="text-lg font-semibold">Lead Tree Smart Assistant</h2>
          </div>
          <button onClick={onClose} className="bg-[#F2F2F7] cursor-pointer rounded-full h-8 w-8 flex items-center justify-center">
            <X className="w-7 h-7 text-gray-500" />
          </button>
        </div>

        {/* CHAT AREA */}
        <div className=" overflow-y-auto px-6 py-8 max-w-3xl mx-auto w-full space-y-6 min-h-[400px] flex items-center justify-center  relative top-10 flex-col">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${
                msg.type === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`px-4 py-3 rounded-2xl text-sm max-w-[65%]
                ${
                  msg.type === "user"
                    ? "bg-[#F2F2F7] text-[#3D3D3D]"
                    : "bg-gray-100 text-gray-800"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          <div ref={bottomRef} />

          <div className=" p-6 w-full   " >
          <div className="max-w-md mx-auto bg-red-">

         
            {messages.length === 0 && (
              <h3 className="text-center text-3xl font-medium mb-4">
                How can I help you?
              </h3>
            )}

            <div className="relative">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Type your message..."
                className="w-full h-14 rounded-full border px-6 pr-14 focus:outline-none text-sm shadow-sm"
              />
              <button
                onClick={handleSend}
                className="absolute right-3 top-3 bg-white text-white p-2 rounded-full"
              >
                <Send size={16} className="text-blue-400" />
              </button>
            </div>

            {/* Categories */}
            {messages.length === 0 && (
              <div className="mt-5 text-center">
                <p className="text-sm text-gray-500 mb-3">
                  Are you searching in these categories?
                </p>

                <div className="flex flex-wrap justify-center gap-3">
                  {categories.map((cat) => (
                    <button
                      key={cat.key}
                      onClick={() => redirectToLoan(cat)}
                      className="px-10 py-2 bg-gray-100 hover:bg-gray-200 rounded-full text-sm transition"
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
        </div>

        {/* INPUT SECTION */}
        
      </motion.div>
    </AnimatePresence>
  );
};

export default PromptBox;
