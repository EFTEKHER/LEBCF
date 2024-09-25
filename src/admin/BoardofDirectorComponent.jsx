import React, { useState, useEffect } from 'react';
import { db } from '../firebase/config'; // Adjust the import according to your Firebase setup
import { collection, getDocs, addDoc, deleteDoc, doc } from 'firebase/firestore';

export default function BoardofDirectorComponent() {
  const [directors, setDirectors] = useState([]);
  const [newDirector, setNewDirector] = useState({ name: '', role: '', department: '', quote: '', imageUrl: '' });

  useEffect(() => {
    const fetchDirectors = async () => {
      const directorsCollection = collection(db, 'boardOfDirectors');
      const directorsSnapshot = await getDocs(directorsCollection);
      const directorsList = directorsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setDirectors(directorsList);
    };

    fetchDirectors();
  }, []);

  const handleAddDirector = async (e) => {
    e.preventDefault();
    const directorsCollection = collection(db, 'boardOfDirectors');
    await addDoc(directorsCollection, newDirector);
    setDirectors([...directors, newDirector]);
    setNewDirector({ name: '', role: '', department: '', quote: '', imageUrl: '' });
  };

  const handleDeleteDirector = async (id) => {
    await deleteDoc(doc(db, 'boardOfDirectors', id));
    setDirectors(directors.filter(director => director.id !== id));
  };

  return (
    <div className="admin-container bg-slate-900 p-6 rounded-lg shadow-md">
      <h1 className="text-4xl font-bold text-white mb-4">Manage Board of Directors</h1>
      
      <form onSubmit={handleAddDirector} className="mb-8 space-y-4">
        <input
          type="text"
          placeholder="Name"
          value={newDirector.name}
          onChange={(e) => setNewDirector({ ...newDirector, name: e.target.value })}
          required
          className="w-full p-2 rounded-md bg-gray-800 text-white"
        />
        <input
          type="text"
          placeholder="Role"
          value={newDirector.role}
          onChange={(e) => setNewDirector({ ...newDirector, role: e.target.value })}
          required
          className="w-full p-2 rounded-md bg-gray-800 text-white"
        />
        <input
          type="text"
          placeholder="Department"
          value={newDirector.department}
          onChange={(e) => setNewDirector({ ...newDirector, department: e.target.value })}
          required
          className="w-full p-2 rounded-md bg-gray-800 text-white"
        />
        <input
          type="text"
          placeholder="Quote"
          value={newDirector.quote}
          onChange={(e) => setNewDirector({ ...newDirector, quote: e.target.value })}
          required
          className="w-full p-2 rounded-md bg-gray-800 text-white"
        />
        <input
          type="text"
          placeholder="Image URL"
          value={newDirector.imageUrl}
          onChange={(e) => setNewDirector({ ...newDirector, imageUrl: e.target.value })}
          required
          className="w-full p-2 rounded-md bg-gray-800 text-white"
        />
        <button type="submit" className="bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600 transition duration-200">Add Director</button>
      </form>

      <h2 className="text-2xl text-white mb-4">Current Directors</h2>
      <ul className="space-y-2">
        {directors.map(director => (
          <li key={director.id} className="flex justify-between items-center bg-gray-800 p-4 rounded-md">
            <span className="text-white">{director.name} - {director.role}</span>
            <button onClick={() => handleDeleteDirector(director.id)} className="bg-red-500 text-white p-2 rounded-md hover:bg-red-600 transition duration-200">Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
