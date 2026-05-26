import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Settings, Edit, Trash2 } from 'lucide-react';
import api from '../services/api';
import toast from 'react-hot-toast';

const Services = () => {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editMode, setEditMode] = useState(false);
    const [currentServiceId, setCurrentServiceId] = useState(null);

    const [formData, setFormData] = useState({
        serviceCode: '',
        serviceName: '',
        servicePrice: '',
        serviceDescription: ''
    });

    const fetchServices = async () => {
        try {
            const { data } = await api.get('/services');
            setServices(data);
        } catch (error) {
            toast.error('Failed to fetch services');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchServices();
    }, []);

    const openCreateModal = () => {
        setEditMode(false);
        setFormData({ serviceCode: '', serviceName: '', servicePrice: '', serviceDescription: '' });
        setIsModalOpen(true);
    };

    const openEditModal = (service) => {
        setEditMode(true);
        setCurrentServiceId(service._id);
        setFormData({
            serviceCode: service.serviceCode,
            serviceName: service.serviceName,
            servicePrice: service.servicePrice,
            serviceDescription: service.serviceDescription || ''
        });
        setIsModalOpen(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editMode) {
                await api.put(`/services/${currentServiceId}`, formData);
                toast.success('Service updated successfully');
            } else {
                await api.post('/services', formData);
                toast.success('Service added successfully');
            }
            setIsModalOpen(false);
            fetchServices();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Error saving service');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this service?')) {
            try {
                await api.delete(`/services/${id}`);
                toast.success('Service deleted');
                fetchServices();
            } catch (error) {
                toast.error('Error deleting service');
            }
        }
    };

    const filteredServices = services.filter(service =>
        service.serviceName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        service.serviceCode.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold">Service Catalog</h1>
                    <p className="text-gray-400 mt-1">Manage available repair services</p>
                </div>
                <button onClick={openCreateModal} className="btn-primary flex items-center gap-2">
                    <Plus size={20} /> Add Service
                </button>
            </div>

            <div className="glass-card">
                <div className="relative w-full max-w-md mb-6">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search size={18} className="text-gray-500" />
                    </div>
                    <input
                        type="text"
                        placeholder="Search by code or service name..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="input-field pl-10"
                    />
                </div>

                {loading ? (
                    <div className="flex justify-center py-10">
                        <div className="w-8 h-8 border-2 border-purple-500/30 border-t-purple-500 rounded-full animate-spin"></div>
                    </div>
                ) : filteredServices.length === 0 ? (
                    <div className="text-center py-10 text-gray-500 flex flex-col items-center">
                        <Settings size={48} className="mb-4 opacity-20" />
                        <p>No services found</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-white/5 text-gray-400 uppercase text-xs">
                                <tr>
                                    <th className="px-6 py-4 rounded-tl-lg">#</th>
                                    <th className="px-6 py-4">Service Code</th>
                                    <th className="px-6 py-4">Service Name</th>
                                    <th className="px-6 py-4">Description</th>
                                    <th className="px-6 py-4">Price (RWF)</th>
                                    <th className="px-6 py-4 rounded-tr-lg text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredServices.map((service, idx) => (
                                    <motion.tr
                                        key={service._id}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: idx * 0.04 }}
                                        className="border-b border-white/5 hover:bg-white/5 transition-colors"
                                    >
                                        <td className="px-6 py-4 text-gray-500">{idx + 1}</td>
                                        <td className="px-6 py-4">
                                            <span className="bg-purple-500/20 text-purple-400 font-mono text-xs px-2 py-1 rounded border border-purple-500/20">
                                                {service.serviceCode}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 font-semibold text-white">{service.serviceName}</td>
                                        <td className="px-6 py-4 text-gray-400 max-w-xs truncate">{service.serviceDescription || '—'}</td>
                                        <td className="px-6 py-4 font-bold text-emerald-400">
                                            {Number(service.servicePrice).toLocaleString()} RWF
                                        </td>
                                        <td className="px-6 py-4 text-right space-x-3">
                                            <button
                                                onClick={() => openEditModal(service)}
                                                className="text-blue-400 hover:text-blue-300 transition-colors"
                                            >
                                                <Edit size={18} />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(service._id)}
                                                className="text-red-400 hover:text-red-300 transition-colors"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </td>
                                    </motion.tr>
                                ))}
                            </tbody>
                        </table>
                        <p className="text-right text-xs text-gray-500 mt-4 pr-2">
                            Showing {filteredServices.length} of {services.length} services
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
                        <h2 className="text-2xl font-bold mb-6">{editMode ? 'Edit Service' : 'Add New Service'}</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm text-gray-400 mb-1">Service Code</label>
                                <input
                                    required
                                    type="text"
                                    className="input-field"
                                    value={formData.serviceCode}
                                    disabled={editMode}
                                    onChange={e => setFormData({ ...formData, serviceCode: e.target.value.toUpperCase() })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm text-gray-400 mb-1">Service Name</label>
                                <input
                                    required
                                    type="text"
                                    className="input-field"
                                    value={formData.serviceName}
                                    onChange={e => setFormData({ ...formData, serviceName: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm text-gray-400 mb-1">Price (RWF)</label>
                                <input
                                    required
                                    type="number"
                                    min="0"
                                    className="input-field"
                                    value={formData.servicePrice}
                                    onChange={e => setFormData({ ...formData, servicePrice: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm text-gray-400 mb-1">Description (Optional)</label>
                                <textarea
                                    className="input-field h-24 resize-none"
                                    value={formData.serviceDescription}
                                    onChange={e => setFormData({ ...formData, serviceDescription: e.target.value })}
                                ></textarea>
                            </div>

                            <div className="flex justify-end gap-3 mt-8">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-gray-400 hover:text-white transition-colors">Cancel</button>
                                <button type="submit" className="btn-primary border-none">{editMode ? 'Save Changes' : 'Add Service'}</button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </div>
    );
};

export default Services;
