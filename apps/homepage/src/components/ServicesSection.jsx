import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  ClipboardDocumentCheckIcon,
  UserIcon,
  BeakerIcon,
  HeartIcon,
  CpuChipIcon,
  ShieldCheckIcon,
} from '@heroicons/react/24/outline';

const ServicesSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const services = [
    {
      icon: HeartIcon,
      title: 'Pregnancy Care Management',
      description: 'Comprehensive prenatal care with AI-powered monitoring and personalized care plans.',
      color: 'from-blue-500 to-purple-600',
    },
    {
      icon: ChatBubbleLeftRightIcon,
      title: 'ENT Specialist Consultations',
      description: 'Expert ear, nose, and throat care with advanced diagnostic and treatment options.',
      color: 'from-green-500 to-teal-500',
    },
    {
      icon: UserGroupIcon,
      title: '24/7 AI Health Assistant',
      description: 'Intelligent chatbot providing instant medical advice for pregnancy and ENT concerns.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: ChartBarIcon,
      title: 'Patient Progress Tracking',
      description: 'Real-time monitoring of patient health metrics and treatment progress.',
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: ClockIcon,
      title: 'Doctor-Hospital Integration',
      description: 'Seamless coordination between healthcare providers for comprehensive patient care.',
      color: 'from-indigo-500 to-blue-500',
    },
    {
      icon: ShieldCheckIcon,
      title: 'Secure Data Management',
      description: 'HIPAA-compliant patient data storage with advanced security and privacy protection.',
      color: 'from-teal-500 to-green-500',
    },
  ];

  return (
    <section id="services" className="py-20 bg-white">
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
            Specialized Healthcare Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Advanced AI-powered services specifically designed for pregnancy care and ENT treatments, 
            providing comprehensive support throughout your healthcare journey.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md-grid-cols-2 lg-grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="card p-8 border border-gray-100 relative"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              {/* Icon */}
              <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className="h-8 w-8 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-gray-900 mb-4 group-hover:text-gray-700 transition-colors duration-300">
                {service.title}
              </h3>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                {service.description}
              </p>

              {/* Learn More Link */}
              <div className="flex items-center text-sm font-medium text-gray-500 group-hover:text-blue-600 transition-colors duration-300">
                <span>Learn More</span>
                <svg
                  className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>

              {/* Hover Effect Background */}
              <div className={`absolute inset-0 bg-gradient-to-r ${service.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300`}></div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 lg:p-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Experience Advanced Healthcare Technology
            </h3>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Join healthcare providers and patients who trust our AI-powered system for 
              pregnancy and ENT care management with secure, reliable, and intelligent solutions.
            </p>
            <div className="flex flex-col gap-4 items-center">
              <button className="btn btn-primary text-lg">
                Request Demo
              </button>
              <button className="btn border-2 border-gray-300 text-gray-700 bg-white">
                For Healthcare Providers
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
