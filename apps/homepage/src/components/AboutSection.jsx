import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  UserGroupIcon, 
  ChartBarIcon, 
  HeartIcon, 
  ShieldCheckIcon 
} from '@heroicons/react/24/outline';

const AboutSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const features = [
    {
      icon: HeartIcon,
      title: 'AI-Powered Care',
      description: 'Advanced AI algorithms provide personalized care plans for pregnancy and ENT patients.',
    },
    {
      icon: ChartBarIcon,
      title: '24/7 Chatbot Support',
      description: 'Intelligent chatbot available round-the-clock to answer patient queries and provide guidance.',
    },
    {
      icon: UserGroupIcon,
      title: 'Doctor-Patient Bridge',
      description: 'Seamless connection between patients, healthcare providers, and hospitals for coordinated care.',
    },
    {
      icon: ShieldCheckIcon,
      title: 'Secure Data Management',
      description: 'Enterprise-grade security ensuring patient data privacy and compliance with healthcare standards.',
    },
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container-lg">
        {/* Header */}
        <motion.div
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Smart Healthcare System for Specialized Care
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Path2Wellness is an advanced AI-powered healthcare system designed specifically for 
            pregnancy and ENT patient care. Our platform provides personalized care plans, 24/7 AI chatbot support, 
            and secure patient data management, bridging the gap between patients, doctors, and hospitals.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md-grid-cols-2 lg-grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="card p-6"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="w-12 h-12 bg-gradient-card rounded-lg flex items-center justify-center mb-4">
                <feature.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Mission Statement */}
        <motion.div
          className="bg-white rounded-2xl p-8 lg:p-12 shadow-lg"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">
                Our Mission
              </h3>
              <p className="text-lg text-gray-600 mb-6">
                Our mission is to make quality healthcare and wellness guidance accessible 
                to everyone, regardless of their starting point or background. We believe 
                that everyone deserves a clear path to better health.
              </p>
              <p className="text-lg text-gray-600">
                Through innovative technology, evidence-based approaches, and compassionate 
                care, we are transforming how people approach their health and wellness journey.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              <motion.div
                className="text-center p-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                <div className="text-3xl font-bold text-blue-600 mb-2">50K+</div>
                <div className="text-gray-600">Lives Improved</div>
              </motion.div>
              
              <motion.div
                className="text-center p-6 bg-gradient-to-br from-green-50 to-blue-50 rounded-xl"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                <div className="text-3xl font-bold text-green-600 mb-2">95%</div>
                <div className="text-gray-600">Success Rate</div>
              </motion.div>
              
              <motion.div
                className="text-center p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                <div className="text-3xl font-bold text-purple-600 mb-2">200+</div>
                <div className="text-gray-600">Expert Partners</div>
              </motion.div>
              
              <motion.div
                className="text-center p-6 bg-gradient-to-br from-pink-50 to-red-50 rounded-xl"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                <div className="text-3xl font-bold text-pink-600 mb-2">24/7</div>
                <div className="text-gray-600">Support Available</div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
