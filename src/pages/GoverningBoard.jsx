import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export default function GoverningBody() {
  const [activeTab, setActiveTab] = useState('founding')
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const foundingBoard = [
    { role: "Executive Director", name: "Md Khairul Islam" },
    { role: "Director of Programme", name: "Fazle Rabbi Tawhid" },
    { role: "Director of Human Resources", name: "Bayejid Hossain" },
    { role: "Director of Organizational Development", name: "Md Rakibul Hoque" },
    { role: "Head of Team Legal Education", name: "Abdullah Mohammad Yeaser" },
    { role: "Head of Team Legal Research", name: "Itminan Monir Basilis" },
    { role: "Head of Team Media and Project Management", name: "Sumaiya Sraboni" },
    { role: "Deputy Head of Team Legal Education", name: "Mustafa Karim Chowdhury" },
    { role: "Deputy Head of Team Legal Research", name: "Jannatul Ma'wa Mithila" },
    { role: "Deputy Head of Team Media and Project Management", name: "Mustakim Faisal Shihab" }
  ]

  const currentBoard = [
    { role: "Executive Director", name: "Md Rakibul Hoque" },
    { role: "Director of Programme", name: "Fazle Rabbi Tawhid" },
    { role: "Director of Human Resources", name: "Bayejid Hossain" },
    { role: "Director of Organizational Development", name: "Md Khairul Islam" },
    { role: "Head of Team Legal Education", name: "Abdullah Mohammad Yeaser" },
    { role: "Head of Team Legal Research", name: "Ishtiaq Ahmed Aarian" },
    { role: "Head of Team Media and Project Management", name: "Sumaiya Sraboni" },
    { role: "Deputy Head of Team Legal Education", name: "Mustafa Karim Chowdhury" },
    { role: "Deputy Head of Team Legal Research", name: "Jannatul Ma'wa Mithila" },
    { role: "Deputy Head of Team Media and Project Management", name: "Mustakim Faisal Shihab" }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.5 } }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <motion.div 
      className="min-h-screen bg-[#DDD0C8] py-12 px-4 sm:px-6 lg:px-8 text-[#323232]" // Updated background and text color
      initial="hidden"
      animate={isVisible ? "visible" : "hidden"}
      variants={containerVariants}
    >
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-12">Governing Board</h1>
        
        <div className="flex justify-center mb-8">
          <button
            className={`px-4 py-2 mr-4 rounded-md ${activeTab === 'founding' ? 'bg-[#323232] text-white' : 'bg-gray-300 text-[#323232]'} transition-colors duration-300`}
            onClick={() => setActiveTab('founding')}
          >
            Founding Board
          </button>
          <button
            className={`px-4 py-2 rounded-md ${activeTab === 'current' ? 'bg-[#323232] text-white' : 'bg-gray-300 text-[#323232]'} transition-colors duration-300`}
            onClick={() => setActiveTab('current')}
          >
            Current Board (2024)
          </button>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
        >
          {(activeTab === 'founding' ? foundingBoard : currentBoard).map((member, index) => (
            <motion.div
              key={index}
              className="bg-white text-[#323232] rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-300"
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: index * 0.1 }}
            >
              <h3 className="text-lg font-semibold mb-2">{member.role}</h3>
              <p className="text-gray-600">{member.name}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  )
}
