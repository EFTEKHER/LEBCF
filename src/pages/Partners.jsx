import React, { useState, useEffect } from 'react';
import { db } from '../firebase/config';
import { collection, getDocs } from 'firebase/firestore';

export default function Partners() {
  const [partners, setPartners] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPartners = async () => {
      const partnersCollection = collection(db, 'partners');
      const partnersSnapshot = await getDocs(partnersCollection);
      const partnersList = partnersSnapshot.docs.map(doc => doc.data());
      setPartners(partnersList);
      setLoading(false);
    };
    fetchPartners();
  }, []);

  return (
    <div className="min-h-screen bg-[#DDD0C8] text-[#323232]" >{
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8 text-center">Our Partners</h1>
      {loading ? (
        <p>Loading partners...</p>
      ) : (
        <div className="grid grid-cols-1 gap-8">
          {partners.map((partner, index) => (
            <div key={index} className="bg-white shadow-lg rounded-lg p-6">
              <h2 className="text-2xl font-semibold">{partner.partnerName}</h2>
              <img src={partner.partnerLogo} alt={partner.partnerName} className="w-32 h-32 mt-4" />
              <h3 className="text-xl mt-4">{partner.title}</h3>
              <p className="mt-2">{partner.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
    }</div>
  );
}
