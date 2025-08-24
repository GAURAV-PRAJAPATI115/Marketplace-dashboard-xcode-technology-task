import React from 'react';
import { 
  MapPin, 
  Mail, 
  Phone, 
  Linkedin, 
  Instagram, 
  MessageCircle, 
  X, 
  Play
} from 'lucide-react';
import { motion } from 'framer-motion';

const Footer = () => {
  const socialLinks = [
    { icon: Linkedin, label: 'LinkedIn', bg: 'bg-blue-600 hover:bg-blue-700' },
    { icon: Instagram, label: 'Instagram', bg: 'bg-pink-600 hover:bg-pink-700' },
    { icon: MessageCircle, label: 'Snapchat', bg: 'bg-yellow-500 hover:bg-yellow-600' },
    { icon: X, label: 'X (Twitter)', bg: 'bg-gray-800 hover:bg-gray-900' },
    { icon: Play, label: 'YouTube', bg: 'bg-red-600 hover:bg-red-700' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <motion.footer 
      className="relative bg-gradient-to-br from-[#2F3240] to-[#1a1d26] text-gray-300 mt-16"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={containerVariants}
    >
      {/* Main Footer Content */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          {/* Left Section - Information Links */}
          <motion.div className="space-y-8" variants={itemVariants}>
            {/* Get to Know Us */}
            <div>
              <h3 className="text-white font-bold text-lg mb-6 flex items-center">
                <span className="w-8 h-0.5 bg-blue-500 mr-3"></span>
                Get to Know Us
              </h3>
              <ul className="space-y-3">
                {['About Us', 'Contact Us', 'Process'].map((link) => (
                  <motion.li 
                    key={link} 
                    className="flex items-center group"
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <span className="text-blue-500 text-sm mr-3 group-hover:scale-110 transition-transform duration-200">*</span>
                    <a href="#" className="hover:text-white transition-colors duration-200 text-gray-300 group-hover:text-white">
                      {link}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </div>
            
            {/* Useful Links */}
            <div>
              <h3 className="text-white font-bold text-lg mb-6 flex items-center">
                <span className="w-8 h-0.5 bg-green-500 mr-3"></span>
                Useful links
              </h3>
              <ul className="space-y-3">
                {['FAQ', 'Privacy Policy', 'Help Center', 'Terms & Conditions', 'News & Blogs'].map((link) => (
                  <motion.li 
                    key={link} 
                    className="flex items-center group"
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <span className="text-green-500 text-sm mr-3 group-hover:scale-110 transition-transform duration-200">*</span>
                    <a href="#" className="hover:text-white transition-colors duration-200 text-gray-300 group-hover:text-white">
                      {link}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Middle Section - Brand and Social Media */}
          <motion.div className="text-center" variants={itemVariants}>
            <div className="mb-8">
              <motion.h2 
                className="text-white font-bold text-4xl mb-4 bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                iPROCURE
              </motion.h2>
              <p className="text-gray-400 text-sm max-w-xs mx-auto leading-relaxed">
                An innovative tech platform by Big Trader Technology simplifying B2B procurement in Qatar.
              </p>
            </div>
            
            {/* Social Media Icons */}
            <div className="flex justify-center space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href="#"
                  className={`${social.bg} w-12 h-12 rounded-full flex items-center justify-center text-white transition-all duration-300 shadow-lg hover:shadow-xl`}
                  aria-label={social.label}
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right Section - Contact Information */}
          <motion.div variants={itemVariants}>
            <h3 className="text-white font-bold text-lg mb-8 flex items-center">
              <span className="w-8 h-0.5 bg-purple-500 mr-3"></span>
              Contact Information
            </h3>
            <div className="space-y-6">
              {/* Location */}
              <motion.div 
                className="flex items-start space-x-4 group"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <div className="w-10 h-10 bg-blue-500/20 rounded-full flex items-center justify-center group-hover:bg-blue-500/30 transition-colors duration-200">
                  <MapPin className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm mb-1">Get in Touch With Us</p>
                  <p className="text-gray-400 text-sm">iProcure.ai, Doha, Qatar</p>
                </div>
              </motion.div>
              
              {/* Email */}
              <motion.div 
                className="flex items-start space-x-4 group"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <div className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center group-hover:bg-green-500/30 transition-colors duration-200">
                  <Mail className="w-5 h-5 text-green-400" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm mb-1">Email Address</p>
                  <p className="text-gray-400 text-sm">info@iprocure.ai</p>
                </div>
              </motion.div>
              
              {/* Phone */}
              <motion.div 
                className="flex items-start space-x-4 group"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <div className="w-10 h-10 bg-purple-500/20 rounded-full flex items-center justify-center group-hover:bg-purple-500/30 transition-colors duration-200">
                  <Phone className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm mb-1">Phone Number</p>
                  <p className="text-gray-400 text-sm">+974 7799 9600</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Divider */}
      <motion.div 
        className="border-t border-gray-600/50"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.8, delay: 0.8 }}
      ></motion.div>

      {/* Copyright Section */}
      <motion.div 
        className="container mx-auto px-6 py-6"
        variants={itemVariants}
      >
        <p className="text-center text-gray-400 text-sm">
          Copyright @ 2025{' '}
          <span className="text-orange-400 font-semibold">iProcure.ai</span>{' '}
          All Rights Reserved
        </p>
      </motion.div>

      {/* Decorative Elements */}
      {/* <motion.div 
        className="absolute bottom-0 left-0 w-32 h-32 opacity-10"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
          <path
            d="M20 80 L30 60 L40 70 L50 50 L60 60 L70 40 L80 50 L90 30"
            stroke="white"
            strokeWidth="1"
            fill="none"
          />
          <circle cx="25" cy="75" r="3" fill="white" />
          <circle cx="35" cy="65" r="2" fill="white" />
          <circle cx="45" cy="55" r="2" fill="white" />
        </svg>
      </motion.div>
      
      <motion.div 
        className="absolute bottom-0 right-0 w-32 h-32 opacity-10"
        animate={{ rotate: -360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      >
        <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
          <circle cx="30" cy="70" r="8" stroke="white" strokeWidth="1" fill="none" />
          <circle cx="70" cy="70" r="8" stroke="white" strokeWidth="1" fill="none" />
          <path
            d="M20 50 L40 30 L60 50 L80 30"
            stroke="white"
            strokeWidth="1"
            fill="none"
          />
        </svg>
      </motion.div> */}
    </motion.footer>
  );
};

export default Footer;
