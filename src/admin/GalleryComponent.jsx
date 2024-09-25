import React, { useState, useEffect } from 'react';
import { db, storage } from '../firebase/config';
import { collection, addDoc, getDocs, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';

export default function GalleryComponent() {
  const [galleryItems, setGalleryItems] = useState([]);
  const [newFile, setNewFile] = useState(null); // Handle file input for upload
  const [fileLink, setFileLink] = useState(''); // Handle file link input
  const [title, setTitle] = useState(''); // Handle title input
  const [description, setDescription] = useState(''); // Handle description input
  const [editItemId, setEditItemId] = useState(null);
  const [editItemData, setEditItemData] = useState({ title: '', description: '', imageUrl: '' });

  // Fetch gallery items from Firestore
  const fetchGallery = async () => {
    const galleryCollection = collection(db, 'gallery');
    const gallerySnapshot = await getDocs(galleryCollection);
    const galleryList = gallerySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    setGalleryItems(galleryList);
  };

  // Upload file to Firebase Storage and add data to Firestore
  const uploadFile = async () => {
    if (newFile) {
      const storageRef = ref(storage, `gallery/${newFile.name}`);
      await uploadBytes(storageRef, newFile);
      const imageUrl = await getDownloadURL(storageRef);
      await addDoc(collection(db, 'gallery'), { title, description, imageUrl });
      fetchGallery();
      resetForm();
    } else if (fileLink) {
      await addDoc(collection(db, 'gallery'), { title, description, imageUrl: fileLink });
      fetchGallery();
      resetForm();
    }
  };

  // Delete file from Firebase Storage and Firestore
  const deleteFile = async (id, imageUrl) => {
    const fileDoc = doc(db, 'gallery', id);
    if (imageUrl.startsWith('https://firebasestorage.googleapis.com')) {
      const storageRef = ref(storage, imageUrl);
      await deleteObject(storageRef);
    }
    await deleteDoc(fileDoc);
    fetchGallery();
  };

  // Edit and update item data in Firestore
  const updateFile = async () => {
    if (!editItemId || !editItemData.title || !editItemData.description) return;
    const fileDoc = doc(db, 'gallery', editItemId);
    await updateDoc(fileDoc, { title: editItemData.title, description: editItemData.description, imageUrl: editItemData.imageUrl });
    setEditItemId(null);
    setEditItemData({ title: '', description: '', imageUrl: '' });
    fetchGallery();
  };

  // Reset form fields
  const resetForm = () => {
    setNewFile(null);
    setFileLink('');
    setTitle('');
    setDescription('');
  };

  useEffect(() => {
    fetchGallery();
  }, []);

  return (
    <div className="mt-8 bg-slate-900 text-white p-8 rounded-lg">
      <h2 className="text-3xl font-bold mb-6">Manage Gallery</h2>

      {/* File Upload and Link Input Form */}
      <div className="mb-6">
        <input
          type="file"
          className="block w-full p-2 mb-4 text-black"
          onChange={(e) => setNewFile(e.target.files[0])} // Handle file input
        />
        <input
          type="text"
          placeholder="Enter File URL"
          className="block w-full p-2 mb-4 text-black"
          value={fileLink || ''}
          onChange={(e) => setFileLink(e.target.value)}
        />
        <input
          type="text"
          placeholder="Enter Title"
          className="block w-full p-2 mb-4 text-black"
          value={title || ''}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Enter Description"
          className="block w-full p-2 mb-4 text-black"
          value={description || ''}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button
          className="bg-blue-500 px-4 py-2 rounded hover:bg-blue-700 transition"
          onClick={uploadFile}
        >
          Upload File
        </button>
      </div>

      {/* List of Gallery Items */}
      <ul className="space-y-4">
        {galleryItems.map(item => (
          <li key={item.id} className="p-4 bg-gray-800 rounded-lg">
            <img src={item.imageUrl} alt="Gallery" className="w-full h-64 object-cover mb-4 rounded-lg" />
            <h3 className="text-xl font-bold">{item.title}</h3>
            <p>{item.description}</p>
            <div className="flex space-x-4">
              {/* Delete Button */}
              <button
                className="bg-red-500 px-4 py-2 rounded hover:bg-red-700 transition"
                onClick={() => deleteFile(item.id, item.imageUrl)}
              >
                Delete
              </button>

              {/* Edit Form */}
              {editItemId === item.id ? (
                <div>
                  <input
                    type="text"
                    value={editItemData.title || ''} // Ensure the value is always defined
                    className="text-black mb-2"
                    onChange={(e) => setEditItemData({ ...editItemData, title: e.target.value })}
                  />
                  <textarea
                    value={editItemData.description || ''} // Ensure the value is always defined
                    className="text-black mb-2"
                    onChange={(e) => setEditItemData({ ...editItemData, description: e.target.value })}
                  />
                  <button
                    className="bg-yellow-500 px-4 py-2 rounded hover:bg-yellow-700 transition"
                    onClick={updateFile}
                  >
                    Update
                  </button>
                </div>
              ) : (
                <button
                  className="bg-yellow-500 px-4 py-2 rounded hover:bg-yellow-700 transition"
                  onClick={() => {
                    setEditItemId(item.id);
                    setEditItemData({ title: item.title, description: item.description, imageUrl: item.imageUrl });
                  }}
                >
                  Edit
                </button>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
