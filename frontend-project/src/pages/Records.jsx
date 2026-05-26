import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, ClipboardList, Edit, Trash2 } from 'lucide-react';
import api from '../services/api';
import toast from 'react-hot-toast';

const Records = () => {
    const [records, setRecords] = useState([]);
    const [cars, setCars] = useState([]);
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editMode, setEditMode] = useState(false);
    const [currentRecordId, setCurrentRecordId] = useState(null);
    
    const [formData, setFormData] = useState({
        carId: '',
        serviceId: '',
        amountPaid: 0
    });

    const fetchData = async () => {
        try {
            const [recordsRes, carsRes, servicesRes] = await Promise.all([
                api.get('/records'),
                api.get('/cars'),
                api.get('/services')
            ]);
            setRecords(recordsRes.data);
            setCars(carsRes.data);
            setServices(servicesRes.data);
        } catch (error) {
            toast.error('Failed to fetch data');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const openCreateModal = () => {
        setEditMode(false);
        setFormData({ carId: '', serviceId: '', amountPaid: 0 });
        setIsModalOpen(true);
    };

    const openEditModal = (record) => {
        setEditMode(true);
        setCurrentRecordId(record._id);
        setFormData({
            carId: record.carId?._id || '',
            serviceId: record.serviceId?._id || '',
            amountPaid: record.amountPaid
        });
        setIsModalOpen(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editMode) {
                await api.put(`/records/${currentRecordId}`, { amountPaid: formData.amountPaid });
                toast.success('Record updated successfully');
            } else {
                await api.post('/records', formData);
                toast.success('Record created successfully');
            }
            setIsModalOpen(false);
            fetchData();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Error saving record');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this record?')) {
            try {
                await api.delete(`/records/${id}`);
                toast.success('Record deleted');
                fetchData();
            } catch (error) {
                toast.error('Error deleting record');
            }
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'Paid': return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
            case 'Partial': return 'text-orange-400 bg-orange-400/10 border-orange-400/20';
            default: return 'text-red-400 bg-red-400/10 border-red-400/20';
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold">Service Records</h1>
                    <p className="text-gray-400 mt-1">Manage car repairs and service history</p>
                </div>
                <button onClick={openCreateModal} className="btn-primary flex items-center gap-2">
                    <Plus size={20} /> New Record
                </button>
            </div>

            <div className="glass-card">
                {loading ? (
                    <div className="flex justify-center py-10">
                        <div className="w-8 h-8 border-2 border-orange-500/30 border-t-orange-500 rounded-full animate-spin"></div>
                    </div>
                ) : records.length === 0 ? (
                    <div className="text-center py-10 text-gray-500 flex flex-col items-center">
                        <ClipboardList size={48} className="mb-4 opacity-20" />
                        <p>No service records found</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-white/5 text-gray-400 uppercase text-xs">
                                <tr>
                                    <th className="px-6 py-4 rounded-tl-lg">#</th>
                                    <th className="px-6 py-4">Date</th>
                                    <th className="px-6 py-4">Car Plate</th>
                                    <th className="px-6 py-4">Service</th>
                                    <th className="px-6 py-4">Total Cost</th>
                                    <th className="px-6 py-4">Amount Paid</th>
                                    <th className="px-6 py-4">Balance Due</th>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4 rounded-tr-lg text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {records.map((record, idx) => {
                                    const totalCost = record.cost || record.serviceId?.servicePrice || 0;
                                    const paid = record.amountPaid || 0;
                                    const balance = Math.max(0, totalCost - paid);

                                    return (
                                        <motion.tr 
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: idx * 0.05 }}
                                            key={record._id} 
                                            className="border-b border-white/5 hover:bg-white/5 transition-colors"
                                        >
                                            <td className="px-6 py-4 text-gray-500">{idx + 1}</td>
                                            <td className="px-6 py-4 whitespace-nowrap">{new Date(record.serviceDate).toLocaleDateString()}</td>
                                            <td className="px-6 py-4 font-bold text-cyan-400">{record.carId?.plateNumber || 'Unknown'}</td>
                                            <td className="px-6 py-4 font-medium">{record.serviceId?.serviceName || 'Unknown'}</td>
                                            <td className="px-6 py-4 font-semibold text-gray-300">{totalCost.toLocaleString()} RWF</td>
                                            <td className="px-6 py-4 font-semibold text-emerald-400">{paid.toLocaleString()} RWF</td>
                                            <td className="px-6 py-4 font-semibold">
                                                {balance > 0 ? (
                                                    <span className="text-red-400">{balance.toLocaleString()} RWF</span>
                                                ) : (
                                                    <span className="text-gray-500">—</span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`py-1 px-3 rounded-full text-xs font-medium border ${getStatusColor(record.paymentStatus)}`}>
                                                    {record.paymentStatus}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-right space-x-3">
                                                <button onClick={() => openEditModal(record)} className="text-blue-400 hover:text-blue-300 transition-colors">
                                                    <Edit size={18} />
                                                </button>
                                                <button onClick={() => handleDelete(record._id)} className="text-red-400 hover:text-red-300 transition-colors">
                                                    <Trash2 size={18} />
                                                </button>
                                            </td>
                                        </motion.tr>
                                    );
                                })}
                            </tbody>
                        </table>
                        <p className="text-right text-xs text-gray-500 mt-4 pr-2">
                            Showing {records.length} records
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
                        <h2 className="text-2xl font-bold mb-6">{editMode ? 'Edit Record (Amount)' : 'Create Service Record'}</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            {!editMode && (
                                <>
                                    <div>
                                        <label className="block text-sm text-gray-400 mb-1">Select Car</label>
                                        <select required className="input-field bg-obsidian-800" value={formData.carId} onChange={e => setFormData({...formData, carId: e.target.value})}>
                                            <option value="">-- Select a Car --</option>
                                            {cars.map(car => (
                                                <option key={car._id} value={car._id}>{car.plateNumber} - {car.model}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm text-gray-400 mb-1">Select Service</label>
                                        <select required className="input-field bg-obsidian-800" value={formData.serviceId} onChange={e => setFormData({...formData, serviceId: e.target.value})}>
                                            <option value="">-- Select a Service --</option>
                                            {services.map(srv => (
                                                <option key={srv._id} value={srv._id}>{srv.serviceName} ({srv.servicePrice} RWF)</option>
                                            ))}
                                        </select>
                                    </div>
                                </>
                            )}
                            <div>
                                <label className="block text-sm text-gray-400 mb-1">Amount Paid (RWF)</label>
                                <input required type="number" min="0" className="input-field" value={formData.amountPaid} onChange={e => setFormData({...formData, amountPaid: e.target.value})} />
                            </div>
                            
                            <div className="flex justify-end gap-3 mt-8">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-gray-400 hover:text-white transition-colors">Cancel</button>
                                <button type="submit" className="btn-primary border-none">{editMode ? 'Save Changes' : 'Create Record'}</button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </div>
    );
};

export default Records;
