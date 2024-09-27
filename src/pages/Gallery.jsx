import React, { useEffect, useState } from 'react';
import Slider from 'react-slick';
import { motion } from 'framer-motion';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase/config'; // Assuming firebase is set up
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

// Static data for fallback while loading
const staticImages = [
  {
    title: "Workshop on Consumer Rights",
    description: "An interactive workshop educating people on their consumer rights.",
    imageUrl: "https://example.com/image1.jpg",
  },
  {
    title: "Legal Awareness Campaign",
    description: "A campaign aimed at spreading awareness on basic legal rights.",
    imageUrl: "https://example.com/image2.jpg",
  },
  {
    title: "Legal Aid Clinic",
    description: "Free legal advice and consultation for underprivileged communities.",
    imageUrl: "https://example.com/image3.jpg",
  },
];

export default function Gallery() {
  const [galleryImages, setGalleryImages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGalleryImages = async () => {
      try {
        const galleryCollection = collection(db, 'gallery');
        const gallerySnapshot = await getDocs(galleryCollection);
        const imagesList = gallerySnapshot.docs.map(doc => doc.data());
        setGalleryImages(imagesList);
      } catch (error) {
        console.error('Error fetching gallery images:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchGalleryImages();
  }, []);

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    arrows: true,
  };

  return (
    <div className="min-h-screen bg-[#DDD0C8]">
      <div className="container mx-auto px-4 py-12">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold mb-8 text-center text-[#323232]"
        >
          Gallery
        </motion.h1>

        <div className="relative">
          <Slider {...sliderSettings}>
            {(loading ? staticImages : galleryImages).map((item, index) => (
              <div key={index} className="px-4">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="relative  bg-[#8f8985] shadow-lg rounded-lg overflow-hidden"
                >
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="lg-[40vw] lg:m-auto md:m-10  sm:m-5 md:w-[50vw] sm:w-[100vw] object-fill flex justify-center items-center lg:h-80 md:h-60 sm:h-40"
                  />
                  <div className="p-4 text-center">
                    <h2 className="text-2xl font-bold text-[#323232] mb-2">{item.title}</h2>
                    <p className="text-[#323232]">{item.description}</p>
                  </div>
                </motion.div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </div>
  );
}
