import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaFileAlt, FaHandsHelping, FaGavel, FaUsers } from 'react-icons/fa';
import home from "../assets/home.jpg"; // Your existing image for home section
import logo from "../assets/logo/logo.jpg"; // Replace this with your logo image path

const Home = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-[#DDD0C8] text-[#323232] min-h-screen px-4 py-8"
    >
      {/* Title Section */}
      <motion.h1
        initial={{ y: -50 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="text-4xl md:text-5xl font-bold mb-6 text-center"
      >
        Welcome to Legal Empowerment Bangladesh
      </motion.h1>

      {/* Logo Image */}
      <motion.div
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="flex justify-center items-center mb-8"
      >
        <img 
          src={logo} // Replace with your logo image path
          alt="LEB Logo"
          className="w-40 h-40 object-cover rounded-full shadow-lg" // Adjust the size as needed
        />
      </motion.div>

      {/* Main Description */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="text-lg md:text-xl text-center max-w-2xl mx-auto mb-8"
      >
        Legal Empowerment Bangladesh (LEB) is a non-profit, non-political organization dedicated to 
        promoting legal awareness, facilitating access to legal services, and empowering individuals to 
        understand their legal rights and responsibilities. We strive to build a legally informed community, 
        where every individual has the tools and knowledge to advocate for themselves.
      </motion.p>

      {/* Mission Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="bg-[#323232] py-6 px-4 rounded-md shadow-lg max-w-4xl mx-auto text-center mb-12"
      >
        <h2 className="text-3xl text-white font-semibold mb-4">Our Mission</h2>
        <p className="text-lg text-white">
          Our mission is to enhance legal empowerment through education, advocacy, and resources. 
          We focus on providing marginalized communities with the legal support they need to protect 
          their rights and achieve justice.
        </p>
      </motion.div>

      {/* Call to Action */}
      <motion.div
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, delay: 1.0 }}
        className="flex justify-center items-center"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.2 }}
        >
          <Link
            to="https://www.facebook.com/groups/499448572391450"
            target='_blank'
            className="bg-[#b69986] hover:bg-[#dcc4b6] text-[#323232] font-bold py-2 px-6 rounded transition duration-300 shadow-md"
          >
            Join with us on Facebook
          </Link>
        </motion.div>
      </motion.div>

      {/* Full-width Image */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 1.4 }}
        className="my-12 flex flex-row justify-center items-center"
      >
        <img
          src={home} // Replace with actual image URL
          alt="Legal Empowerment Bangladesh"
          className="lg-[40vw] md:w-[50vw] sm:w-[80vw] h-80 object-fill rounded-lg shadow-lg"
        />
      </motion.div>

      {/* Additional Information Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 1.6 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mt-16"
      >
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
            className="p-4 bg-[#323232] text-white rounded-full shadow-lg"
          >
            <FaHandsHelping className="text-5xl" />
          </motion.div>
          <h3 className="mt-4 text-2xl font-semibold">Community Support</h3>
          <p className="mt-2 text-lg">
            We empower communities through legal awareness programs and advocacy support to protect their rights.
          </p>
        </div>

        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
            className="p-4 bg-[#323232] text-white rounded-full shadow-lg"
          >
            <FaGavel className="text-5xl" />
          </motion.div>
          <h3 className="mt-4 text-2xl font-semibold">Legal Advocacy</h3>
          <p className="mt-2 text-lg">
            Our team provides legal assistance and advocacy for marginalized communities to help them achieve justice.
          </p>
        </div>

        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
            className="p-4 bg-[#323232] text-white rounded-full shadow-lg"
          >
            <FaUsers className="text-5xl" />
          </motion.div>
          <h3 className="mt-4 text-2xl font-semibold">Inclusive Community</h3>
          <p className="mt-2 text-lg">
            We strive to build a more inclusive community where everyone understands their legal rights and responsibilities.
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Home;
