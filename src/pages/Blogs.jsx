import React, { useEffect, useState } from 'react';
import { collection, getDocs, updateDoc, doc } from 'firebase/firestore';
import { db } from '../firebase/config';
import { motion } from 'framer-motion';
import { AiOutlineShareAlt } from 'react-icons/ai';
import { Link } from 'react-router-dom';

export default function Blogs() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const DESCRIPTION_LIMIT = 200; // Limit for the truncated description

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const blogCollection = collection(db, 'blogs');
        const blogSnapshot = await getDocs(blogCollection);
        const blogData = blogSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setBlogs(blogData);
      } catch (error) {
        console.error('Error fetching blogs:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  // Like/Dislike functionality
  const handleLikeDislike = async (blog, isLike) => {
    const blogDoc = doc(db, 'blogs', blog.id);
    const updatedLikes = isLike ? (blog.likes || 0) + 1 : (blog.dislikes || 0) + 1;
    await updateDoc(blogDoc, { [isLike ? 'likes' : 'dislikes']: updatedLikes });
    setBlogs(blogs.map(b => (b.id === blog.id ? { ...b, [isLike ? 'likes' : 'dislikes']: updatedLikes } : b)));
  };

  // Function to copy the share link to the clipboard
  const handleCopyLink = (blogId) => {
    const blogUrl = `${window.location.origin}/blogs/${blogId}`;
    navigator.clipboard.writeText(blogUrl);
    alert('Blog link copied to clipboard!');
  };

  return (
    <div className="min-h-screen bg-[#DDD0C8] text-[#323232]">
      <div className="container mx-auto px-4 py-8 md:py-12 lg:py-16">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 text-center"
        >
          Blogs
        </motion.h1>

        <div className="grid grid-cols-1 gap-8 md:gap-12">
          {blogs.map((blog, index) => (
            <motion.article
              key={blog.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-white shadow-lg rounded-lg overflow-hidden transition-shadow duration-300 hover:shadow-xl"
            >
              <div className="md:flex">
                <div className="md:flex-shrink-0">
                  <img
                    src={blog.imageUrl}
                    alt={blog.title}
                    width={400}
                    height={300}
                    className="h-48 w-full object-cover md:h-full md:w-48"
                  />
                </div>
                <div className="p-6">
                  <div className="flex flex-col h-full">
                    <h2 className="text-2xl font-semibold mb-2 hover:text-blue-600 transition-colors duration-300">
                      <Link to={`/blogs/${blog.id}`}>{blog.title}</Link>
                    </h2>
                    <div className="text-sm text-gray-600 mb-2">
                      <time dateTime={blog.date}>{new Date(blog.date).toLocaleDateString()}</time> • {blog.author}
                    </div>
                    <p className="text-gray-700 mb-4">{blog.description}</p>
                    <div className="mt-auto flex items-center justify-between">
                      <Link to={`/blogs/${blog.id}`} className="text-blue-500 hover:underline">
                        See more
                      </Link>
                      <div className="flex items-center space-x-4">
                        <button
                          onClick={() => handleLikeDislike(blog.id, true)}
                          className="text-gray-600 hover:text-blue-500 transition-colors duration-300"
                        >
                          👍 {blog.likes}
                        </button>
                        <button
                          onClick={() => handleLikeDislike(blog.id, false)}
                          className="text-gray-600 hover:text-red-500 transition-colors duration-300"
                        >
                          👎 {blog.dislikes}
                        </button>
                        <button
                          onClick={() => handleCopyLink(blog.id)}
                          className="text-gray-600 hover:text-green-500 transition-colors duration-300"
                        >
                          <AiOutlineShareAlt className="h-5 w-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}






    // ------
    // <div className="min-h-screen bg-[#DDD0C8] text-[#323232]">
    //   <div className="container mx-auto px-4 py-12">
    //     <motion.h1
    //       initial={{ opacity: 0, y: -50 }}
    //       animate={{ opacity: 1, y: 0 }}
    //       transition={{ duration: 0.5 }}
    //       className="text-4xl font-bold mb-8 text-center"
    //     >
    //       Blogs
    //     </motion.h1>

    //     {loading ? (
    //       <p className="text-center">Loading blogs...</p>
    //     ) : (
    //       <div className="grid grid-cols-1 gap-8">
    //         {blogs.map((blog, index) => (
    //           <motion.div
    //             key={blog.id}
    //             initial={{ opacity: 0, y: 50 }}
    //             animate={{ opacity: 1, y: 0 }}
    //             transition={{ duration: 0.5, delay: index * 0.2 }}
    //             className="bg-[#8d8079] shadow-lg rounded-lg p-6"
    //           >
    //             <Link to={`/blogs/${blog.id}`} className="text-2xl text-center font-semibold hover:underline">
    //               {blog.title}
    //             </Link>
    //             <img src={blog.imageUrl} alt={blog.title} className="lg-[40vw] lg:m-auto md:m-10  sm:m-5 md:w-[50vw] sm:w-[100vw] object-fill flex justify-center items-center lg:h-80 md:h-60 sm:h-40" />

    //             {/* Truncate description and add "See more..." if necessary */}
    //             <p className="mt-4">
    //               {blog.description.length > DESCRIPTION_LIMIT
    //                 ? `${blog.description.slice(0, DESCRIPTION_LIMIT)}... `
    //                 : blog.description}
    //               {blog.description.length > DESCRIPTION_LIMIT && (
    //                 <Link to={`/blogs/${blog.id}`} className="text-blue-500 hover:underline">
    //                   See more
    //                 </Link>
    //               )}
    //             </p>

    //             <div className="mt-4 flex items-center">
    //               <button className="mr-4" onClick={() => handleLikeDislike(blog, true)}>
    //                 👍 {blog.likes || 0}
    //               </button>
    //               <button onClick={() => handleLikeDislike(blog, false)}>
    //                 👎 {blog.dislikes || 0}
    //               </button>
    //             </div>
    //             <div className="mt-4 flex space-x-4 items-center">
    //               {/* Share button with copy link functionality */}
    //               <div
    //                 onClick={() => handleCopyLink(blog.id)}
    //                 className="cursor-pointer flex items-center space-x-2 bg-gray-200 px-4 py-2 rounded"
    //               >
    //                 <AiOutlineShareAlt className="text-xl" /> {/* Share icon */}
    //                 <span>Share this blog</span>
    //               </div>
    //             </div>
    //           </motion.div>
    //         ))}
    //       </div>
    //     )}
    //   </div>
    // </div>