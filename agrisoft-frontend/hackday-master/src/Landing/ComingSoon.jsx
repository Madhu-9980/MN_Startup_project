import React from 'react';
import { ArrowLeft, Clock, Sparkles, Rocket, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ComingSoon = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
            {/* Animated Background Elements */}
            <div className="absolute inset-0">
                <div className="absolute top-20 left-10 w-20 h-20 bg-blue-500/10 rounded-full blur-xl animate-pulse"></div>
                <div className="absolute top-40 right-20 w-32 h-32 bg-purple-500/10 rounded-full blur-xl animate-pulse delay-1000"></div>
                <div className="absolute bottom-40 left-20 w-24 h-24 bg-green-500/10 rounded-full blur-xl animate-pulse delay-2000"></div>
                <div className="absolute bottom-20 right-10 w-16 h-16 bg-pink-500/10 rounded-full blur-xl animate-pulse delay-500"></div>
            </div>

            {/* Header */}
            <div className="bg-white/5 backdrop-blur-lg border-b border-white/10 relative z-10">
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
                            <div className="relative">
                                <Clock className="w-8 h-8 text-blue-400" />
                                <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-ping"></div>
                            </div>
                            <h1 className="text-2xl font-bold text-white">Coming Soon</h1>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex items-center justify-center min-h-[calc(100vh-120px)] relative z-10">
                <div className="text-center px-4 max-w-4xl mx-auto">
                    {/* Large Icon with Animation */}
                    <div className="relative mb-12">
                        

                        {/* Glow effect */}
                        <div className="absolute inset-0 w-32 h-32 mx-auto bg-gradient-to-r from-blue-500/20 to-purple-600/20 rounded-full blur-xl animate-pulse"></div>
                    </div>

                    {/* Main Message */}
                    <div className="space-y-6">
                        <h1 className="text-6xl md:text-7xl font-bold text-white mb-6">
                            Coming
                            <span className="block bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                                Soon
                            </span>
                        </h1>
                        
                        <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
                            We're working hard to bring you something amazing. 
                            Stay tuned for exciting updates!
                        </p>

                        <div className="flex items-center justify-center gap-4 text-gray-400 mt-8">
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                                <span className="text-sm">In Development</span>
                            </div>
                            <div className="w-1 h-1 bg-gray-500 rounded-full"></div>
                            <div className="flex items-center gap-2">
                                <Clock className="w-4 h-4" />
                                <span className="text-sm">Launching Soon</span>
                            </div>
                        </div>
                    </div>

                    {/* Progress Indicator */}
                    <div className="mt-16 max-w-md mx-auto">
                        <div className="bg-white/10 rounded-full p-1 backdrop-blur-lg">
                            <div className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full w-3/4 animate-pulse"></div>
                        </div>
                        <p className="text-gray-400 text-sm mt-3">75% Complete</p>
                    </div>

                    {/* Features Preview */}
                    <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
                        {[
                            { icon: Sparkles, title: "New Features", desc: "Enhanced functionality" },
                            { icon: Rocket, title: "Better Performance", desc: "Lightning fast experience" },
                            { icon: Star, title: "Modern Design", desc: "Beautiful interface" }
                        ].map((feature, index) => (
                            <div key={index} className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300 hover:scale-105">
                                <feature.icon className="w-8 h-8 text-blue-400 mx-auto mb-4" />
                                <h3 className="text-white font-semibold mb-2">{feature.title}</h3>
                                <p className="text-gray-400 text-sm">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ComingSoon;