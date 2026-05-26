import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Car, Lock, User, CheckCircle2, ChevronRight, Shield, CreditCard, LayoutDashboard } from 'lucide-react';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const { login, loading } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const result = await login(username, password);
        if (result.success) {
            toast.success('Login successful!');
            navigate('/');
        } else {
            toast.error(result.message);
        }
    };

    const pipelineSteps = [
        { 
            phase: '01', 
            title: 'Secure Staff Login', 
            desc: 'Protects system data with secure usernames, passwords, and password recovery.', 
            badge: 'Security',
            icon: Shield,
            color: 'from-emerald-500/10 to-emerald-500/2 hover:border-emerald-500/30 text-emerald-400 border-white/5'
        },
        { 
            phase: '02', 
            title: 'Car Registry & History', 
            desc: 'Registers cars using Rwandan phone standards and tracks their complete repair history.', 
            badge: 'Registry',
            icon: Car,
            color: 'from-teal-500/10 to-teal-500/2 hover:border-teal-500/30 text-teal-400 border-white/5'
        },
        { 
            phase: '03', 
            title: 'Payments & Unpaid Debts', 
            desc: 'Tracks paid, partially paid, and unpaid bills to show exactly how much money customers owe.', 
            badge: 'Finance',
            icon: CreditCard,
            color: 'from-cyan-500/10 to-cyan-500/2 hover:border-cyan-500/30 text-cyan-400 border-white/5'
        },
        { 
            phase: '04', 
            title: 'Live Dashboard Analytics', 
            desc: 'Displays real-time charts of collected cash, outstanding debts, and recent garage operations.', 
            badge: 'Analytics',
            icon: LayoutDashboard,
            color: 'from-blue-500/10 to-blue-500/2 hover:border-blue-500/30 text-blue-400 border-white/5'
        }
    ];

    return (
        <div className="min-h-screen bg-obsidian-950 flex items-center justify-center p-6 lg:p-16 relative overflow-hidden font-sans">
            
            {/* Tech Dotted Grid Overlay Background */}
            <div className="absolute inset-0 bg-[radial-gradient(rgba(16,185,129,0.03)_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>

            {/* Glowing Aura Spheres matching theme */}
            <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none animate-pulse-slow"></div>
            <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none animate-pulse-slow" style={{ animationDelay: '2s' }}></div>

            {/* Main Interactive Deck */}
            <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 relative z-10 items-center">
                
                {/* Left Column: Unique Vertical Pipeline Flow */}
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="lg:col-span-7 flex flex-col justify-center text-left hidden lg:flex space-y-8"
                >
                    <div>
                        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-black tracking-wider uppercase mb-4 shadow-[0_0_15px_rgba(16,185,129,0.1)]">
                            Core System Functions
                        </span>
                        <h1 className="text-5xl font-black tracking-tight leading-[1.1] text-white">
                            SmartPark <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 drop-shadow-sm">Car Repair</span> <br />
                            Management System
                        </h1>
                        <p className="text-gray-400 mt-4 text-base leading-relaxed max-w-xl">
                            A simple, secure platform to register vehicles, manage repair services, track customer payments, and monitor outstanding balances in real-time.
                        </p>
                    </div>

                    {/* Vertical Pipeline Elements with custom timeline line glow */}
                    <div className="relative border-l border-white/10 ml-3 pl-8 space-y-6">
                        <div className="absolute top-0 bottom-0 left-0 w-[1px] bg-gradient-to-b from-emerald-500 via-cyan-500 to-transparent"></div>
                        
                        {pipelineSteps.map((step, idx) => (
                            <motion.div 
                                key={step.phase}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.15 }}
                                className="relative group"
                            >
                                {/* Glowing Pipeline Node */}
                                <div className="absolute -left-[41px] top-1.5 w-6 h-6 rounded-full bg-obsidian-950 border border-white/15 flex items-center justify-center group-hover:border-emerald-400 transition-colors shadow-md">
                                    <div className="w-2 h-2 rounded-full bg-emerald-400 group-hover:bg-cyan-400 animate-pulse transition-colors"></div>
                                </div>

                                <div className={`p-5 rounded-2xl bg-gradient-to-br ${step.color} border backdrop-blur-md flex items-center gap-4 transition-all duration-300 group-hover:translate-x-3 group-hover:shadow-[0_4px_25px_-5px_rgba(16,185,129,0.1)]`}>
                                    <span className="text-lg font-black opacity-30 text-white font-mono">{step.phase}</span>
                                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/80 group-hover:text-emerald-400 group-hover:bg-emerald-500/10 transition-colors border border-white/5">
                                        <step.icon size={20} />
                                    </div>
                                    <div className="space-y-1 flex-1">
                                        <div className="flex items-center gap-2">
                                            <h4 className="font-bold text-white text-sm group-hover:text-emerald-300 transition-colors">{step.title}</h4>
                                            <span className="text-[9px] px-2 py-0.5 rounded-full bg-white/5 text-gray-400 font-semibold uppercase tracking-wider">{step.badge}</span>
                                        </div>
                                        <p className="text-xs text-gray-400 leading-relaxed">{step.desc}</p>
                                    </div>
                                    <ChevronRight size={16} className="text-gray-600 opacity-0 group-hover:opacity-100 group-hover:text-emerald-400 transition-all duration-300" />
                                </div>
                            </motion.div>
                        ))}
                    </div>

                </motion.div>

                {/* Right Column: High-End Emerald Glass Login Card */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6 }}
                    className="lg:col-span-5 w-full flex justify-center"
                >
                    <div className="glass-card w-full max-w-md p-8 relative border border-white/10 before:absolute before:inset-0 before:-z-10 before:bg-gradient-to-b before:from-emerald-500/10 before:to-transparent before:rounded-3xl before:opacity-30 shadow-[0_0_50px_-12px_rgba(16,185,129,0.25)] hover:shadow-[0_0_60px_-10px_rgba(16,185,129,0.35)] transition-all duration-500">
                        
                        <div className="text-center mb-8">
                            <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-cyan-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-emerald-500/20 relative group overflow-hidden border border-white/10">
                                <div className="absolute inset-0 bg-white/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                <Car size={32} className="text-white" />
                            </div>
                            <h2 className="text-3xl font-extrabold text-white tracking-tight">
                                SmartPark CRPMS
                            </h2>
                            <p className="text-gray-400 mt-2 text-xs">Enter your authorization credentials</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Username</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <User size={16} className="text-gray-500" />
                                    </div>
                                    <input
                                        type="text"
                                        value={username}
                                        onChange={(e) => setUsername(e.target.value)}
                                        className="input-field pl-10 border-white/10 focus:border-emerald-500/50 focus:shadow-[0_0_15px_-3px_rgba(16,185,129,0.3)] bg-white/[0.02]"
                                        placeholder="Username"
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Password</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Lock size={16} className="text-gray-500" />
                                    </div>
                                    <input
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="input-field pl-10 border-white/10 focus:border-emerald-500/50 focus:shadow-[0_0_15px_-3px_rgba(16,185,129,0.3)] bg-white/[0.02]"
                                        placeholder="Password"
                                        required
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full py-3.5 bg-gradient-to-r from-emerald-500 to-cyan-600 hover:from-emerald-400 hover:to-cyan-500 text-white font-bold rounded-xl shadow-lg shadow-emerald-500/10 hover:shadow-emerald-500/25 transition-all duration-300 flex justify-center items-center gap-2 group border-none relative overflow-hidden"
                            >
                                {loading ? (
                                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                ) : (
                                    <>
                                        Login <ChevronRight size={18} className="group-hover:translate-x-1.5 transition-transform" />
                                    </>
                                )}
                            </button>
                            
                            <div className="flex justify-between mt-6 text-xs border-t border-white/5 pt-4">
                                <Link to="/forgot-password" className="text-gray-400 hover:text-emerald-400 transition-colors">
                                    Forgot Password?
                                </Link>
                                <Link to="/register" className="text-emerald-400 hover:text-emerald-300 font-bold transition-colors">
                                    Create Account
                                </Link>
                            </div>
                        </form>
                    </div>
                </motion.div>

            </div>
        </div>
    );
};

export default Login;
