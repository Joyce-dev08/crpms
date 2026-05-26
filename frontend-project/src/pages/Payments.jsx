import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, CreditCard, Search, Trash2 } from 'lucide-react';
import api from '../services/api';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const Payments = () => {
    const { user } = useAuth();
    const [payments, setPayments] = useState([]);
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    
    const [formData, setFormData] = useState({
        recordId: '',
        amount: '',
        receivedBy: user?.username || ''
    });

    const fetchData = async () => {
        try {
            const [paymentsRes, recordsRes] = await Promise.all([
                api.get('/payments'),
                api.get('/records')
            ]);
            setPayments(paymentsRes.data);
            // Show only records that still have a balance due
            setRecords(recordsRes.data.filter(r => r.amountPaid < r.cost));
        } catch (error) {
            toast.error('Failed to fetch data');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/payments', formData);
            toast.success('Payment processed successfully');
            setIsModalOpen(false);
            setFormData({ recordId: '', amount: '', receivedBy: user?.username || '' });
            fetchData();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Error processing payment');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to cancel/delete this payment? The client\'s outstanding balance will be restored.')) {
            try {
                await api.delete(`/payments/${id}`);
                toast.success('Payment cancelled and record balance restored');
                fetchData();
            } catch (error) {
                toast.error('Error deleting payment');
            }
        }
    };

    const filteredPayments = payments.filter(p => {
        const receiver = p.receivedBy?.toLowerCase() || '';
        const plate = p.recordId?.carId?.plateNumber?.toLowerCase() || '';
        const service = p.recordId?.serviceId?.serviceName?.toLowerCase() || '';
        const term = searchTerm.toLowerCase();
        return receiver.includes(term) || plate.includes(term) || service.includes(term);
    });

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold">Payments Ledger</h1>
                    <p className="text-gray-400 mt-1">Process and view payment transactions</p>
                </div>
                <button onClick={() => setIsModalOpen(true)} className="btn-primary flex items-center gap-2">
                    <Plus size={20} /> Process Payment
                </button>
            </div>

            <div className="glass-card">
                <div className="relative w-full max-w-md mb-6">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search size={18} className="text-gray-500" />
                    </div>
                    <input
                        type="text"
                        placeholder="Search by plate, service, or receiver..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="input-field pl-10"
                    />
                </div>

                {loading ? (
                    <div className="flex justify-center py-10">
                        <div className="w-8 h-8 border-2 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin"></div>
                    </div>
                ) : filteredPayments.length === 0 ? (
                    <div className="text-center py-10 text-gray-500 flex flex-col items-center">
                        <CreditCard size={48} className="mb-4 opacity-20" />
                        <p>No payment transactions found</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-white/5 text-gray-400 uppercase text-xs">
                                <tr>
                                    <th className="px-6 py-4 rounded-tl-lg">#</th>
                                    <th className="px-6 py-4">Transaction Date</th>
                                    <th className="px-6 py-4">Car Plate</th>
                                    <th className="px-6 py-4">Service Details</th>
                                    <th className="px-6 py-4">Amount Paid</th>
                                    <th className="px-6 py-4">Received By</th>
                                    <th className="px-6 py-4 rounded-tr-lg text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredPayments.map((payment, idx) => (
                                    <motion.tr 
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: idx * 0.05 }}
                                        key={payment._id} 
                                        className="border-b border-white/5 hover:bg-white/5 transition-colors"
                                    >
                                        <td className="px-6 py-4 text-gray-500">{idx + 1}</td>
                                        <td className="px-6 py-4 whitespace-nowrap">{new Date(payment.paymentDate).toLocaleString()}</td>
                                        <td className="px-6 py-4 font-bold text-emerald-400">
                                            {payment.recordId?.carId?.plateNumber || <span className="text-gray-500 italic">Deleted Car</span>}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="font-medium text-gray-200">
                                                {payment.recordId?.serviceId?.serviceName || <span className="text-gray-500 italic">Deleted Service</span>}
                                            </div>
                                            <div className="text-xs text-gray-500">
                                                Code: {payment.recordId?.serviceId?.serviceCode || 'N/A'}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 font-bold text-emerald-400">
                                            {payment.amount?.toLocaleString() || 0} RWF
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="bg-cyan-500/10 text-cyan-400 py-1 px-3 rounded-full text-xs font-medium border border-cyan-500/20">
                                                {payment.receivedBy}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button
                                                onClick={() => handleDelete(payment._id)}
                                                className="text-red-400 hover:text-red-300 transition-colors p-1"
                                                title="Cancel / Delete Payment"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </td>
                                    </motion.tr>
                                ))}
                            </tbody>
                        </table>
                        <p className="text-right text-xs text-gray-500 mt-4 pr-2">
                            Showing {filteredPayments.length} of {payments.length} transactions
                        </p>
                    </div>
                )}
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="glass-card w-full max-w-md p-8"
                    >
                        <h2 className="text-2xl font-bold mb-6">Process Payment</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm text-gray-400 mb-1">Select Pending Record</label>
                                <select 
                                    required 
                                    className="input-field bg-obsidian-800" 
                                    value={formData.recordId} 
                                    onChange={e => setFormData({...formData, recordId: e.target.value})}
                                >
                                    <option value="">-- Select Unpaid/Partial Record --</option>
                                    {records.map(record => (
                                        <option key={record._id} value={record._id}>
                                            {record.carId?.plateNumber} - Balance: {record.cost - record.amountPaid} RWF ({record.serviceId?.serviceName})
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm text-gray-400 mb-1">Payment Amount (RWF)</label>
                                <input 
                                    required 
                                    type="number" 
                                    min="1" 
                                    className="input-field" 
                                    value={formData.amount} 
                                    onChange={e => setFormData({...formData, amount: e.target.value})} 
                                />
                            </div>
                            <div>
                                <label className="block text-sm text-gray-400 mb-1">Received By</label>
                                <input required type="text" className="input-field" value={formData.receivedBy} readOnly />
                            </div>
                            
                            <div className="flex justify-end gap-3 mt-8">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-gray-400 hover:text-white transition-colors">Cancel</button>
                                <button type="submit" className="btn-primary border-none">Process Payment</button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </div>
    );
};

export default Payments;
