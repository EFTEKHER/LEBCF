import React, { useState, useEffect } from 'react';
import { db } from '../firebase/config';
import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc } from 'firebase/firestore';

export default function PartnersComponent() {
  const [partners, setPartners] = useState([]);
  const [newPartner, setNewPartner] = useState({ partnerName: '', partnerLogo: '', title: '', description: '' });
  const [editMode, setEditMode] = useState(false);
  const [currentPartnerId, setCurrentPartnerId] = useState(null);

  const fetchPartners = async () => {
    const partnersCollection = collection(db, 'partners');
    const partnersSnapshot = await getDocs(partnersCollection);
    const partnersList = partnersSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    setPartners(partnersList);
  };

  const createPartner = async () => {
    await addDoc(collection(db, 'partners'), newPartner);
    setNewPartner({ partnerName: '', partnerLogo: '', title: '', description: '' });
    fetchPartners();
  };

  const updatePartner = async () => {
    const partnerDoc = doc(db, 'partners', currentPartnerId);
    await updateDoc(partnerDoc, newPartner);
    setNewPartner({ partnerName: '', partnerLogo: '', title: '', description: '' });
    setEditMode(false);
    setCurrentPartnerId(null);
    fetchPartners();
  };

  const deletePartner = async (id) => {
    const partnerDoc = doc(db, 'partners', id);
    await deleteDoc(partnerDoc);
    fetchPartners();
  };

  const handleEdit = (partner) => {
    setNewPartner({
      partnerName: partner.partnerName,
      partnerLogo: partner.partnerLogo,
      title: partner.title,
      description: partner.description,
    });
    setEditMode(true);
    setCurrentPartnerId(partner.id);
  };

  useEffect(() => {
    fetchPartners();
  }, []);

  return (
    <div className="mt-8 bg-slate-900 text-white p-8 rounded-lg">
      <h2 className="text-3xl font-bold mb-6">Manage Partners</h2>

      <div className="mb-6">
        <input
          type="text"
          placeholder="Partner Name"
          className="block w-full p-2 mb-2 text-black"
          value={newPartner.partnerName}
          onChange={(e) => setNewPartner({ ...newPartner, partnerName: e.target.value })}
        />
        <input
          type="url"
          placeholder="Partner Logo URL"
          className="block w-full p-2 mb-2 text-black"
          value={newPartner.partnerLogo}
          onChange={(e) => setNewPartner({ ...newPartner, partnerLogo: e.target.value })}
        />
        <input
          type="text"
          placeholder="Title"
          className="block w-full p-2 mb-2 text-black"
          value={newPartner.title}
          onChange={(e) => setNewPartner({ ...newPartner, title: e.target.value })}
        />
        <textarea
          placeholder="Description"
          className="block w-full p-2 mb-2 text-black"
          value={newPartner.description}
          onChange={(e) => setNewPartner({ ...newPartner, description: e.target.value })}
        />
        <button
          className="bg-blue-500 px-4 py-2 rounded hover:bg-blue-700 transition"
          onClick={editMode ? updatePartner : createPartner}
        >
          {editMode ? 'Update Partner' : 'Create Partner'}
        </button>
      </div>

      <ul className="space-y-4">
        {partners.map((partner) => (
          <li key={partner.id} className="p-4 bg-gray-800 rounded-lg">
            <h3 className="text-xl font-bold">{partner.partnerName}</h3>
            <img src={partner.partnerLogo} alt={partner.partnerName} className="w-32 h-32 mb-4" />
            <h4 className="text-lg">{partner.title}</h4>
            <p className="mb-2">{partner.description}</p>
            <div className="mt-4 flex space-x-4">
              <button
                className="bg-yellow-500 px-4 py-2 rounded hover:bg-yellow-700 transition"
                onClick={() => handleEdit(partner)}
              >
                Edit
              </button>
              <button
                className="bg-red-500 px-4 py-2 rounded hover:bg-red-700 transition"
                onClick={() => deletePartner(partner.id)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
