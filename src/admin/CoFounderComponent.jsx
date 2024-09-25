import React, { useState, useEffect } from 'react';
import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc } from 'firebase/firestore';
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db } from '../firebase/config';

export default function CoFounderComponent() {
  const [coFounders, setCoFounders] = useState([]);
  const [newCoFounder, setNewCoFounder] = useState({
    name: '',
    role: '',
    department: '',
    quote: '',
    photoURL: ''
  });
  const [photoFile, setPhotoFile] = useState(null);
  const [error, setError] = useState(null); // Error state for handling issues

  const fetchCoFounders = async () => {
    try {
      const coFounderCollection = collection(db, 'coFounders');
      const coFounderSnapshot = await getDocs(coFounderCollection);
      const coFoundersList = coFounderSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setCoFounders(coFoundersList);
    } catch (err) {
      setError(`Error fetching co-founders: ${err.message}`);
    }
  };

  const uploadImage = async (file) => {
    try {
      const storage = getStorage();
      const storageRef = ref(storage, `cofounders/${file.name}`);
      await uploadBytes(storageRef, file);
      const imageURL = await getDownloadURL(storageRef);
      return imageURL;
    } catch (err) {
      setError(`Error uploading image: ${err.message}`);
      throw err; // Rethrow the error to handle it in the calling function
    }
  };

  const createCoFounder = async () => {
    try {
      let photoURL = '';
      if (photoFile) {
        photoURL = await uploadImage(photoFile);
      }
      await addDoc(collection(db, 'coFounders'), { ...newCoFounder, photoURL });
      fetchCoFounders();
      setNewCoFounder({ name: '', role: '', department: '', quote: '', photoURL: '' });
      setPhotoFile(null);
    } catch (err) {
      setError(`Error creating co-founder: ${err.message}`);
    }
  };

  const updateCoFounder = async (id, updatedData) => {
    try {
      const coFounderDoc = doc(db, 'coFounders', id);
      await updateDoc(coFounderDoc, updatedData);
      fetchCoFounders();
    } catch (err) {
      setError(`Error updating co-founder: ${err.message}`);
    }
  };

  const deleteCoFounder = async (id) => {
    try {
      const coFounderDoc = doc(db, 'coFounders', id);
      await deleteDoc(coFounderDoc);
      fetchCoFounders();
    } catch (err) {
      setError(`Error deleting co-founder: ${err.message}`);
    }
  };

  useEffect(() => {
    fetchCoFounders();
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-black p-8">
      <h2 className="text-3xl font-bold mb-6">Manage Founders</h2>

      {error && <div className="bg-red-100 text-red-700 p-4 mb-6">{error}</div>} {/* Display error messages */}

      <div className="mb-6">
        <input
          type="text"
          placeholder="Name"
          className="block w-full p-2 mb-2"
          value={newCoFounder.name}
          onChange={(e) => setNewCoFounder({ ...newCoFounder, name: e.target.value })}
        />
        
       
        <input
          type="text"
          placeholder="Quote"
          className="block w-full p-2 mb-2"
          value={newCoFounder.quote}
          onChange={(e) => setNewCoFounder({ ...newCoFounder, quote: e.target.value })}
        />

        <input
          type="file"
          className="block w-full mb-2"
          onChange={(e) => setPhotoFile(e.target.files[0])}
        />

        <button
          className="bg-blue-500 px-4 py-2 rounded hover:bg-blue-700"
          onClick={createCoFounder}
        >
          Add Co-Founder
        </button>
      </div>

      <ul className="space-y-4">
        {coFounders.map(coFounder => (
          <li key={coFounder.id} className="p-4 bg-white shadow-lg rounded-lg">
            <h3 className="text-xl font-bold">{coFounder.name}</h3>
            <p>{coFounder.role}</p>
            <p>{coFounder.department}</p>
            <p className="italic">"{coFounder.quote}"</p>
            {coFounder.photoURL && (
              <img
                src={coFounder.photoURL}
                alt={coFounder.name}
                className="w-32 h-32 rounded-full object-cover mt-4"
              />
            )}
            <div className="mt-4 flex space-x-4">
              <button
                className="bg-yellow-500 px-4 py-2 rounded hover:bg-yellow-700"
                onClick={() => updateCoFounder(coFounder.id, { ...coFounder })}
              >
                Update
              </button>
              <button
                className="bg-red-500 px-4 py-2 rounded hover:bg-red-700"
                onClick={() => deleteCoFounder(coFounder.id)}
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
