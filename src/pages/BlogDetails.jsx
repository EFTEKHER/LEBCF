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
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8">{blog.title}</h1>
        <img src={blog.imageUrl} alt={blog.title} className="md:w-[60vw] sm:w-[80vw] h-auto mb-4" />
        <p>{blog.description}</p>
      </div>
    </div>
  );
};

export default BlogDetails;
