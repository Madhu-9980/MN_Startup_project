import React, { useState } from 'react';
import { ArrowLeft, FileText, Send, AlertTriangle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Report = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: '',
        description: ''
    });
    const [isLoading, setIsLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [messageType, setMessageType] = useState(''); // 'success' or 'error'

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setMessage('');

        try {
            const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/reports/submit`, {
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
                setFormData({ email: '', description: '' });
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
                            <FileText className="w-8 h-8 text-red-400" />
                            <h1 className="text-2xl font-bold text-white">Submit Report</h1>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-4xl mx-auto px-4 py-12">
                {/* Info Section */}
                <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-6 mb-8">
                    <div className="flex items-start gap-4">
                        <AlertTriangle className="w-6 h-6 text-amber-400 mt-1 flex-shrink-0" />
                        <div>
                            <h3 className="text-lg font-semibold text-amber-400 mb-2">Before submitting a report</h3>
                            <ul className="text-amber-200 space-y-1 text-sm">
                                <li>• Please provide as much detail as possible about the issue</li>
                                <li>• Include steps to reproduce the problem if applicable</li>
                                <li>• Our team will review your report and respond within 24-48 hours</li>
                                <li>• You'll receive updates via the email address you provide</li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Report Form */}
                <div className="bg-white/5 backdrop-blur-lg rounded-3xl p-8 border border-white/10">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold text-white mb-4">
                            Report an Issue
                        </h2>
                        <p className="text-gray-300 max-w-2xl mx-auto">
                            Help us improve by reporting bugs, technical issues, or problems you've encountered.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Email Field */}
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

                        {/* Description Field */}
                        <div>
                            <label htmlFor="description" className="block text-white font-medium mb-3">
                                Issue Description <span className="text-red-400">*</span>
                            </label>
                            <textarea
                                id="description"
                                name="description"
                                value={formData.description}
                                onChange={handleInputChange}
                                placeholder="Please describe the issue in detail. Include what you were trying to do, what happened, and any error messages you saw..."
                                rows={8}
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
                                disabled={isLoading || !formData.email.trim() || !formData.description.trim()}
                                className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 disabled:from-gray-600 disabled:to-gray-700 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 flex items-center justify-center gap-3 disabled:cursor-not-allowed"
                            >
                                {isLoading ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                        Submitting Report...
                                    </>
                                ) : (
                                    <>
                                        <Send className="w-5 h-5" />
                                        Submit Report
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

                {/* Additional Info */}
                <div className="mt-12 text-center">
                    <p className="text-gray-400">
                        For urgent issues, you can also contact us directly at{' '}
                        <a href="mailto:support@farmvet-connect.com" className="text-blue-400 hover:text-blue-300 transition-colors">
                            support@farmvet-connect.com
                        </a>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Report;