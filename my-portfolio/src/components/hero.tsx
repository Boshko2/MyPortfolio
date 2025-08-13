"use client";
import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

const Hero = () => {
  return (
    <section id="hero" className="h-screen flex items-center justify-center p-8 bg-[#fdf5f6]">
      <div className="flex flex-col md:flex-row items-center max-w-6xl w-full mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="md:w-1/2 text-center md:text-left mb-8 md:mb-0"
        >
          <h1 className="text-6xl font-bold mb-4">Boshko Tarchugovski</h1>
          <p className="text-xl max-w-md mx-auto md:mx-0">
            A brief, engaging sentence about your profession and what you do.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="md:w-1/2 flex justify-center"
        >
          {/* This is a placeholder for your image. Replace with your chosen image */}
          <Image 
            src="/your-image.png" 
            alt="Boshko Tarchugovski" 
            width={400} 
            height={400} 
            className="rounded-full shadow-lg"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;