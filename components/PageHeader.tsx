import Image from "next/image";
import React, { useState } from "react";
import { Button } from "./ui/button";
import { motion } from "framer-motion";
import { UserPlus, LogIn, Menu, X } from "lucide-react";

const PageHeader = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <motion.div 
      className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-40"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex justify-between items-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.2 }}
        >
          <Image
            src="/images/logo.png"
            width={200}
            height={20}
            alt="Website Logo"
            className="h-8 w-auto"
          />
        </motion.div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button 
              className="rounded-full bg-blue-600 hover:bg-blue-700 transition-colors duration-200"
              size="sm"
            >
              <UserPlus className="h-4 w-4 mr-2" />
              Register
            </Button>
          </motion.div>
          
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button 
              variant="outline" 
              className="rounded-full border-gray-300 hover:border-gray-400 hover:bg-gray-50 transition-colors duration-200"
              size="sm"
            >
              <LogIn className="h-4 w-4 mr-2" />
              Login
            </Button>
          </motion.div>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={toggleMobileMenu}
            className="p-2 rounded-md hover:bg-gray-100 transition-colors duration-200"
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6 text-gray-600" />
            ) : (
              <Menu className="h-6 w-6 text-gray-600" />
            )}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ 
          height: isMobileMenuOpen ? "auto" : 0, 
          opacity: isMobileMenuOpen ? 1 : 0 
        }}
        transition={{ duration: 0.3 }}
        className="md:hidden overflow-hidden border-t border-gray-100"
      >
        <div className="px-4 py-4 space-y-3">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <Button 
              className="w-full rounded-full bg-blue-600 hover:bg-blue-700 transition-colors duration-200"
              size="sm"
            >
              <UserPlus className="h-4 w-4 mr-2" />
              Register
            </Button>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            <Button 
              variant="outline" 
              className="w-full rounded-full border-gray-300 hover:border-gray-400 hover:bg-gray-50 transition-colors duration-200"
              size="sm"
            >
              <LogIn className="h-4 w-4 mr-2" />
              Login
            </Button>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default PageHeader;
