import React from 'react'
import { Scale, Users } from 'lucide-react';

const ambassadors = [
  { name: "Md Habibul Bashar Hasib", institution: "University of Dhaka" },
  { name: "H. M. Elias Shah", institution: "University of Dhaka" },
  { name: "MD Amir Hamza Arif", institution: "University of Rajshahi" },
  { name: "Md. Nurnabi", institution: "University of Rajshahi" },
  { name: "Zeyad Bin Iqbal", institution: "University of London" },
  { name: "Sadia Chowdhury Sara", institution: "Jagannath University" },
  { name: "Sayema Jamman Jeba", institution: "Bangladesh University of Professionals (BUP)" },
  { name: "Jerin Saida Islam", institution: "Brac University" },
  { name: "Abdullah Al Hadi Leon", institution: "University Of Chittagong" },
  { name: "Md. Naem Hasan Soysob", institution: "Shahjalal University of Science and Technology" },
  { name: "Md. Showrov Hossain", institution: "Khulna University" },
  { name: "Imtiaj Hasan Anik", institution: "North South University" },
  { name: "Jeba Fariha Alvi", institution: "University of Asia Pacific" },
  { name: "Galibul islam", institution: "University of Asia Pacific" },
  { name: "Mst.Farhana Akhter", institution: "Noakhali Science and technology University" },
  { name: "Md Shahnewaz", institution: "Comilla University" },
  { name: "Md. Salehin Sattar Ontor", institution: "Jatiya Kabi Kazi Nazrul Islam University" },
  { name: "Dewan Zannatul Nayma", institution: "Bangladesh Islami University" },
  { name: "Faiyaz Hasan", institution: "American International University Bangladesh" },
  { name: "Shaikh Istiaq Abbasy", institution: "East West University" },
  { name: "Md Mymun Uddin miskat", institution: "Port city international University" },
  { name: "Md Rakib Uddin", institution: "Chattogram College" },
  { name: "Jenifer Jamal Chowdhury", institution: "Chittagong Independent University" },
  { name: "Kazi Salma Siddika", institution: "Premier University" },
  { name: "Abu Hanifa Md.Noman", institution: "BGC Trust University" },
  { name: "MD Arfan Hossain", institution: "Feni University" },
  { name: "Eftekher Ali Efte", institution: "Rajshahi University Of Science and Technology" },
  { name: "MD. Mithun Ali", institution: "Varendra University" }
];

const AmbassadorCard = ({ name, institution, number }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start">
        <span className="text-2xl font-semibold text-[#323232] opacity-50 mr-4">
          {String(number).padStart(2, '0')}
        </span>
        <div>
          <h3 className="text-lg font-semibold text-[#323232]">{name}</h3>
          <p className="text-[#323232] opacity-75 mt-1">{institution}</p>
        </div>
      </div>
    </div>
  );
};
const CampusAmbasador = () => {
  return ((
    <div className="min-h-screen bg-[#DDD0C8]">
      {/* Header */}
      <header className="bg-[#DDD0C8] text-[#323232] py-8  ">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Scale size={32} />
              <h1 className="text-2xl text-center font-bold">Legal Empowerment Bangladesh</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="flex items-center space-x-4 mb-8">
          <Users size={32} className="text-[#323232]" />
          <h2 className="text-3xl font-bold text-[#323232]">Campus Ambassadors</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ambassadors.map((ambassador, index) => (
            <AmbassadorCard
              key={index}
              number={index + 1}
              name={ambassador.name}
              institution={ambassador.institution}
            />
          ))}
        </div>
      </main>

     
    </div>
  ))
}

export default CampusAmbasador
