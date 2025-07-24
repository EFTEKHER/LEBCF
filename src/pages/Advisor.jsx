import React from 'react';
import { motion } from 'framer-motion';

export default function Advisor() {
  return (
    <div className="min-h-screen bg-[#DDD0C8] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto text-center">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 text-[#323232]"
        >
          Our Advisors
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="text-lg sm:text-xl text-[#323232]"
        >
          No advisors have been added yet. Stay tuned!
        </motion.p>
      </div>
    </div>
  );
}
