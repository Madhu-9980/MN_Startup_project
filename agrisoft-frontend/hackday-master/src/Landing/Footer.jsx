import React, { useState } from 'react';
import { Facebook, Twitter, Linkedin, Instagram, Youtube, Send, Mail, Phone, X, Copy } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Footer = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [messageType, setMessageType] = useState(''); // 'success' or 'error'
    const [showContactPopup, setShowContactPopup] = useState(false);
    const [copiedText, setCopiedText] = useState('');

    const handleNewsletterSubmit = async (e) => {
        e.preventDefault();
        if (!email.trim()) {
            setMessage('Please enter your email address');
            setMessageType('error');
            return;
        }

        setIsLoading(true);
        setMessage('');

        try {
            const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/newsletter/subscribe`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email: email.trim() }),
            });

            const data = await response.json();
            
            if (response.ok) {
                setMessage(data.message);
                setMessageType('success');
                setEmail('');
            } else {
                setMessage(data.message || 'Something went wrong. Please try again.');
                setMessageType('error');
            }
        } catch (error) {
            setMessage('Network error. Please check your connection and try again.');
            setMessageType('error');
        } finally {
            setIsLoading(false);
            // Clear message after 5 seconds
            setTimeout(() => {
                setMessage('');
                setMessageType('');
            }, 5000);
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

    // Contact Popup Component
    const ContactPopup = () => {
        if (!showContactPopup) return null;

        return (
            <div 
                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                onClick={() => setShowContactPopup(false)}
            >
                <div 
                    className="bg-slate-800 rounded-2xl p-8 max-w-md w-full border border-slate-600 shadow-2xl"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Header */}
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <Mail className="w-6 h-6 text-blue-400" />
                            <h3 className="text-xl font-bold text-white">Contact Us</h3>
                        </div>
                        <button 
                            onClick={() => setShowContactPopup(false)}
                            className="text-gray-400 hover:text-white transition-colors p-1"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-4">
                        <div className="bg-slate-700/50 rounded-lg p-4">
                            <p className="text-gray-300 text-sm mb-2">Contact Person</p>
                            <p className="text-white font-semibold text-lg">A Raj Kumar</p>
                            <p className="text-blue-400 text-sm">Agrisoft Team</p>
                        </div>

                        <div className="bg-slate-700/50 rounded-lg p-4">
                            <div className="flex items-center justify-between mb-3">
                                <div>
                                    <p className="text-gray-300 text-sm mb-2">Email Address</p>
                                    <p className="text-white font-mono text-sm">ayilvarrajkumar@gmail.com</p>
                                </div>
                                <button
                                    onClick={() => handleCopyToClipboard('ayilvarrajkumar@gmail.com', 'email')}
                                    className="flex items-center gap-2 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm"
                                >
                                    <Copy className="w-4 h-4" />
                                    {copiedText === 'email' ? 'Copied!' : 'Copy'}
                                </button>
                            </div>
                        </div>

                        <div className="bg-slate-700/50 rounded-lg p-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-gray-300 text-sm mb-2">Phone Number</p>
                                    <p className="text-white font-mono text-sm">+91 6281589014</p>
                                </div>
                                <button
                                    onClick={() => handleCopyToClipboard('+91 6281589014', 'phone')}
                                    className="flex items-center gap-2 px-3 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors text-sm"
                                >
                                    <Copy className="w-4 h-4" />
                                    {copiedText === 'phone' ? 'Copied!' : 'Copy'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <footer className="bg-[#12182E] text-white py-12 sm:py-16">
            <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Newsletter and Resources Cards */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-16">
                    {/* Newsletter Card */}
                    <div className="bg-[#1E2A4A] rounded-2xl sm:rounded-[32px] p-6 sm:p-8 backdrop-blur-lg bg-opacity-50 shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] border border-[rgba(255,255,255,0.18)]">
                        <h3 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">Sign Up To Our Newsletter</h3>
                        <p className="text-gray-300 mb-6 sm:mb-8 text-sm sm:text-base">
                            Sign up to the newsletter and learn about new resources, new commits, new proposals, and more.
                        </p>
                        <form onSubmit={handleNewsletterSubmit} className="space-y-4">
                            <div className="relative w-full">
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full px-6 sm:px-8 py-3 sm:py-4 rounded-full bg-[#2A3B66] text-white border-0 focus:outline-none focus:ring-2 focus:ring-blue-500 pr-20 sm:pr-16 text-sm sm:text-base"
                                    disabled={isLoading}
                                />
                                <button 
                                    type="submit"
                                    disabled={isLoading}
                                    className="absolute inset-y-1 right-2 px-3 sm:px-4 py-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-full flex items-center gap-1 sm:gap-2 hover:opacity-90 transition-opacity disabled:opacity-50 text-xs sm:text-sm"
                                >
                                    <span className="hidden sm:inline">{isLoading ? 'Signing Up...' : 'Sign Up'}</span>
                                    <span className="sm:hidden">{isLoading ? '...' : 'Sign Up'}</span>
                                    <Send className="w-3 h-3 sm:w-4 sm:h-4" />
                                </button>
                            </div>
                            {message && (
                                <div className={`text-xs sm:text-sm px-3 sm:px-4 py-2 rounded-lg ${
                                    messageType === 'success' 
                                        ? 'bg-green-500/20 text-green-300 border border-green-500/30' 
                                        : 'bg-red-500/20 text-red-300 border border-red-500/30'
                                }`}>
                                    {message}
                                </div>
                            )}
                        </form>
                    </div>

                    {/* Resources Card */}
                    <div className="bg-[#1E2A4A] rounded-2xl sm:rounded-[32px] p-6 sm:p-8 backdrop-blur-lg bg-opacity-50 shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] border border-[rgba(255,255,255,0.18)]">
                        <h3 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">More Resources</h3>
                        <p className="text-gray-300 mb-6 sm:mb-8 text-sm sm:text-base">
                            More videos, more episodes. Discussions between industry leaders in both blockchain and technology, our team and community developers
                        </p>
                        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                            <a href="#" className="flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-[#2A3B66] rounded-full hover:bg-[#344780] transition-colors text-sm sm:text-base">
                                <Youtube className="w-4 h-4 sm:w-5 sm:h-5" />
                                <span>Youtube</span>
                            </a>
                            <a href="#" className="flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-[#2A3B66] rounded-full hover:bg-[#344780] transition-colors text-sm sm:text-base">
                                <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M13 12h7v1.5h-7V12zm0-2.5h7V11h-7V9.5zm0 5h7V16h-7v-1.5zM21 4H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H3V6h18v12z" />
                                </svg>
                                <span>Medium</span>
                            </a>
                        </div>
                    </div>
                </div>

                {/* Footer Links */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-12 mb-8 sm:mb-12">
                    {/* About Us - Attractive Card */}
                    <div className="md:col-span-1 lg:col-span-1">
                        <div className="bg-gradient-to-br from-blue-600/20 to-purple-600/20 backdrop-blur-lg rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-white/20 shadow-2xl hover:scale-105 transition-all duration-300">
                            <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                                About Us
                            </h3>
                            <p className="text-gray-300 mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base">
                                Empowering farmers through innovation, technology, and sustainable agricultural solutions for a better tomorrow.
                            </p>
                            <div className="flex space-x-3 sm:space-x-4">
                                <a 
                                    href="#" 
                                    className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-red-500 to-red-600 rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-lg hover:shadow-red-500/25"
                                >
                                    <Youtube className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                                </a>
                                <a 
                                    href="#" 
                                    className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-lg hover:shadow-blue-500/25"
                                >
                                    <Mail className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                                </a>
                                <a 
                                    href="#" 
                                    className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-pink-500 to-pink-600 rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-lg hover:shadow-pink-500/25"
                                >
                                    <Instagram className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                                </a>
                                <a 
                                    href="#" 
                                    className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-lg hover:shadow-blue-600/25"
                                >
                                    <Linkedin className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                                </a>
                            </div>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6">Support</h3>
                        <ul className="space-y-3 sm:space-y-4">
                            <li>
                                <button 
                                    onClick={() => navigate('/help-center')}
                                    className="text-gray-300 hover:text-white transition-colors text-left text-sm sm:text-base"
                                >
                                    Help Center
                                </button>
                            </li>
                            <li>
                                <button 
                                    onClick={() => navigate('/coming-soon')}
                                    className="text-gray-300 hover:text-white transition-colors text-left text-sm sm:text-base"
                                >
                                    Privacy Policy
                                </button>
                            </li>
                            <li>
                                <button 
                                    onClick={() => navigate('/coming-soon')}
                                    className="text-gray-300 hover:text-white transition-colors text-left text-sm sm:text-base"
                                >
                                    Terms of Service
                                </button>
                            </li>
                            <li>
                                <button 
                                    onClick={() => setShowContactPopup(true)}
                                    className="text-gray-300 hover:text-white transition-colors text-left text-sm sm:text-base"
                                >
                                    Contact Us
                                </button>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-[#2A3B66] pt-6 sm:pt-8 text-center text-gray-300">
                    <p className="text-sm sm:text-base">&copy; 2025 Agrisoft. All rights reserved.</p>
                </div>
            </div>

            {/* Contact Popup */}
            <ContactPopup />
        </footer>
    );
};

export default Footer;