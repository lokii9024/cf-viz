import React from "react";
import { motion } from "framer-motion";

const Navbar = () => {
  return (
    <nav className="flex justify-center py-4 w-full fixed top-0 z-10 backdrop-blur-md">
      <motion.div
        className="w-[90%] md:w-[70%] flex justify-center items-center font-bold lg:text-xl shadow-lg bg-[#1e293b]/80 border border-gray-600 p-3 rounded-xl gap-2 cursor-pointer"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 200 }}
      >
        <span>
          <h1 className="text-yellow-400 text-center">Codeforces</h1>
        </span>
        <span>
          <h1 className="text-green-400 text-center max-[300px]:hidden">Profile</h1>
        </span>
        <span>
          <h1 className="text-blue-400 text-center">Visualizer</h1>
        </span>
      </motion.div>
    </nav>
  );
};

export default Navbar;
