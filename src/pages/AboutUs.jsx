import React from 'react';
import { motion } from 'framer-motion';
import { FaBalanceScale, FaUsers, FaHandshake, FaLightbulb, FaBookOpen, FaGavel } from 'react-icons/fa';

export default function AboutUs() {
  return (
    <div className="min-h-screen bg-[#DDD0C8]">
      <div className="container mx-auto px-4 py-12">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold mb-8 text-center text-[#323232]"
        >
          About Us
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-12 text-center"
        >
          <p className="text-xl text-[#323232]">
            Legal Empowerment Bangladesh - LEB is a non-profit, non-political organization dedicated to promoting legal awareness, facilitating access to legal services, and empowering individuals to understand their legal rights and responsibilities.
          </p>
        </motion.div>

        <h2 className="text-3xl font-semibold mb-4 text-center">Our Objectives</h2>

        <div className="grid md:grid-cols-3 gap-8 mb-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-white shadow-lg rounded-lg p-6"
          >
            <FaLightbulb className="text-5xl text-[#323232] mb-4 mx-auto" />
            <h3 className="text-2xl font-semibold mb-2">Create Legal Awareness</h3>
            <p className="text-[#323232]">Raising awareness about legal rights and responsibilities.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="bg-white shadow-lg rounded-lg p-6"
          >
            <FaGavel className="text-5xl text-[#323232] mb-4 mx-auto" />
            <h3 className="text-2xl font-semibold mb-2">Access Legal Services</h3>
            <p className="text-[#323232]">Facilitating access to legal resources and support.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="bg-white shadow-lg rounded-lg p-6"
          >
            <FaBookOpen className="text-5xl text-[#323232] mb-4 mx-auto" />
            <h3 className="text-2xl font-semibold mb-2">Understand Legal Rights</h3>
            <p className="text-[#323232]">Educating individuals about their legal rights and duties.</p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center"
        >
          <p className="mt-4 text-xl text-[#323232]">
            Join us in our mission to create a more just and equitable society.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
