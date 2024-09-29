import React from 'react';
import { motion } from 'framer-motion';
import umma from "../assets/advisor/ummay.jpg"
import boumik from "../assets/advisor/boumik.jpg"






export default function Advisor() {
  const advisors = [
    {
      name: "Advocate Ummay Habiba",
      title: "Advocate, Supreme Court of Bangladesh",
      image: umma,
      quote: "It is with immense pride that I assume the role of your advisor. Your organization, forged by the minds of law-oriented students and youths, holds the promise of being a transformative force in Bangladesh."
    },
    {
      name: "Debdulal Bhowmik",
      title: "General Secretary, Chattogram Press Club",
      image: boumik,
      quote: "I am delighted to join Legal Empowerment Bangladesh as an Adviser. LEB's remarkable efforts in promoting legal awareness and empowering communities have made a significant impact on society."
    }
  ]

  return (
    <div className="min-h-screen bg-[#DDD0C8] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold mb-12 text-center text-[#323232]"
        >
          Our Advisors
        </motion.h1>

        <div className="grid gap-12 md:grid-cols-1 lg:gap-y-20">
          {advisors.map((advisor, index) => (
            <motion.div
              key={advisor.name}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-white shadow-xl rounded-2xl overflow-hidden transform transition duration-500 hover:scale-105"
            >
              <div className="flex flex-col md:flex-row">
                <div className="relative md:w-1/2 h-64 md:h-auto">
                  <img
                    src={advisor.image}
                    alt={advisor.name}
                    layout="fill"
                  
                    className="transition-transform duration-500 hover:scale-110 object-cover  "
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                    <h2 className="text-2xl sm:text-3xl font-semibold mb-1">
                      {advisor.name}
                    </h2>
                    <p className="text-lg font-medium opacity-90">
                      {advisor.title}
                    </p>
                  </div>
                </div>
                <div className="md:w-1/2 p-6 sm:p-8 flex flex-col justify-between">
                  <blockquote className="text-[#323232] italic border-l-4 border-[#8D8079] pl-4 py-2 mb-4">
                    <p className="text-lg leading-relaxed">"{advisor.quote}"</p>
                  </blockquote>
                  <div className="mt-6">
                    <a
                      href="#"
                      className="inline-block bg-[#8D8079] text-white py-2 px-4 rounded-full hover:bg-[#323232] transition duration-300"
                    >
                      Learn More
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}