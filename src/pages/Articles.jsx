import React, { useState, useEffect } from 'react';
import { db } from '../firebase/config';
import { collection, getDocs } from 'firebase/firestore';

export default function Articles() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArticles = async () => {
      const articlesCollection = collection(db, 'articles');
      const articlesSnapshot = await getDocs(articlesCollection);
      const articlesList = articlesSnapshot.docs.map(doc => doc.data());
      setArticles(articlesList);
      setLoading(false);
    };
    fetchArticles();
  }, []);

  return (
    <div className="min-h-screen bg-[#DDD0C8] text-[#323232]" >{
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8 text-center">Articles</h1>
      {loading ? (
        <p>Loading articles...</p>
      ) : (
        <div className="grid grid-cols-1 gap-8">
          {articles.map((article, index) => (
            <div key={index} className="bg-white shadow-lg rounded-lg p-6">
              <h2 className="text-2xl font-semibold">{article.title}</h2>
              <p className="mt-4">{article.description}</p>
              <a href={article.link} target="_blank" rel="noopener noreferrer" className="text-blue-500 underline">
                View Full Article
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
    } </div>
  );
}
