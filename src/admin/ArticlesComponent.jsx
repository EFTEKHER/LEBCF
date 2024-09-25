// Similar structure as NoticesComponent, replace `notices` with `articles`
import React, { useState, useEffect } from 'react';
import { db } from '../firebase/config';
import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc } from 'firebase/firestore';
export default function ArticlesComponent() {
    const [articles, setArticles] = useState([]);
    const [newArticle, setNewArticle] = useState({ title: '', description: '', link: '' });
    const [editMode, setEditMode] = useState(false);
    const [currentArticleId, setCurrentArticleId] = useState(null);
  
    const fetchArticles = async () => {
      const articlesCollection = collection(db, 'articles');
      const articlesSnapshot = await getDocs(articlesCollection);
      const articlesList = articlesSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setArticles(articlesList);
    };
  
    const createArticle = async () => {
      await addDoc(collection(db, 'articles'), newArticle);
      setNewArticle({ title: '', description: '', link: '' });
      fetchArticles();
    };
  
    const updateArticle = async () => {
      const articleDoc = doc(db, 'articles', currentArticleId);
      await updateDoc(articleDoc, newArticle);
      setNewArticle({ title: '', description: '', link: '' });
      setEditMode(false);
      setCurrentArticleId(null);
      fetchArticles();
    };
  
    const deleteArticle = async (id) => {
      const articleDoc = doc(db, 'articles', id);
      await deleteDoc(articleDoc);
      fetchArticles();
    };
  
    const handleEdit = (article) => {
      setNewArticle({ title: article.title, description: article.description, link: article.link });
      setEditMode(true);
      setCurrentArticleId(article.id);
    };
  
    useEffect(() => {
      fetchArticles();
    }, []);
  
    return (
      <div className="mt-8 bg-slate-900 text-white p-8 rounded-lg">
        <h2 className="text-3xl font-bold mb-6">Manage Articles</h2>
  
        <div className="mb-6">
          <input
            type="text"
            placeholder="Title"
            className="block w-full p-2 mb-2 text-black"
            value={newArticle.title}
            onChange={(e) => setNewArticle({ ...newArticle, title: e.target.value })}
          />
          <textarea
            placeholder="Description"
            className="block w-full p-2 mb-2 text-black"
            value={newArticle.description}
            onChange={(e) => setNewArticle({ ...newArticle, description: e.target.value })}
          />
          <input
            type="url"
            placeholder="Link"
            className="block w-full p-2 mb-4 text-black"
            value={newArticle.link}
            onChange={(e) => setNewArticle({ ...newArticle, link: e.target.value })}
          />
          <button
            className="bg-blue-500 px-4 py-2 rounded hover:bg-blue-700 transition"
            onClick={editMode ? updateArticle : createArticle}
          >
            {editMode ? 'Update Article' : 'Create Article'}
          </button>
        </div>
  
        <ul className="space-y-4">
          {articles.map((article) => (
            <li key={article.id} className="p-4 bg-gray-800 rounded-lg">
              <h3 className="text-xl font-bold">{article.title}</h3>
              <p className="mb-2">{article.description}</p>
              <a href={article.link} target="_blank" rel="noopener noreferrer" className="text-blue-400 underline mb-4">
                View Article
              </a>
              <div className="mt-4 flex space-x-4">
                <button
                  className="bg-yellow-500 px-4 py-2 rounded hover:bg-yellow-700 transition"
                  onClick={() => handleEdit(article)}
                >
                  Edit
                </button>
                <button
                  className="bg-red-500 px-4 py-2 rounded hover:bg-red-700 transition"
                  onClick={() => deleteArticle(article.id)}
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
  