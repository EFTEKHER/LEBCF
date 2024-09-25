// src/pages/AdminPanel.js
import React, { useState, useEffect } from 'react';
import { db, storage } from '../firebase/config';

import { collection, addDoc, updateDoc, deleteDoc, doc, getDocs } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

const AdminPanel = () => {
  const [galleries, setGalleries] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [panelMembers, setPanelMembers] = useState([]);

  // Fetch data from Firestore
  useEffect(() => {
    const fetchData = async () => {
      const galleriesSnapshot = await getDocs(collection(db, 'galleries'));
      const blogsSnapshot = await getDocs(collection(db, 'blogs'));
      const panelMembersSnapshot = await getDocs(collection(db, 'panelMembers'));

      setGalleries(galleriesSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setBlogs(blogsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setPanelMembers(panelMembersSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    };

    fetchData();
  }, []);

  const handleImageUpload = async (event, collectionName) => {
    const file = event.target.files[0];
    const storageRef = ref(storage, `${collectionName}/${file.name}`);
    await uploadBytes(storageRef, file);
    const url = await getDownloadURL(storageRef);

    await addDoc(collection(db, collectionName), {
      imageUrl: url,
      createdAt: new Date(),
    });

    // Refresh the data
    const snapshot = await getDocs(collection(db, collectionName));
    if (collectionName === 'galleries') {
      setGalleries(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    }
  };

  // Add similar functions for blogs and panel members

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Admin Panel</h1>
      
      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Gallery</h2>
        <input type="file" onChange={(e) => handleImageUpload(e, 'galleries')} />
        {/* Display and manage gallery images */}
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Blogs</h2>
        {/* Add form to create/edit blogs */}
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Panel Members</h2>
        {/* Add form to manage panel members */}
      </section>
    </div>
  );
};

export default AdminPanel;