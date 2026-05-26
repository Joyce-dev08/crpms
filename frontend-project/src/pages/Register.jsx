import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Car, Lock, User, Shield } from 'lucide-react';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';

const Register = () => {
    const [formData, setFormData] = useState({
        username: '',
        password: '',
        role: 'user'
    });
    const { registerAccount, loading } = useAuth();
    const navigate = useNavigate();

    const validateUsername = (val) => {
        if (!val || val.length < 3) return { valid: false, message: 'Username must be at least 3 characters long.' };
        
        // 1. Reject more than 3 consecutive consonants (e.g. "hhgs")
        const consonants = /[bcdfghjklmnpqrstvwxyzBCDFGHJKLMNPQRSTVWXYZ]{4,}/;
        if (consonants.test(val)) return { valid: false, message: 'Username cannot contain consecutive random consonants.' };

        // 2. Enforce at least one vowel
        const hasVowels = /[aeiouyAEIOUY]/.test(val);
        if (!hasVowels) return { valid: false, message: 'Username must contain at least one vowel (e.g. a, e, i, o, u).' };

        // 3. Reject 3 repeating letters in a row (e.g. "aaa")
        const repeating = /(.)\1\1/;
        if (repeating.test(val)) return { valid: false, message: 'Username cannot contain consecutive repeating characters.' };

        // 4. Reject standard keyboard row mashing
        const mashPatterns = /(asdf|qwer|zxcv|sdfg|dfgh|fghj|ghjk|hjkl|jklm)/i;
        if (mashPatterns.test(val)) return { valid: false, message: 'Username cannot be a keyboard-mashed pattern.' };

        // 5. Only allow standard letters and numbers
        const allowedChars = /^[a-zA-Z0-9_\s-]+$/;
        if (!allowedChars.test(val)) return { valid: false, message: 'Username can only contain letters, numbers, spaces, underscores, or hyphens.' };

        return { valid: true };
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        const validation = validateUsername(formData.username);
        if (!validation.valid) {
            toast.error(validation.message);
            return;
        }

        const result = await registerAccount(formData);
        if (result.success) {
            toast.success('Registration successful!');
            navigate('/');
        } else {
            toast.error(result.message);
        }
    };

    return (
        <div className="min-h-screen bg-obsidian-900 flex items-center justify-center p-4 relative overflow-hidden">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px] animate-pulse-slow"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[100px] animate-pulse-slow" style={{ animationDelay: '2s' }}></div>

            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card w-full max-w-md relative z-10"
            >
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-emerald-500/20">
                        <Car size={32} className="text-white" />
                    </div>
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400">
                        Create Account
                    </h1>
                    <p className="text-gray-400 mt-2">Join SmartPark CRPMS</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Username</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <User size={18} className="text-gray-500" />
                            </div>
                            <input
                                type="text"
                                value={formData.username}
                                onChange={(e) => setFormData({...formData, username: e.target.value})}
                                className="input-field pl-10"
                                placeholder="Choose a username"
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Password</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Lock size={18} className="text-gray-500" />
                            </div>
                            <input
                                type="password"
                                value={formData.password}
                                onChange={(e) => setFormData({...formData, password: e.target.value})}
                                className="input-field pl-10"
                                placeholder="Create a password"
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Account Role</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Shield size={18} className="text-gray-500" />
                            </div>
                            <select
                                value={formData.role}
                                onChange={(e) => setFormData({...formData, role: e.target.value})}
                                className="input-field pl-10 bg-obsidian-800"
                                required
                            >
                                <option value="user">Standard User</option>
                                <option value="admin">Administrator</option>
                            </select>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full btn-primary flex justify-center py-3 mt-4"
                    >
                        {loading ? (
                            <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        ) : (
                            'Sign Up'
                        )}
                    </button>
                    
                    <div className="text-center mt-6">
                        <Link to="/login" className="text-sm text-emerald-400 hover:text-emerald-300 transition-colors">
                            Already have an account? Sign In
                        </Link>
                    </div>
                </form>
            </motion.div>
        </div>
    );
};

export default Register;
