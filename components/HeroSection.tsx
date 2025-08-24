"use client";
import React from "react";
import Image from "next/image";
import { easeOut, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, Award, Truck } from "lucide-react";

const HeroSection: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: easeOut,
      },
    },
  };

  const features = [
    {
      icon: Shield,
      title: "Quality Assured",
      description: "All products meet industry standards"
    },
    {
      icon: Award,
      title: "Certified Suppliers",
      description: "Verified and trusted manufacturers"
    },
    {
      icon: Truck,
      title: "Fast Delivery",
      description: "Quick shipping worldwide"
    }
  ];

  return (
    <section className="relative bg-black text-white max-h-[600px] overflow-hidden max-w-7xl rounded-2xl mx-auto mb-8">
      {/* Background Image with slow zoom-in */}
      <div className="absolute inset-0">
        <motion.div
          initial={{ scale: 1 }}
          animate={{ scale: 1.1 }}
          transition={{ duration: 20, ease: "easeOut" }}
          className="w-full h-full"
        >
          <Image
            src="/images/hero-section-background.jpg"
            alt="3M Worker with Respirator"
            fill
            priority
            className="object-cover object-right"
          />
        </motion.div>

        {/* Dark Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40"
        />
      </div>

      {/* Content */}
      <div className="relative container rounded-2xl px-6 py-8 lg:py-12 flex flex-col items-center lg:items-start text-center lg:text-left max-w-5xl">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full"
        >
          {/* Main Heading */}
          <motion.h1
            variants={itemVariants}
            className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold leading-tight mb-6 lg:mb-8"
          >
            Durable Construction:{" "}
            <span className="text-blue-400">The 3M 6200</span>{" "}
            half face respirator
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg lg:text-xl text-gray-200 mb-8 lg:mb-10 max-w-3xl lg:max-w-2xl"
          >
            Ensuring a durable and long-lasting product for industrial safety.
            Trust in quality that protects your workforce.
          </motion.p>

          {/* CTA Button */}
          <motion.div
            variants={itemVariants}
            className="mb-8 lg:mb-10"
          >
            <Button
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 text-white text-lg px-8 py-4 rounded-xl group transition-all duration-300 hover:scale-105"
            >
              Buy Now
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
            </Button>
          </motion.div>

          {/* Features Grid */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                className="flex flex-col items-center lg:items-start text-center lg:text-left p-4 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300"
              >
                <feature.icon className="h-8 w-8 text-blue-400 mb-3" />
                <h3 className="font-semibold text-white mb-1 text-sm lg:text-base">
                  {feature.title}
                </h3>
                <p className="text-gray-300 text-xs lg:text-sm">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
