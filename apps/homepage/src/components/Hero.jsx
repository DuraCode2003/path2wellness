import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRightIcon, HeartIcon, ChartBarIcon, UserGroupIcon } from '@heroicons/react/24/outline';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-hero">
        <div className="absolute inset-0" style={{backgroundColor: 'rgba(0, 0, 0, 0.1)'}}></div>
      </div>

      {/* Floating Background Elements */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-20 left-10 w-32 h-32 bg-white/5 rounded-full blur-2xl"
          animate={{
            y: [0, -30, 0],
            x: [0, 20, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute top-1/3 right-10 w-24 h-24 bg-pink-300/10 rounded-full blur-xl"
          animate={{
            y: [0, 40, 0],
            x: [0, -25, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/3 left-1/4 w-20 h-20 bg-blue-300/10 rounded-full blur-xl"
          animate={{
            y: [0, -35, 0],
            x: [0, 30, 0],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container-lg">
        <div className="grid lg-grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            className="text-center lg-text-left"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Smart Healthcare for Pregnancy & ENT Care
            </motion.h1>
            
            <motion.p
              className="text-xl text-gray-200 mb-8 max-w-2xl leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Advanced AI-powered healthcare system providing personalized care plans, 24/7 chatbot support, 
              and secure patient data management for pregnancy and ENT patients.
            </motion.p>

            <motion.div
              className="flex flex-col gap-4 items-center lg-text-left mb-12"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <button className="btn btn-primary">
                Get Started Today
                <ArrowRightIcon className="h-6 w-6 transition-transform duration-200" style={{marginLeft: '0.5rem'}} />
              </button>
              
              <button className="btn btn-secondary">
                For Healthcare Providers
              </button>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="flex flex-col sm:flex-row gap-8 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-2">5K+</div>
                <div className="text-gray-300">Patients Served</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-2">24/7</div>
                <div className="text-gray-300">AI Chatbot</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-2">98%</div>
                <div className="text-gray-300">Data Security</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Side - Person with Floating UI Elements */}
          <motion.div
            className="relative flex justify-center items-center"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {/* Main Circle Background */}
            <div className="relative w-80 h-80 lg:w-96 lg:h-96">
              {/* Large background circle */}
              <div className="absolute inset-0 bg-gradient-to-br from-pink-400/20 to-purple-400/20 rounded-full backdrop-blur-sm border border-white/20"></div>
              
              {/* Person Image Placeholder */}
              <div className="absolute inset-8 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center relative">
                  {/* Modern geometric pattern instead of emoji */}
                  <div className="relative w-24 h-24">
                    <div className="absolute inset-0 bg-white/20 rounded-full"></div>
                    <div className="absolute top-2 left-2 w-8 h-8 bg-white/30 rounded-full"></div>
                    <div className="absolute bottom-3 right-3 w-6 h-6 bg-white/25 rounded-full"></div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 border-2 border-white/40 rounded-full flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating UI Card 1 - Health Metrics */}
              <motion.div
                className="absolute card glass p-3 shadow-lg"
                style={{top: '-0.5rem', left: '-1.5rem', background: 'rgba(255, 255, 255, 0.95)'}}
                animate={{ 
                  y: [0, -12, 0],
                  rotate: [0, 1, 0]
                }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                    <HeartIcon className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-gray-800">AI Analysis</div>
                    <div className="text-xs text-gray-600">Real-time</div>
                  </div>
                </div>
              </motion.div>

              {/* Floating UI Card 2 - Progress Chart */}
              <motion.div
                className="absolute top-12 -right-8 bg-white/95 backdrop-blur-sm rounded-xl p-3 shadow-lg border border-white/30"
                animate={{ 
                  y: [0, 15, 0],
                  rotate: [0, -1, 0]
                }}
                transition={{ 
                  duration: 5, 
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1
                }}
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-teal-500 rounded-lg flex items-center justify-center">
                    <ChartBarIcon className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-gray-800">Care Plan</div>
                    <div className="flex items-center gap-1">
                      <div className="w-6 h-1 bg-green-500 rounded-full"></div>
                      <div className="w-3 h-1 bg-gray-300 rounded-full"></div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Floating UI Card 3 - Community */}
              <motion.div
                className="absolute -bottom-6 -left-3 bg-white/95 backdrop-blur-sm rounded-xl p-3 shadow-lg border border-white/30"
                animate={{ 
                  y: [0, -8, 0],
                  rotate: [0, 0.5, 0]
                }}
                transition={{ 
                  duration: 6, 
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 2
                }}
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-red-500 rounded-lg flex items-center justify-center">
                    <UserGroupIcon className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-gray-800">Doctors</div>
                    <div className="text-xs text-gray-600">500+ Specialists</div>
                  </div>
                </div>
              </motion.div>

              {/* Floating UI Card 4 - Wellness Plan */}
              <motion.div
                className="absolute bottom-16 -right-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-3 shadow-lg"
                animate={{ 
                  y: [0, 12, 0],
                  rotate: [0, -0.5, 0]
                }}
                transition={{ 
                  duration: 4.5, 
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5
                }}
              >
                <div className="text-white">
                  <div className="text-xs font-semibold mb-2">AI Chatbot</div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-white/20 rounded-md"></div>
                    <div className="flex-1">
                      <div className="w-full h-0.5 bg-white/30 rounded-full mb-1"></div>
                      <div className="w-2/3 h-0.5 bg-white/30 rounded-full"></div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Small floating icons */}
              <motion.div
                className="absolute top-6 right-3 w-6 h-6 bg-white/15 backdrop-blur-sm rounded-full flex items-center justify-center"
                animate={{ 
                  scale: [1, 1.1, 1],
                  rotate: [0, 180, 360]
                }}
                transition={{ 
                  duration: 8, 
                  repeat: Infinity,
                  ease: "linear"
                }}
              >
                <div className="w-2.5 h-2.5 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full"></div>
              </motion.div>

              <motion.div
                className="absolute bottom-10 left-6 w-5 h-5 bg-white/15 backdrop-blur-sm rounded-full flex items-center justify-center"
                animate={{ 
                  scale: [1, 1.2, 1],
                  y: [0, -8, 0]
                }}
                transition={{ 
                  duration: 3, 
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1
                }}
              >
                <div className="w-2 h-2 bg-gradient-to-r from-green-400 to-blue-400 rounded-full"></div>
              </motion.div>

              {/* Additional modern floating elements */}
              <motion.div
                className="absolute top-1/3 right-1 w-4 h-4 bg-white/10 rounded-full"
                animate={{ 
                  scale: [1, 1.15, 1],
                  opacity: [0.3, 0.7, 0.3]
                }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 2
                }}
              />

              <motion.div
                className="absolute bottom-1/3 left-2 w-3 h-3 bg-gradient-to-r from-purple-300 to-pink-300 rounded-full opacity-40"
                animate={{ 
                  scale: [1, 1.3, 1],
                  x: [0, 5, 0]
                }}
                transition={{ 
                  duration: 5, 
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 3
                }}
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2"></div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
