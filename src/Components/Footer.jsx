import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  // FaXTwitter,
  FaPinterestP,
  FaMediumM,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#0E1828] text-white relative md:top-5 top-20">
     
      <div className="max-w-7xl mx-auto px-4 py-12">
       
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
     
          <div className="flex flex-col gap-4">
            <h2 className="text-[22px] font-semibold">
              Lead <span className="text-blue-600">Tree</span> Group
            </h2>

            <p className="text-sm text-gray-300">
              Connecting you with the best loan options from trusted local vendors
            </p>

            <div>
              <p className="text-sm font-medium mb-2">Follow us on</p>
              <ul className="flex gap-3">
                {[ 
                  { icon: <FaFacebookF />, link: "https://www.facebook.com/profile.php?id=61586214294437", hover: "hover:bg-blue-600" },
                  { icon: <FaInstagram />, link: "https://www.instagram.com/leadtreegroup/", hover: "hover:bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600" },
                  // { icon: <FaXTwitter />, link: "https://x.com/lead_tree68115", hover: "hover:bg-black" },
                  { icon: <FaPinterestP />, link: "https://in.pinterest.com/leadtreegroup/", hover: "hover:bg-red-500" },
                  { icon: <FaMediumM />, link: "https://medium.com/@leadtreegroup", hover: "hover:bg-black" },
                ].map((item, i) => (
                  <li
                    key={i}
                    className={`w-9 h-9 bg-[#152641] rounded-md flex items-center justify-center transition-all duration-300 hover:-translate-y-1 ${item.hover}`}
                  >
                    <a href={item.link} target="_blank" rel="noreferrer">
                      {item.icon}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

         
          <div>
            <h3 className="font-semibold mb-3">Company</h3>
            <ul className="flex flex-col gap-2 text-gray-300 text-sm">
              <li className="hover:text-blue-400 cursor-pointer">Home</li>
              <li className="hover:text-blue-400 cursor-pointer">About Us</li>
              <li className="hover:text-blue-400 cursor-pointer">Mission</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Services</h3>
            <ul className="flex flex-col gap-2 text-gray-300 text-sm">
              <li className="hover:text-blue-400 cursor-pointer">Privacy Policy</li>
              <li className="hover:text-blue-400 cursor-pointer">Terms & Conditions</li>
              <li className="hover:text-blue-400 cursor-pointer">Disclaimer</li>
            </ul>
          </div>

          
          <div>
            <h3 className="font-semibold mb-3">Stay Updated</h3>
            <p className="text-gray-300 text-sm mb-3">
              Subscribe to get notified about news
            </p>
            <input
              type="email"
              placeholder="Your email"
              className="w-full rounded-md p-2 bg-transparent border border-blue-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
            <button className="mt-3 w-full bg-gradient-to-r from-[#3193EA] to-[#434CEE] py-2 rounded-md font-medium">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-[#1F2937] py-4">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-2 text-gray-400 text-sm">
          <p className="text-center">
            © 2025 Lead Tree Group. All Rights Reserved
          </p>
          <div className="flex gap-3">
            <span className="cursor-pointer hover:text-white">Terms</span>
            <span>|</span>
            <span className="cursor-pointer hover:text-white">Privacy</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
