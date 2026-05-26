import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Car, Settings, ClipboardList, DollarSign, Activity, ArrowUpRight, TrendingUp, AlertTriangle } from 'lucide-react';
import api from '../services/api';

const Dashboard = () => {
    const [stats, setStats] = useState({
        cars: 0,
        services: 0,
        records: 0,
        revenue: 0,
        totalCost: 0,
        outstanding: 0,
        collectionRate: 0
    });
    const [recentRecords, setRecentRecords] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const [carsRes, servicesRes, recordsRes] = await Promise.all([
                    api.get('/cars'),
                    api.get('/services'),
                    api.get('/records')
                ]);

                const records = recordsRes.data;
                const totalCollected = records.reduce((acc, curr) => acc + (curr.amountPaid || 0), 0);
                const totalPlannedCost = records.reduce((acc, curr) => acc + (curr.cost || curr.serviceId?.servicePrice || 0), 0);
                const totalOutstanding = Math.max(0, totalPlannedCost - totalCollected);
                const rate = totalPlannedCost > 0 ? Math.round((totalCollected / totalPlannedCost) * 100) : 0;

                setStats({
                    cars: carsRes.data.length,
                    services: servicesRes.data.length,
                    records: records.length,
                    revenue: totalCollected,
                    totalCost: totalPlannedCost,
                    outstanding: totalOutstanding,
                    collectionRate: rate
                });

                // Grab the last 5 recent activities
                setRecentRecords(records.slice(0, 5));
            } catch (error) {
                console.error('Error fetching stats', error);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    const cards = [
        { title: 'Registered Cars', value: stats.cars, icon: Car, color: 'from-blue-500 to-cyan-500' },
        { title: 'Available Services', value: stats.services, icon: Settings, color: 'from-purple-500 to-pink-500' },
        { title: 'Service Records', value: stats.records, icon: ClipboardList, color: 'from-orange-500 to-red-500' },
        { title: 'Collected Revenue', value: `${stats.revenue.toLocaleString()} RWF`, icon: DollarSign, color: 'from-emerald-500 to-teal-500' }
    ];

    const getStatusColor = (status) => {
        switch (status) {
            case 'Paid': return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
            case 'Partial': return 'text-orange-400 bg-orange-400/10 border-orange-400/20';
            default: return 'text-red-400 bg-red-400/10 border-red-400/20';
        }
    };

    if (loading) {
        return (
            <div className="h-full flex items-center justify-center">
                <div className="w-12 h-12 border-4 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <header className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold">Command Center</h1>
                    <p className="text-gray-400 mt-2">Welcome to SmartPark Car Repair Management System Overview</p>
                </div>
                <div className="text-right hidden md:block">
                    <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span> Live Database Active
                    </span>
                </div>
            </header>

            {/* Stat Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {cards.map((card, index) => (
                    <motion.div
                        key={card.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="glass-card relative overflow-hidden group border border-white/5 hover:border-white/10 transition-colors"
                    >
                        <div className={`absolute -right-6 -top-6 w-24 h-24 bg-gradient-to-br ${card.color} rounded-full opacity-20 group-hover:scale-150 transition-transform duration-500 blur-xl`}></div>
                        
                        <div className="flex items-center justify-between mb-4 relative z-10">
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br ${card.color} bg-opacity-10 text-white shadow-lg`}>
                                <card.icon size={24} />
                            </div>
                            <ArrowUpRight size={20} className="text-gray-500 opacity-50 group-hover:text-white transition-colors" />
                        </div>
                        
                        <div className="relative z-10">
                            <h3 className="text-3xl font-bold text-white mb-1">{card.value}</h3>
                            <p className="text-sm font-medium text-gray-400">{card.title}</p>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Live Analytics Dashboard Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* Revenue Analytics Card */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="glass-card p-6 flex flex-col justify-between"
                >
                    <div>
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold flex items-center gap-2">
                                <TrendingUp size={22} className="text-emerald-400" /> Revenue & Receivables Analytics
                            </h2>
                            <span className="text-xs text-gray-400">Total Booked: {stats.totalCost.toLocaleString()} RWF</span>
                        </div>

                        {/* Dual Bar CSS Chart */}
                        <div className="space-y-4 mb-6">
                            <div className="flex justify-between text-xs text-gray-400">
                                <span>Collected Cash vs. Outstanding Debt</span>
                                <span className="font-semibold text-emerald-400">{stats.collectionRate}% Collection Rate</span>
                            </div>
                            <div className="w-full h-4 bg-white/5 rounded-full overflow-hidden flex">
                                <div 
                                    className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full transition-all duration-1000" 
                                    style={{ width: `${stats.collectionRate}%` }}
                                ></div>
                                <div 
                                    className="bg-gradient-to-r from-red-500 to-orange-400 h-full transition-all duration-1000" 
                                    style={{ width: `${100 - stats.collectionRate}%` }}
                                ></div>
                            </div>
                        </div>

                        {/* Details Grid */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/10">
                                <span className="text-xs text-emerald-400 block mb-1">Collected Revenue</span>
                                <span className="text-xl font-bold text-white">{stats.revenue.toLocaleString()} RWF</span>
                            </div>
                            <div className="p-4 rounded-xl bg-red-500/5 border border-red-500/10">
                                <span className="text-xs text-red-400 block mb-1">Outstanding Receivables</span>
                                <span className="text-xl font-bold text-white">{stats.outstanding.toLocaleString()} RWF</span>
                            </div>
                        </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-2 text-xs text-gray-400">
                        <AlertTriangle size={14} className="text-amber-400" />
                        <span>The remaining {stats.outstanding.toLocaleString()} RWF is outstanding and must be processed under payments.</span>
                    </div>
                </motion.div>

                {/* Recent Activities Feed */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 }}
                    className="glass-card p-6"
                >
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-bold flex items-center gap-2">
                            <Activity size={22} className="text-cyan-400" /> Recent Operations Log
                        </h2>
                        <span className="text-xs text-gray-400">Last 5 Activities</span>
                    </div>

                    {recentRecords.length === 0 ? (
                        <div className="h-64 flex items-center justify-center text-gray-500">
                            No recent activities logged
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {recentRecords.map((record) => (
                                <div 
                                    key={record._id} 
                                    className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 font-bold text-xs">
                                            {record.carId?.plateNumber?.substring(0, 3) || 'RAC'}
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <span className="font-bold text-white text-sm">
                                                    {record.carId?.plateNumber || 'RAC 999 Z'}
                                                </span>
                                                <span className="text-xs text-gray-400">
                                                    {new Date(record.serviceDate).toLocaleDateString()}
                                                </span>
                                            </div>
                                            <p className="text-xs text-gray-400">
                                                {record.serviceId?.serviceName || 'Standard Car Inspection'}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <span className={`py-1 px-2.5 rounded-full text-[10px] font-semibold border ${getStatusColor(record.paymentStatus)}`}>
                                            {record.paymentStatus}
                                        </span>
                                        <span className="block text-xs font-bold text-gray-300 mt-1">
                                            {record.amountPaid?.toLocaleString()} RWF
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </motion.div>
            </div>
        </div>
    );
};

export default Dashboard;
