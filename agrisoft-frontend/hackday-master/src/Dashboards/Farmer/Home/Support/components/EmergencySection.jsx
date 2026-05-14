import React from 'react';
import { motion } from 'framer-motion';
import { Phone, MessageCircle, Stethoscope } from 'lucide-react';
import { useTranslations } from '../../../../../utils/translations';

const EmergencySection = () => {
  const t = useTranslations();
  
  const contacts = [
    {
      title: t.veterinaryEmergency,
      description: t.animalHealthcareSupport,
      email: 'vet@farmhelp.com',
      phone: '+1 800-123-4567',
      icon: <Stethoscope className="w-6 h-6" />,
    },
    {
      title: t.diseaseControl,
      description: t.livestockDiseasePrevention,
      email: 'disease@farmhelp.com',
      phone: '+1 800-456-7890',
      icon: <Phone className="w-6 h-6" />,
    },
    {
      title: t.animalWelfare,
      description: t.immediateAnimalCareSupport,
      email: 'welfare@farmhelp.com',
      phone: '+1 800-999-9999',
      icon: <MessageCircle className="w-6 h-6" />,
    },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const item = {
    hidden: { opacity: 0, scale: 0.8 },
    show: { opacity: 1, scale: 1 }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-red-50 rounded-2xl p-4 sm:p-6 mb-8 sm:mb-12 border-l-4 border-red-400"
      >
        <div className="flex items-start space-x-3 sm:space-x-4">
          <div className="flex-shrink-0 bg-red-100 rounded-full p-2 sm:p-3">
            <Stethoscope className="w-5 h-5 sm:w-6 sm:h-6 text-red-600" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-base sm:text-lg font-semibold text-red-800">
              {t.emergencyVeterinarySupport}
            </h3>
            <p className="mt-1 text-sm sm:text-base text-red-600">
              {t.emergencyVetSupportDesc}
            </p>
          </div>
        </div>
      </motion.div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid gap-4 sm:gap-6 lg:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
      >
        {contacts.map((contact, index) => (
          <motion.div
            key={index}
            variants={item}
            className="relative overflow-hidden bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-400 to-emerald-500" />
            <div className="p-4 sm:p-6 lg:p-8">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-4 sm:mb-6">
                {contact.icon}
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2 leading-tight">
                {contact.title}
              </h3>
              <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4">
                {contact.description}
              </p>
              <div className="space-y-2 sm:space-y-3">
                <a 
                  href={`tel:${contact.phone}`}
                  className="flex items-center text-gray-600 hover:text-green-600 transition-colors text-sm sm:text-base"
                >
                  <Phone className="w-3 h-3 sm:w-4 sm:h-4 mr-2 flex-shrink-0" />
                  <span className="break-all">{contact.phone}</span>
                </a>
                <a 
                  href={`mailto:${contact.email}`}
                  className="flex items-center text-gray-600 hover:text-green-600 transition-colors text-sm sm:text-base"
                >
                  <MessageCircle className="w-3 h-3 sm:w-4 sm:h-4 mr-2 flex-shrink-0" />
                  <span className="break-all">{contact.email}</span>
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 bg-green-600 text-white rounded-full p-3 sm:p-4 shadow-lg hover:bg-green-700 transition-colors z-50"
      >
        <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" />
      </motion.button>
    </div>
  );
};

export default EmergencySection;