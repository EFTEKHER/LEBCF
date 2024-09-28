import React from 'react';
import { motion } from 'framer-motion';
import umma from "../assets/advisor/ummay.jpg"
import boumik from "../assets/advisor/boumik.jpg"
const Advisor = () => (
  <div className="min-h-screen bg-[#DDD0C8]">
    <div className="container mx-auto px-4 py-12">
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-4xl font-bold mb-8 text-center text-[#323232]"
      >
        Our Advisors
      </motion.h1>

      <div className="grid md:grid-cols-2 gap-12">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-white shadow-lg rounded-lg overflow-hidden"
        >
          <img
            src={umma}
            alt="Advocate Ummay Habiba"
            width={400}
            height={400}
            className="md:w-[50vw]sm:w-[70vw] h-[50vh] object-fill"
          />
          <div className="p-6">
            <h2 className="text-2xl font-semibold mb-2 text-[#323232] hover:text-[#DDD0C8]">Advocate Ummay Habiba</h2>
            <p className="text-[#323232] mb-4">Advocate, Supreme Court of Bangladesh</p>
            <p className="text-[#323232]">
              "It is with immense pride that I assume the role of your advisor.
              Your organization, forged by the minds of law-oriented students
              and youths, holds the promise of being a transformative force in
              Bangladesh."
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-white shadow-lg rounded-lg overflow-hidden"
        >
          <img
            src={boumik}
            alt="Debdulal Bhowmik"
            width={400}
            height={400}
            className="md:w-[70vw]sm:w-[70vw] h-[50vh] object-fill"
            
          />
          <div className="p-6">
            <h2 className="text-2xl font-semibold mb-2 text-[#323232] hover:text-[#DDD0C8]">Debdulal Bhowmik</h2>
            <p className="text-[#323232] mb-4">General Secretary, Chattogram Press Club</p>
            <p className="text-[#323232]">
              "I am delighted to join Legal Empowerment Bangladesh as an
              Adviser. LEB's remarkable efforts in promoting legal awareness and
              empowering communities have made a significant impact on society."
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  </div>
);

export default Advisor;
