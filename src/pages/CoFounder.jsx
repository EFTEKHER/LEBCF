import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import rabby from "../assets/founder/rabbi.jpg"
import bayejid from "../assets/founder/bayezid.jpg"
import rakib from "../assets/founder/rakib.jpg"
import khairul from "../assets/founder/kairul.jpg"
const coFounders = [
    {
      name: "Fazle Rabby Tawhid",
      quote: "Legal Empowerment Bangladesh was founded on the belief that awareness of legal rights and responsibilities can dismantle many of the barriers to justice. By empowering individuals with knowledge, we can ease the burden on our legal system and build a stronger, more resilient society. Our mission is to provide legal education, support, and advocacy to those who need it most, ensuring that everyone has the tools to access justice and protect their rights. We envision a future where the law is a tool for empowerment, not a barrier to justice.",
      photoURL: rabby // remove curly braces around rabby
    },
    {
      name: "Md Rakibul Hoque",
      quote: "When I started studying law, I realized how unaware I was about my rights and access to legal resources. This sparked the idea for Legal Empowerment Bangladesh. Together with my co-founders, we envisioned an inclusive society where everyone, regardless of background or economic status, has access to legal knowledge, support, and justice. Our goal is to empower the vulnerable through education, advocacy, and legal aid, ensuring that justice is a right for all, not a privilege. We wanted to build a bridge between the law and the people so a nation establish where equality and human dignity thrive.",
      photoURL: rakib // remove curly braces around rakib
    },
    {
      name: "Bayejid Hossain",
      quote: "Driven by a passion for law and human rights, I co-founded Legal Empowerment Bangladesh- LEB to address the disconnect between the general public, marginalized communities, and the justice system. LEB aims to create a more accessible and transparent legal environment by providing legal education and spreading legal literacy. We focus on empowering individuals to understand their rights, seek legal remedies, and stand for themselves, ensuring that even the most vulnerable can actively participate in shaping their own justice and future.",
      photoURL: bayejid // remove curly braces around bayejid
    },
    {
      name: "Md. Khairul Islam",
      quote: "My commitment to law and human rights made it impossible to ignore the gap between the legal system and the people it was meant to serve. I saw how marginalized communities in Bangladesh were left vulnerable, unaware of their rights, or too intimidated to seek justice. This inspired me to co-found Legal Empowerment Bangladesh - LEB to empower individuals through legal education, support, and pro bono services. LEB was created to bridge the gap between people and their rights, giving the most vulnerable the tools and confidence to challenge injustice.",
      photoURL: khairul // remove curly braces around khairul
    }
  ];
  

const legalQuotes = [
  "Justice delayed is justice denied.",
  "The law is reason, free from passion.",
  "It is not wisdom but authority that makes a law.",
  "The safety of the people shall be the highest law.",
  "Laws are spider webs through which the big flies pass and the little ones get caught."
];

export default function CoFounders() {
  const [selectedFounder, setSelectedFounder] = useState(null);
  const [currentQuote, setCurrentQuote] = useState(legalQuotes[0]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote(prevQuote => {
        const currentIndex = legalQuotes.indexOf(prevQuote);
        return legalQuotes[(currentIndex + 1) % legalQuotes.length];
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#DDD0C8] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-extrabold text-center text-[#323232] mb-12"
        >
          Our Visionary co-Founders
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center mb-12"
        >
          <p className="text-xl font-semibold text-[#323232] italic">"{currentQuote}"</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {coFounders.map((founder, index) => (
            <motion.div
              key={founder.name}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-lg shadow-lg overflow-hidden transform transition duration-300 hover:scale-105"
              onClick={() => setSelectedFounder(founder)}
            >
              <img
                src={founder.photoURL}
                alt={founder.name}
                className="w-full h-80 object-fill"
              />
              <div className="p-4">
                <h3 className="text-xl font-bold text-[#323232] mb-2">{founder.name}</h3>
                <p className="text-[#323232] text-sm line-clamp-3">{founder.quote}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {selectedFounder && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4"
            onClick={() => setSelectedFounder(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="bg-white rounded-lg p-6 max-w-2xl w-full"
              onClick={e => e.stopPropagation()}
            >
              <img
                src={selectedFounder.photoURL}
                alt={selectedFounder.name}
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
              />
              <h2 className="text-2xl font-bold text-center text-[#323232] mb-4">{selectedFounder.name}</h2>
              <p className="text-[#323232] text-center">{selectedFounder.quote}</p>
              <button
                className="mt-6 w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition duration-300"
                onClick={() => setSelectedFounder(null)}
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
