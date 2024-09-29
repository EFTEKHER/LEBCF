import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom'; // For fetching route parameters
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase/config'; // Firebase config

const BlogDetails = () => {
  const { blogId } = useParams(); // Extracting the blogId from the URL
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogDetails = async () => {
      try {
        const blogRef = doc(db, 'blogs', blogId);
        const blogSnapshot = await getDoc(blogRef);

        if (blogSnapshot.exists()) {
          setBlog(blogSnapshot.data());
        } else {
          console.log('No such blog!');
        }
      } catch (error) {
        console.error('Error fetching blog details:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogDetails();
  }, [blogId]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!blog) {
    return <div>Blog not found</div>;
  }

  return (
    <div className="min-h-screen bg-[#DDD0C8] text-[#323232]">
      <div className="container mx-auto px-4 py-8 md:py-12 lg:py-16">
        <article className="max-w-4xl mx-auto">
          {/* Blog Title */}
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-left">
            {blog.title}
          </h1>

          {/* Blog Image */}
          <div className="relative w-full aspect-video mb-8 rounded-lg overflow-hidden shadow-lg">
            <img
              src={blog.imageUrl}
              alt={blog.title}
              className="w-full h-auto"
            />
          </div>
         {/* Author and Date */}
         <div className="text-left text-gray-600 mb-8">
         <p className="text-md">
           <strong>Author:</strong> {blog.author}
         </p>
         <p className="text-md">
           <strong>Date:</strong> {new Date(blog.date).toLocaleDateString()}
         </p>
       </div>

          {/* Blog Description */}
          <p className="text-lg md:text-xl mb-4 text-left font-semibold">
            {blog.description}
          </p>

         
          {/* Blog Content */}
          <div className="prose prose-lg md:prose-xl lg:prose-2xl mx-auto">
            {blog.content}
          </div>
        </article>
      </div>
    </div>
  );
};

export default BlogDetails;
