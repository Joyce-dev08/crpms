import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AlertOctagon, ArrowLeft, Car } from 'lucide-react';

const NotFound = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-obsidian-950 flex items-center justify-center p-6 relative overflow-hidden font-sans">
            
            {/* Tech Dotted Grid Overlay Background matching system style */}
            <div className="absolute inset-0 bg-[radial-gradient(rgba(16,185,129,0.03)_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>

            {/* Background Glow Effects matching signature theme */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-[100px] animate-pulse-slow"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-[100px] animate-pulse-slow" style={{ animationDelay: '2s' }}></div>

            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="glass-card max-w-md w-full p-8 text-center border border-white/10 relative z-10 before:absolute before:inset-0 before:-z-10 before:bg-gradient-to-b before:from-emerald-500/10 before:to-transparent before:rounded-3xl before:opacity-20 shadow-[0_0_50px_-12px_rgba(16,185,129,0.2)]"
            >
                {/* Holographic Warning Icon */}
                <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-cyan-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-emerald-500/20 relative group border border-white/10">
                    <div className="absolute inset-0 bg-white/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <AlertOctagon size={40} className="text-white animate-bounce-slow" />
                </div>

                <h1 className="text-6xl font-black text-white tracking-tight mb-2">404</h1>
                <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400 mb-4">
                    Page Out of Bounds
                </h2>
                
                <p className="text-gray-400 text-sm leading-relaxed mb-8">
                    The requested route is outside the active CRPMS directory. It may have been relocated or entered incorrectly.
                </p>

                {/* Back Button matching system primary standard */}
                <button
                    onClick={() => navigate('/')}
                    className="w-full py-3.5 bg-gradient-to-r from-emerald-500 to-cyan-600 hover:from-emerald-400 hover:to-cyan-500 text-white font-bold rounded-xl shadow-lg shadow-emerald-500/10 hover:shadow-emerald-500/25 transition-all duration-300 flex justify-center items-center gap-2 group border-none relative overflow-hidden"
                >
                    <ArrowLeft size={18} className="group-hover:-translate-x-1.5 transition-transform" />
                    Return to Command Center
                </button>

                <div className="flex items-center justify-center gap-2 text-[10px] text-gray-600 font-mono mt-8">
                    <Car size={12} />
                    <span>CRPMS SYSTEM • ERROR LOGGED</span>
                </div>
            </motion.div>
        </div>
    );
};

export default NotFound;
