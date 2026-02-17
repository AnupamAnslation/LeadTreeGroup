
This is for input box border animation
<div className="flex items-center w-full justify-center mt-8 ">
  <motion.div
    className="relative w-xl rounded-full p-0.5"
    animate={{
      backgroundPosition: ["0% 25%", "200% 50%"],
    }}
    transition={{
      duration: 3,
      repeat: Infinity,
      ease: "linear",
    }}
    style={{
      background: `
        linear-gradient(
          300deg,
          #4ade80 25%,
           #4ade80 55%,
          #4ade80 45%,
          #16a34a 90%,
          green 30%
        )
      `,
      backgroundSize: "200% 300%",
    }}
  >
    <div className="relative rounded-full bg-white px-2">
      <Search
        className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"
        size={18}
      />
    <Send className="text-green-500 absolute right-5 top-1/2 -translate-y-1/2 cursor-pointer" size={23}/>
      <input
        type="text"
        placeholder="Ask Anything..."
        className="w-full px-10 py-2 rounded-full bg-white focus:outline-none"
      />
        
    </div>
  </motion.div>

</div>