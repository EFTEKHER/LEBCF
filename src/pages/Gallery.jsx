import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import { motion } from "framer-motion";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/config"; // Assuming firebase is set up
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import ass from "../assets/home.jpg"; // Your existing image for home section
const staticImages = [
  {
    title: "Workshop on Consumer Rights",
    description: "An interactive workshop educating people on their consumer rights.",
    imageUrl: `${ass}`,
  },
  
];

const Gallery = () => {
  const [galleryImages, setGalleryImages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGalleryImages = async () => {
      try {
        const galleryCollection = collection(db, "gallery");
        const gallerySnapshot = await getDocs(galleryCollection);
        const imagesList = gallerySnapshot.docs.map((doc) => doc.data());
        setGalleryImages(imagesList);
      } catch (error) {
        console.error("Error fetching gallery images:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchGalleryImages();
  }, []);

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    centerMode: true,
    centerPadding: "0px", // Ensure the image is fully centered
    arrows: false, // Disable left and right arrows
  };

  const renderSlide = (item, index) => (
    <motion.div
      key={index}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.01 }}
      className="flex flex-col items-center justify-center h-[600px] px-2"
    >
      <div className="group relative bg-[#DDD0C8] rounded-xl overflow-hidden shadow-lg w-full max-w-3xl">
        <motion.img
          src={item.imageUrl}
          alt={item.title}
          className="w-full h-[500px] object-cover"
          loading="lazy"
          style={{ maxHeight: "400px" }}
          whileHover={{ scale: 1.0 }}
          transition={{ type: "spring", stiffness: 300 }}
        />
      </div>
      <div className="mt-4 text-center">
        <h2 className="text-xl font-bold text-gray-900">{item.title}</h2>
        <p className="text-gray-700">{item.description}</p>
      </div>
    </motion.div>
  );

  return (
    <div className="w-full bg-[#bab8b6] py-12 px-4 sm:px-6 lg:px-8 relative">
      {/* Animated Law Symbol Above the Slider */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className="flex justify-center mb-8"
      >
        <motion.div
          whileHover={{ scale: 1.5 }}
          whileTap={{ scale: 0.9 }}
          className="text-5xl text-gray-800"
        >
          ⚖️
        </motion.div>
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="ml-4 text-3xl font-bold text-gray-800"
        >
          LEB Gallery
        </motion.h1>
      </motion.div>

      {/* Slider Section */}
      <div className="max-w-5xl mx-auto">
        <Slider {...settings}>
          {(loading ? staticImages : galleryImages).map((item, index) =>
            renderSlide(item, index)
          )}
        </Slider>
      </div>

      {/* Animated Icons Section */}
      <div className="flex justify-center gap-6 mt-8">
        <motion.div
          whileHover={{ rotate: 360 }}
          transition={{ duration: 1 }}
          className="text-blue-500 text-3xl"
        >
          💡
        </motion.div>
        <motion.div
          whileHover={{ scale: 1.5 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="text-green-500 text-3xl"
        >
          🌟
        </motion.div>
        <motion.div
          whileHover={{ y: -10 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="text-red-500 text-3xl"
        >
          ⚖️
        </motion.div>
      </div>

      {/* Animated Law Symbol in the Right Corner */}
      <motion.div
        initial={{ x: 50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        whileHover={{ scale: 1.2 }}
        className="absolute bottom-10 right-10 bg-gray-800 text-white p-4 rounded-full shadow-lg"
      >
        <motion.div
          whileHover={{ rotate: 15 }}
          className="text-4xl"
          title="Scales of Justice"
        >
          ⚖️
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Gallery;
