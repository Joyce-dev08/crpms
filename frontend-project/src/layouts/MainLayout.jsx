import React, { useState } from 'react';
import { NavLink, useNavigate, Outlet } from 'react-router-dom';
import { 
    LayoutDashboard, 
    Car, 
    Settings, 
    ClipboardList, 
    CreditCard, 
    FileText, 
    LogOut,
    Menu,
    X
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

const MainLayout = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(true);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const navItems = [
        { name: 'Dashboard', path: '/', icon: LayoutDashboard },
        { name: 'Cars', path: '/cars', icon: Car },
        { name: 'Services', path: '/services', icon: Settings },
        { name: 'Records', path: '/records', icon: ClipboardList },
        { name: 'Payments', path: '/payments', icon: CreditCard },
        { name: 'Reports', path: '/reports', icon: FileText },
    ];

    return (
        <div className="flex h-screen bg-obsidian-900 text-white overflow-hidden">
            <motion.aside 
                initial={false}
                animate={{ width: isOpen ? 260 : 80 }}
                className="bg-obsidian-800 border-r border-white/5 flex flex-col transition-all duration-300"
            >
                <div className="p-6 flex items-center gap-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
                        <Car size={24} className="text-white" />
                    </div>
                    {isOpen && (
                        <motion.span 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400"
                        >
                            SmartPark
                        </motion.span>
                    )}
                </div>

                <nav className="flex-1 px-4 space-y-2 mt-4">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.name}
                            to={item.path}
                            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : 'text-gray-400'}`}
                        >
                            <item.icon size={20} />
                            {isOpen && <span>{item.name}</span>}
                        </NavLink>
                    ))}
                </nav>

                <div className="p-4 border-t border-white/5">
                    <button 
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-all duration-300"
                    >
                        <LogOut size={20} />
                        {isOpen && <span>Logout</span>}
                    </button>
                </div>
            </motion.aside>

            <main className="flex-1 flex flex-col overflow-hidden">
                <header className="h-16 border-b border-white/5 flex items-center justify-between px-8 bg-obsidian-800/50 backdrop-blur-sm">
                    <button onClick={() => setIsOpen(!isOpen)} className="p-2 hover:bg-white/5 rounded-lg transition-colors">
                        {isOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>

                    <div className="flex items-center gap-4">
                        <div className="text-right hidden sm:block">
                            <p className="text-sm font-medium">{user?.username}</p>
                            <p className="text-xs text-emerald-400 capitalize">{user?.role}</p>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden">
                            <img src={`https://ui-avatars.com/api/?name=${user?.username}&background=random`} alt="Avatar" />
                        </div>
                    </div>
                </header>

                <div className="flex-1 overflow-y-auto p-8 custom-scrollbar relative flex flex-col justify-between">
                    <div className="flex-1">
                        <Outlet />
                    </div>
                    
                    {/* Elegant Diamond Tech Footer */}
                    <footer className="border-t border-white/5 pt-6 mt-12 text-center text-xs text-gray-500 relative z-10 w-full">
                        <p className="font-medium text-gray-400">© 2026 SmartPark CRPMS. All rights reserved.</p>
                        <p className="mt-1 text-[10px] text-gray-600">Automated Garage Operations & Financial Ledger System</p>
                    </footer>
                </div>
            </main>
        </div>
    );
};

export default MainLayout;
