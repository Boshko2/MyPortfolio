"use client";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const Header = () => {
  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 left-0 w-full z-50 p-4 flex justify-between items-center bg-white/70 backdrop-blur-sm shadow-sm"
    >
      <div className="text-2xl font-bold">Boshko Tarchugovski</div>
      <nav>
        <ul className="flex space-x-6 text-lg">
          <li>
            <Link
              href="#about"
              className="hover:text-gray-500 transition-colors"
            >
              About
            </Link>
          </li>
          <li>
            <Link
              href="#projects"
              className="hover:text-gray-500 transition-colors"
            >
              Work
            </Link>
          </li>
          <li>
            <Link
              href="#contact"
              className="hover:text-gray-500 transition-colors"
            >
              Contact
            </Link>
          </li>
        </ul>
      </nav>
    </motion.header>
  );
};

export default Header;
