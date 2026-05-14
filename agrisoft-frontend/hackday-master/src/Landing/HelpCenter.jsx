import React, { useState } from 'react';
import { ArrowLeft, FileText, MessageSquare, HelpCircle, Phone, Mail, Users, X, Copy } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const HelpCenter = () => {
    const navigate = useNavigate();
    const [showEmailPopup, setShowEmailPopup] = useState(false);
    const [showPhonePopup, setShowPhonePopup] = useState(false);
    const [copiedText, setCopiedText] = useState('');

    const helpCategories = [
        {
            id: 'report',
            title: 'Submit a Report',
            description: 'Report technical issues, bugs, or problems you encountered while using our platform.',
            icon: FileText,
            color: 'from-red-500 to-red-600',
            route: '/report'
        },
        {
            id: 'feedback',
            title: 'Give Feedback',
            description: 'Share your thoughts, suggestions, and feedback to help us improve our services.',
            icon: MessageSquare,
            color: 'from-blue-500 to-blue-600',
            route: '/feedback'
        },
        {
            id: 'faq',
            title: 'Frequently Asked Questions',
            description: 'Find quick answers to common questions about our platform and services.',
            icon: HelpCircle,
            color: 'from-green-500 to-green-600',
            route: '#'
        },
        {
            id: 'contact',
            title: 'Contact Support',
            description: 'Get direct help from our support team for urgent issues or personalized assistance.',
            icon: Phone,
            color: 'from-purple-500 to-purple-600',
            route: '#'
        },
        {
            id: 'community',
            title: 'Community Forum',
            description: 'Connect with other users, share experiences, and get help from the community.',
            icon: Users,
            color: 'from-orange-500 to-orange-600',
            route: '#'
        },
        {
            id: 'documentation',
            title: 'Documentation',
            description: 'Access comprehensive guides, tutorials, and documentation for all features.',
            icon: Mail,
            color: 'from-teal-500 to-teal-600',
            route: '#'
        }
    ];

    const handleCardClick = (route) => {
        if (route !== '#') {
            navigate(route);
        }
    };

    const handleCopyToClipboard = async (text, type) => {
        try {
            await navigator.clipboard.writeText(text);
            setCopiedText(type);
            setTimeout(() => setCopiedText(''), 2000);
        } catch (err) {
            console.error('Failed to copy text: ', err);
        }
    };

    const closePopups = () => {
        setShowEmailPopup(false);
        setShowPhonePopup(false);
    };

    // Contact Popup Component
    const ContactPopup = ({ isOpen, onClose, type, contact, name, copyText }) => {
        if (!isOpen) return null;

        return (
            <div 
                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                onClick={onClose}
            >
                <div 
                    className="bg-slate-800 rounded-2xl p-8 max-w-md w-full border border-slate-600 shadow-2xl"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Header */}
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            {type === 'email' ? (
                                <Mail className="w-6 h-6 text-blue-400" />
                            ) : (
                                <Phone className="w-6 h-6 text-green-400" />
                            )}
                            <h3 className="text-xl font-bold text-white">
                                {type === 'email' ? 'Email Support' : 'Phone Support'}
                            </h3>
                        </div>
                        <button 
                            onClick={onClose}
                            className="text-gray-400 hover:text-white transition-colors p-1"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-4">
                        <div className="bg-slate-700/50 rounded-lg p-4">
                            <p className="text-gray-300 text-sm mb-2">Contact Person</p>
                            <p className="text-white font-semibold text-lg">{name}</p>
                            <p className="text-blue-400 text-sm">Agrisoft Team</p>
                        </div>

                        <div className="bg-slate-700/50 rounded-lg p-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-gray-300 text-sm mb-2">
                                        {type === 'email' ? 'Email Address' : 'Phone Number'}
                                    </p>
                                    <p className="text-white font-mono text-lg">{contact}</p>
                                </div>
                                <button
                                    onClick={() => handleCopyToClipboard(contact, type)}
                                    className="flex items-center gap-2 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm"
                                >
                                    <Copy className="w-4 h-4" />
                                    {copiedText === type ? 'Copied!' : 'Copy'}
                                </button>
                            </div>
                        </div>


                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
            {/* Header */}
            <div className="bg-white/5 backdrop-blur-lg border-b border-white/10">
                <div className="max-w-6xl mx-auto px-4 py-6">
                    <div className="flex items-center justify-between">
                        <button
                            onClick={() => navigate(-1)}
                            className="flex items-center gap-3 text-white hover:text-blue-400 transition-colors group"
                        >
                            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                            <span className="font-medium">Back</span>
                        </button>
                        
                        <div className="flex items-center gap-3">
                            <HelpCircle className="w-8 h-8 text-blue-400" />
                            <h1 className="text-2xl font-bold text-white">Help Center</h1>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-6xl mx-auto px-4 py-12">
                {/* Welcome Section */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-white mb-4">
                        How can we help you today?
                    </h2>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                        Choose from the options below to get the assistance you need. Our team is here to support you every step of the way.
                    </p>
                </div>

                {/* Help Categories Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {helpCategories.map((category) => {
                        const IconComponent = category.icon;
                        return (
                            <div
                                key={category.id}
                                onClick={() => handleCardClick(category.route)}
                                className="group cursor-pointer h-full"
                            >
                                <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300 hover:scale-105 hover:bg-white/10 h-full flex flex-col">
                                    {/* Icon */}
                                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${category.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                                        <IconComponent className="w-7 h-7 text-white" />
                                    </div>
                                    
                                    {/* Content */}
                                    <h3 className="text-lg font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                                        {category.title}
                                    </h3>
                                    <p className="text-gray-300 leading-relaxed text-sm flex-grow">
                                        {category.description}
                                    </p>
                                    
                                    {/* Arrow indicator */}
                                    <div className="mt-4 flex items-center text-blue-400 group-hover:translate-x-2 transition-transform">
                                        <span className="text-sm font-medium">Learn more</span>
                                        <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Quick Contact Section */}
                <div className="mt-20 bg-gradient-to-r from-blue-600/20 to-purple-600/20 backdrop-blur-lg rounded-3xl p-8 border border-white/10">
                    <div className="text-center">
                        <h3 className="text-2xl font-bold text-white mb-4">
                            Still need help?
                        </h3>
                        <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
                            If you couldn't find what you're looking for, don't hesitate to reach out to our support team directly.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button 
                                onClick={() => setShowEmailPopup(true)}
                                className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-medium transition-colors flex items-center gap-2 justify-center"
                            >
                                <Mail className="w-5 h-5" />
                                Email Support
                            </button>
                            <button 
                                onClick={() => setShowPhonePopup(true)}
                                className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white rounded-full font-medium transition-colors border border-white/20 flex items-center gap-2 justify-center"
                            >
                                <Phone className="w-5 h-5" />
                                Call Us
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Contact Popups */}
            <ContactPopup 
                isOpen={showEmailPopup}
                onClose={closePopups}
                type="email"
                contact="ayilvarrajkumar@gmail.com"
                name="A Raj Kumar"
                copyText="ayilvarrajkumar@gmail.com"
            />
            
            <ContactPopup 
                isOpen={showPhonePopup}
                onClose={closePopups}
                type="phone"
                contact="+91 6281589014"
                name="A Raj Kumar"
                copyText="+91 6281589014"
            />
        </div>
    );
};

export default HelpCenter;