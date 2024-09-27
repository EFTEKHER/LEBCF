
import one from "../assets/founding/1.png"
import two from "../assets/founding/2.png"
import three from "../assets/founding/3.png"
import four from "../assets/founding/4.png"
import five from "../assets/founding/5.png"
import six from "../assets/founding/6.png"
import seven from "../assets/founding/7.png"
import eight from "../assets/founding/8.png"
import nine from "../assets/founding/9.png"
import ten from "../assets/founding/10.png"


import one1 from "../assets/current/1.png"
import two1 from "../assets/current/2.png"
import three1 from "../assets/current/3.png"
import four1 from "../assets/current/4.png"
import five1 from "../assets/current/5.png"
import six1 from "../assets/current/6.png"
import seven1 from "../assets/current/7.png"
import eight1 from "../assets/current/8.png"
import nine1 from "../assets/current/9.png"
import ten1 from "../assets/current/10.png"
import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export default function GoverningBody() {
  const [activeTab, setActiveTab] = useState('founding')
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const foundingBoard = [
    { role: "Executive Director", name: "Md Khairul Islam",department: "Department of Law", university:"University of Chittagong" , image: one },
    { role: "Director of Programme", name: "Fazle Rabby Tawhid",department: "Department of Law", university:"University of Chittagong" , image: two },
    { role: "Director of Human Resources", name: "Bayejid Hossain",department: "Department of Law", university:"University of Chittagong" , image: three },
    { role: "Director of Organizational Development", name: "Md Rakibul Hoque",department: "Department of Law", university:"University of Chittagong" , image: four },
   
    { role: "Head of Team Legal Research", name: "Itminan Monir Basilis",department: "Department of Law", university:"University of Chittagong" , image: five },
    { role: "Deputy Head of Team Legal Research", name: "Jannatul Mawa Mithila", department:"Department of Crimininology and Police Science",  university:"University of Chittagong" ,image: six },
    { role: "Head of Team Legal Education", name: "A M Yeaser",department: "Department of Law", university:"University of Chittagong" , image: seven },
    { role: "Deputy Head of Team Legal Education", name: "Mustafa Karim Chowdhury",department: "Department of Law", university:"Chittagong Independent University" , image: eight },
    { role: "Head of Team Media and Project Management", name: "Sumaiya Sraboni",department:"Department of HRM"  ,university:"University of Chittagong" , image: nine },
   
    
    
    { role: "Deputy Head of Team Media and Project Management", name: "Mustakim Faisal Shihab",department:"Department of Law", university:"University of  Chittagong" , image: ten }
  ]

  const currentBoard = [
    { role: "Executive Director", name: "Md Rakibul Hoque",department:"Department of Law" , university:"University of Chittagong" ,image: one1 },
    { role: "Director of Programme", name: "Fazle Rabby Tawhid",department:"Department of Law",  university: "University of Chittagong",image: two1 },
    { role: "Director of Human Resources", name: "Bayejid Hossain",department: "Department of Law", university:"University of Chittagong" ,image: three1 },
    { role: "Director of Organizational Development", name: "Md Khairul Islam",department: "Department of Law", university:"University of Chittagong" ,image: four1 },
    { role: "Head of Team Legal Research", name: "Ishtiak Ahmad Aarian",department:"Department of Law",  university:"Southern University" ,image: five1 },
    { role: "Deputy Head of Team Legal Research", name: "Jannatul Mawa Mithila",department:"Department of Crimininology and Police Science",  university:"University of Chittagong" ,image: six1 },
    { role: "Head of Team Legal Education", name: "A M Yeaser",department: "Department of Law", university:"University of Chittagong",image: seven1 },
    { role: "Deputy Head of Team Legal Education", name: "Mustafa Kareem Chowdhury",department: "Department of Law", university:"Chittagong Independent University", image: eight1 },
    { role: "Head of Team Media and Project Management", name: "Sumaiya Sraboni",department:"Department of HRM"  ,university:"University of Chittagong" ,image: nine1 },
    { role: "Deputy Head of Team Media and Project Management", name: "Mustakim Faisal Shihab",department: "Department of Law",  university:"University of  Chittagong" ,image: ten1 }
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
      className="min-h-screen bg-[#DDD0C8] py-12 px-4 sm:px-6 lg:px-8 text-[#323232]" 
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
            Current Board (2024-2025)
          </button>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
        >
          {(activeTab === 'founding' ? foundingBoard : currentBoard).map((member, index) => (
            <motion.div
              key={index}
              className="bg-[#ede8e5] text-[#323232] rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-300"
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: index * 0.1 }}
            >
              {/* Display the member's image */}
              <img
                src={member.image}
                alt={`${member.name}'s photo`}
                className="w-24 h-24 object-cover rounded-full mx-auto mb-4" // Styling for rounded medium-sized image
              />
              
              <h3 className="text-lg font-bold mb-2 text-center">{member.role}</h3>
              <p className="text-gray-600 font-semibold text-center">{member.name}</p>
              <p className="text-gray-600 text-center">{member.department}</p>
              <p className="text-gray-600 text-2xl text-center">{member.university}</p>
            
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  )
}
