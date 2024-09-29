import React, { useState, useEffect } from 'react';
import { db, storage } from '../firebase/config';
import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

export default function BlogComponent() {
  const [blogs, setBlogs] = useState([]);
  const [newBlog, setNewBlog] = useState({
    title: '',
    description: '',
    content: '',
    author: '',
    date: '',
    imageUrl: '',
  });
  const [imageFile, setImageFile] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [currentBlogId, setCurrentBlogId] = useState(null);

  // Fetch all blogs from Firebase
  const fetchBlogs = async () => {
    const blogsCollection = collection(db, 'blogs');
    const blogsSnapshot = await getDocs(blogsCollection);
    const blogsList = blogsSnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    setBlogs(blogsList);
  };

  // Upload image to Firebase Storage and get URL
  const uploadImage = async () => {
    const imageRef = ref(storage, `blogs/${imageFile.name}`);
    await uploadBytes(imageRef, imageFile);
    const imageUrl = await getDownloadURL(imageRef);
    return imageUrl;
  };

  // Create a new blog
  const createBlog = async () => {
    const imageUrl = await uploadImage();
    await addDoc(collection(db, 'blogs'), {
      ...newBlog,
      imageUrl,
    });
    setNewBlog({ title: '', description: '', content: '', author: '', date: '', imageUrl: '' });
    setImageFile(null);
    fetchBlogs();
  };

  // Update an existing blog
  const updateBlog = async () => {
    const blogDoc = doc(db, 'blogs', currentBlogId);
    const imageUrl = imageFile ? await uploadImage() : newBlog.imageUrl;
    await updateDoc(blogDoc, { ...newBlog, imageUrl });
    setNewBlog({ title: '', description: '', content: '', author: '', date: '', imageUrl: '' });
    setImageFile(null);
    setEditMode(false);
    setCurrentBlogId(null);
    fetchBlogs();
  };

  // Delete a blog
  const deleteBlog = async (id) => {
    const blogDoc = doc(db, 'blogs', id);
    await deleteDoc(blogDoc);
    fetchBlogs();
  };

  // Handle edit button click
  const handleEdit = (blog) => {
    setNewBlog({
      title: blog.title,
      description: blog.description,
      content: blog.content,
      author: blog.author,
      date: blog.date,
      imageUrl: blog.imageUrl,
    });
    setEditMode(true);
    setCurrentBlogId(blog.id);
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  return (
    <div className="mt-8 p-8 bg-gray-100 rounded-lg">
      <h2 className="text-2xl font-bold mb-6">Manage Blogs</h2>

      {/* Blog Form */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Title"
          className="block w-full p-2 mb-2"
          value={newBlog.title}
          onChange={(e) => setNewBlog({ ...newBlog, title: e.target.value })}
        />
        <textarea
          placeholder="Description"
          className="block w-full p-2 mb-2"
          value={newBlog.description}
          onChange={(e) => setNewBlog({ ...newBlog, description: e.target.value })}
        />
        <textarea
          placeholder="Content"
          className="block w-full p-2 mb-2"
          value={newBlog.content}
          onChange={(e) => setNewBlog({ ...newBlog, content: e.target.value })}
        />
        <input
          type="text"
          placeholder="Author"
          className="block w-full p-2 mb-2"
          value={newBlog.author}
          onChange={(e) => setNewBlog({ ...newBlog, author: e.target.value })}
        />
        {/* Date Picker Input */}
        <input
          type="date"
          className="block w-full p-2 mb-2"
          value={newBlog.date}
          onChange={(e) => setNewBlog({ ...newBlog, date: e.target.value })}
        />
        <input
          type="file"
          className="block w-full p-2 mb-2"
          onChange={(e) => setImageFile(e.target.files[0])}
        />
        <button
          className="bg-blue-500 px-4 py-2 rounded hover:bg-blue-700 transition"
          onClick={editMode ? updateBlog : createBlog}
        >
          {editMode ? 'Update Blog' : 'Create Blog'}
        </button>
      </div>

      {/* List of Blogs */}
      <ul className="space-y-4">
        {blogs.map((blog) => (
          <li key={blog.id} className="p-4 bg-gray-800 text-white rounded-lg">
            <h3 className="text-xl font-bold">{blog.title}</h3>
            <p className="mb-2">{blog.description}</p>
            <img src={blog.imageUrl} alt={blog.title} className="w-full h-auto mb-2" />
            <p className="mb-2">
              <strong>Author:</strong> {blog.author}
            </p>
            <p className="mb-2">
              <strong>Date:</strong> {new Date(blog.date).toLocaleDateString()}
            </p>
            <p className="mb-4">{blog.content}</p>
            <div className="mt-4 flex space-x-4">
              <button className="bg-yellow-500 px-4 py-2 rounded" onClick={() => handleEdit(blog)}>
                Edit
              </button>
              <button className="bg-red-500 px-4 py-2 rounded" onClick={() => deleteBlog(blog.id)}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
