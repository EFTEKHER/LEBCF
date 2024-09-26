import React from 'react';
import { motion } from 'framer-motion';
import one from "../assets/gf/1.png";
import two from "../assets/gf/2.png";

import three from "../assets/gf/3.png";
import four from "../assets/gf/4.png";
import five from "../assets/gf/5.png";
import six from "../assets/gf/6.png";
import seven from "../assets/gf/7.png";
import eight from "../assets/gf/8.png";
import { SiXbox } from 'react-icons/si';

const staticFacilitators = [
  {
    name: "M. Foyez Ullah",
    role: "Directorate of National Consumer Rights Protection",
    expertise: "Consumer Rights",
    image: one
  },
  {
    name: "S M Nazer Hossain",
    role: "Vice President, Consumers Association of Bangladesh (CAB)",
    expertise: "Consumer Protection",
    image: two
  },
  {
    name: "Debdulal Bhoumik",
    role: "General Secretary, Chattogram Press Club",
    expertise: "Media & Press Freedom",
    image: three
  },
  {
    name: "Adv. Ummay Habiba",
    role: "Advisor, Legal Empowerment Bangladesh (LEB)",
    expertise: "Legal Empowerment",
    image: four
  },
  {
    name: "Adv. Sanjay Biswas",
    role: "Assistant Professor, Premier University",
    expertise: "Criminal Law",
    image: five
  },
  {
    name: "Prof. Md Mozahedul Islam",
    role: "Principal, Chittagong College",
    expertise: "Education & Law",
    image: six
  },
  {
    name: "Adv. Mohammed Hossan",
    role: "Supreme Court of Bangladesh, Additional Government Pleader, Chattogram Judges Court",
    expertise: "Litigation & Human Rights",
    image: seven
  },
  {
    name: "Principal Dr. M Sanaullah",
    role: "Principal, Mern Sun School & College",
    expertise: "Education & Leadership",
    image: eight
  }
];

export default function GuestFacilitators() {
  return (
    <div className="min-h-screen bg-[#DDD0C8] text-[#323232]">
      <div className="container mx-auto px-4 py-12">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold mb-8 text-center"
        >
          Guest Facilitators
        </motion.h1>

        {/* Facilitators Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {staticFacilitators.map((facilitator, index) => (
            <motion.div
              key={facilitator.name}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white shadow-lg rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <img
                src={facilitator.image}
                alt={facilitator.name}
                width={300}
                height={300}
                className="w-full h-64 object-cover" // Updated image fit for consistency
              />
              <div className="p-4">
                <h2 className="text-xl font-semibold mb-2">{facilitator.name}</h2>
                <p className="text-gray-600 mb-2">{facilitator.role}</p>
                <p className="font-medium">Expertise: {facilitator.expertise}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
