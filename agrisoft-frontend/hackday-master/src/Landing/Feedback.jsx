import React, { useState } from 'react';
import { ArrowLeft, MessageSquare, Send, Star, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Feedback = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        about: '',
        description: '',
        rating: 0
    });
    const [isLoading, setIsLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [messageType, setMessageType] = useState(''); // 'success' or 'error'

    const feedbackCategories = [
        'General Feedback',
        'Website Usability',
        'Feature Request',
        'Service Quality',
        'Performance Issues',
        'Mobile App',
        'Customer Support',
        'Other'
    ];

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleRatingClick = (rating) => {
        setFormData(prev => ({
            ...prev,
            rating
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setMessage('');

        try {
            const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/feedback/submit`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            const data = await response.json();
            
            if (response.ok) {
                setMessage(data.message);
                setMessageType('success');
                setFormData({ name: '', email: '', about: '', description: '', rating: 0 });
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

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
            {/* Header */}
            <div className="bg-white/5 backdrop-blur-lg border-b border-white/10">
                <div className="max-w-4xl mx-auto px-4 py-6">
                    <div className="flex items-center justify-between">
                        <button
                            onClick={() => navigate(-1)}
                            className="flex items-center gap-3 text-white hover:text-blue-400 transition-colors group"
                        >
                            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                            <span className="font-medium">Back</span>
                        </button>
                        
                        <div className="flex items-center gap-3">
                            <MessageSquare className="w-8 h-8 text-blue-400" />
                            <h1 className="text-2xl font-bold text-white">Share Feedback</h1>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-4xl mx-auto px-4 py-12">
                {/* Welcome Section */}
                <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 backdrop-blur-lg rounded-3xl p-8 border border-white/10 mb-8">
                    <div className="text-center">
                        <Heart className="w-12 h-12 text-pink-400 mx-auto mb-4" />
                        <h2 className="text-2xl font-bold text-white mb-3">
                            We Value Your Opinion
                        </h2>
                        <p className="text-gray-300 max-w-2xl mx-auto">
                            Your feedback helps us improve and create better experiences. Share your thoughts, suggestions, or let us know how we're doing!
                        </p>
                    </div>
                </div>

                {/* Feedback Form */}
                <div className="bg-white/5 backdrop-blur-lg rounded-3xl p-8 border border-white/10">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Name and Email Row */}
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="name" className="block text-white font-medium mb-3">
                                    Your Name <span className="text-red-400">*</span>
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    placeholder="Enter your full name"
                                    className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                    required
                                    disabled={isLoading}
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-white font-medium mb-3">
                                    Email Address <span className="text-red-400">*</span>
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    placeholder="Enter your email address"
                                    className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                    required
                                    disabled={isLoading}
                                />
                            </div>
                        </div>

                        {/* Feedback Category */}
                        <div>
                            <label htmlFor="about" className="block text-white font-medium mb-3">
                                Feedback Category <span className="text-red-400">*</span>
                            </label>
                            <select
                                id="about"
                                name="about"
                                value={formData.about}
                                onChange={handleInputChange}
                                className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all appearance-none"
                                required
                                disabled={isLoading}
                            >
                                <option value="" className="bg-slate-800">Select a category</option>
                                {feedbackCategories.map((category) => (
                                    <option key={category} value={category} className="bg-slate-800">
                                        {category}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Rating */}
                        <div>
                            <label className="block text-white font-medium mb-3">
                                Overall Rating (Optional)
                            </label>
                            <div className="flex items-center gap-2">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <button
                                        key={star}
                                        type="button"
                                        onClick={() => handleRatingClick(star)}
                                        disabled={isLoading}
                                        className="p-1 hover:scale-110 transition-transform disabled:cursor-not-allowed"
                                    >
                                        <Star
                                            className={`w-8 h-8 ${
                                                star <= formData.rating
                                                    ? 'text-yellow-400 fill-yellow-400'
                                                    : 'text-gray-400 hover:text-yellow-300'
                                            } transition-colors`}
                                        />
                                    </button>
                                ))}
                                {formData.rating > 0 && (
                                    <span className="ml-3 text-gray-300">
                                        {formData.rating} out of 5 stars
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Feedback Description */}
                        <div>
                            <label htmlFor="description" className="block text-white font-medium mb-3">
                                Your Feedback <span className="text-red-400">*</span>
                            </label>
                            <textarea
                                id="description"
                                name="description"
                                value={formData.description}
                                onChange={handleInputChange}
                                placeholder="Share your thoughts, suggestions, or experiences with us..."
                                rows={6}
                                className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                                required
                                disabled={isLoading}
                                maxLength={1000}
                            />
                            <div className="mt-2 text-right text-sm text-gray-400">
                                {formData.description.length}/1000 characters
                            </div>
                        </div>

                        {/* Submit Button */}
                        <div className="pt-4">
                            <button
                                type="submit"
                                disabled={isLoading || !formData.name.trim() || !formData.email.trim() || !formData.about || !formData.description.trim()}
                                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-gray-600 disabled:to-gray-700 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 flex items-center justify-center gap-3 disabled:cursor-not-allowed"
                            >
                                {isLoading ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                        Submitting Feedback...
                                    </>
                                ) : (
                                    <>
                                        <Send className="w-5 h-5" />
                                        Share Feedback
                                    </>
                                )}
                            </button>
                        </div>

                        {/* Message Display */}
                        {message && (
                            <div className={`p-4 rounded-xl border ${
                                messageType === 'success' 
                                    ? 'bg-green-500/20 text-green-300 border-green-500/30' 
                                    : 'bg-red-500/20 text-red-300 border-red-500/30'
                            }`}>
                                <p className="text-center">{message}</p>
                            </div>
                        )}
                    </form>
                </div>

                {/* Thank You Note */}
                <div className="mt-12 text-center">
                    <p className="text-gray-400">
                        Thank you for taking the time to share your feedback with us. Every comment helps us improve!
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Feedback;