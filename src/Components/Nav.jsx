import React, { useEffect, useState } from "react";
import logo from "../assets/LeadTreeLogo.png";
import { Menu, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Nav = () => {
  const [open, setOpen] = useState(false);

  const menuItems = [
    {
      label: "Credit card",
      option: ["American Express", "Wells Fargo", "City Bank"],
    },

    {
      label: "Loans Types",
      option: ["Personal loan", "Home loan", "Home Purchase", "Debt Relief"],
    },

    {
      label: "Insurances",
      option: ["Life Insurance", "Term Insurance", "Health Insurance"],
    },

    {
      label: "Business",
      option: ["Business loan", "Capital loan"],
    },

    {
      label: "Resources",
      option: ["Blogs"],
    },
  ];

  const routeMap = {
    Blogs: "/blogs",
  };

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [open]);

  const naviagte = useNavigate();

  return (
    <nav className="w-full bg-black shadow-md sticky top-0 z-50 ">
      <div className="flex items-center justify-between px-5 py-3 xl:w-full md:w-full  ">
        {/* LEFT LOGO */}
        <div className="flex items-center gap-6">
          <div
            onClick={() => {
              naviagte("/");
            }}
          >
            <img
              src={logo}
              alt="LeadTree"
              className="w-[44px] h-[50px] cursor-pointer"
            />
          </div>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex items-center gap-5 rounded-md ">
            {menuItems.map((item, idx) => (
              <select
                key={idx}
                onChange={(e) => {
                  const selectedNav = e.target.value;
                  if (routeMap[selectedNav]) {
                    naviagte(routeMap[selectedNav]);
                  }
                }}
                className="w-[120px] text-white text-[15px]
                px-2 py-2
             outline-none border-none cursor-pointer
             flex items-center justify-center rounded-md shadow-md transition-all duration-400 "
              >
                <option className="cursor-pointer w-full ">{item.label}</option>
                {item.option.map((opt, optIdx) => (
                  <option
                    key={optIdx}
                    value={opt}
                    className="text-black cursor-pointer"
                  >
                    {opt}
                  </option>
                ))}
              </select>
            ))}
          </div>
        </div>

        {/* RIGHT DESKTOP BUTTONS */}
        <div className="hidden md:flex gap-4 ">
          <button className="rounded-full bg-white text-black font-semibold px-5 py-2  text-center">
            Sign Up
          </button>
          <button className="rounded-full bg-white text-black font-semibold px-5 py-2  text-center">
            Log In
          </button>
        </div>

        {/* MOBILE HAMBURGER */}
        <button className="md:hidden text-white" onClick={() => setOpen(!open)}>
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden w-full bg-black border-t border-gray-800 px-5 py-4 space-y-4 ">
          {menuItems.map((item, idx) => (
            <select
              key={idx}
              className="w-full bg-black text-white text-[15px] outline-none  rounded-md px-3 py-2"
            >
              {item.label}
              {item.option.map((opt, optIdx) => (
                <option key={optIdx} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          ))}

          <div className="flex gap-3 pt-3 flex-col">
            <button className="w-full rounded-full bg-white text-black font-semibold py-2">
              Sign Up
            </button>
            <button className="w-full rounded-full bg-white text-black font-semibold py-2">
              Log In
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Nav;
