import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Car as CarIcon, Edit, Trash2, History } from 'lucide-react';
import api from '../services/api';
import toast from 'react-hot-toast';

const Cars = () => {
    const [cars, setCars] = useState([]);
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);
    const [historyCar, setHistoryCar] = useState(null);
    const [editMode, setEditMode] = useState(false);
    const [currentCarId, setCurrentCarId] = useState(null);

    const [formData, setFormData] = useState({
        plateNumber: '',
        type: '',
        model: '',
        manufacturingYear: '',
        driverPhone: '',
        mechanicName: ''
    });

    const fetchData = async () => {
        try {
            const [carsRes, recordsRes] = await Promise.all([
                api.get('/cars'),
                api.get('/records')
            ]);
            setCars(carsRes.data);
            setRecords(recordsRes.data);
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
        setFormData({ plateNumber: '', type: '', model: '', manufacturingYear: '', driverPhone: '', mechanicName: '' });
        setIsModalOpen(true);
    };

    const openEditModal = (car) => {
        setEditMode(true);
        setCurrentCarId(car._id);
        setFormData({
            plateNumber: car.plateNumber,
            type: car.type,
            model: car.model,
            manufacturingYear: car.manufacturingYear,
            driverPhone: car.driverPhone,
            mechanicName: car.mechanicName
        });
        setIsModalOpen(true);
    };

    const openHistoryModal = (car) => {
        setHistoryCar(car);
        setIsHistoryModalOpen(true);
    };

    const validateMechanicName = (val) => {
        if (!val || val.length < 3) return { valid: false, message: 'Mechanic name must be at least 3 characters long.' };
        
        const consonants = /[bcdfghjklmnpqrstvwxyzBCDFGHJKLMNPQRSTVWXYZ]{4,}/;
        if (consonants.test(val)) return { valid: false, message: 'Mechanic name cannot contain consecutive random consonants.' };

        const hasVowels = /[aeiouyAEIOUY]/.test(val);
        if (!hasVowels) return { valid: false, message: 'Mechanic name must contain at least one vowel (e.g. a, e, i, o, u).' };

        const repeating = /(.)\1\1/;
        if (repeating.test(val)) return { valid: false, message: 'Mechanic name cannot contain consecutive repeating characters.' };

        const mashPatterns = /(asdf|qwer|zxcv|sdfg|dfgh|fghj|ghjk|hjkl|jklm)/i;
        if (mashPatterns.test(val)) return { valid: false, message: 'Mechanic name cannot be a keyboard-mashed pattern.' };

        const onlyLetters = /^[a-zA-Z\s.-]+$/;
        if (!onlyLetters.test(val)) return { valid: false, message: 'Mechanic name can only contain letters, spaces, dots, or hyphens.' };

        return { valid: true };
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        const validation = validateMechanicName(formData.mechanicName);
        if (!validation.valid) {
            toast.error(validation.message);
            return;
        }

        try {
            if (editMode) {
                await api.put(`/cars/${currentCarId}`, formData);
                toast.success('Car updated successfully');
            } else {
                await api.post('/cars', formData);
                toast.success('Car registered successfully');
            }
            setIsModalOpen(false);
            fetchData();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Error saving car');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this car?')) {
            try {
                await api.delete(`/cars/${id}`);
                toast.success('Car deleted successfully');
                fetchData();
            } catch (error) {
                toast.error('Error deleting car');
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

    const filteredCars = cars.filter(car =>
        car.plateNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        car.mechanicName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Filter service records for the selected history car
    const carHistoryRecords = historyCar 
        ? records.filter(r => r.carId?._id === historyCar._id)
        : [];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold">Registered Cars</h1>
                    <p className="text-gray-400 mt-1">Manage vehicle information and track visit history</p>
                </div>
                <button onClick={openCreateModal} className="btn-primary flex items-center gap-2">
                    <Plus size={20} /> Register Car
                </button>
            </div>

            <div className="glass-card">
                <div className="relative w-full max-w-md mb-6">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search size={18} className="text-gray-500" />
                    </div>
                    <input
                        type="text"
                        placeholder="Search by plate number or mechanic..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="input-field pl-10"
                    />
                </div>

                {loading ? (
                    <div className="flex justify-center py-10">
                        <div className="w-8 h-8 border-2 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin"></div>
                    </div>
                ) : filteredCars.length === 0 ? (
                    <div className="text-center py-10 text-gray-500 flex flex-col items-center">
                        <CarIcon size={48} className="mb-4 opacity-20" />
                        <p>No cars found</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-white/5 text-gray-400 uppercase text-xs">
                                <tr>
                                    <th className="px-6 py-4 rounded-tl-lg">#</th>
                                    <th className="px-6 py-4">Plate Number</th>
                                    <th className="px-6 py-4">Type / Model</th>
                                    <th className="px-6 py-4">Year</th>
                                    <th className="px-6 py-4">Driver Phone</th>
                                    <th className="px-6 py-4">Mechanic</th>
                                    <th className="px-6 py-4 rounded-tr-lg text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredCars.map((car, idx) => (
                                    <motion.tr
                                        key={car._id}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: idx * 0.05 }}
                                        className="border-b border-white/5 hover:bg-white/5 transition-colors"
                                    >
                                        <td className="px-6 py-4 text-gray-500">{idx + 1}</td>
                                        <td className="px-6 py-4 font-bold text-emerald-400">{car.plateNumber}</td>
                                        <td className="px-6 py-4">
                                            <div className="font-medium text-gray-200">{car.type}</div>
                                            <div className="text-xs text-gray-500">{car.model}</div>
                                        </td>
                                        <td className="px-6 py-4">{car.manufacturingYear}</td>
                                        <td className="px-6 py-4">{car.driverPhone}</td>
                                        <td className="px-6 py-4">
                                            <span className="bg-cyan-500/10 text-cyan-400 py-1 px-3 rounded-full text-xs font-medium border border-cyan-500/20">
                                                {car.mechanicName}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right space-x-3 whitespace-nowrap">
                                            <button
                                                onClick={() => openHistoryModal(car)}
                                                className="text-cyan-400 hover:text-cyan-300 transition-colors p-1"
                                                title="View Service History Log"
                                            >
                                                <History size={18} />
                                            </button>
                                            <button
                                                onClick={() => openEditModal(car)}
                                                className="text-blue-400 hover:text-blue-300 transition-colors p-1"
                                                title="Edit Car details"
                                            >
                                                <Edit size={18} />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(car._id)}
                                                className="text-red-400 hover:text-red-300 transition-colors p-1"
                                                title="Delete Car record"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </td>
                                    </motion.tr>
                                ))}
                            </tbody>
                        </table>
                        <p className="text-right text-xs text-gray-500 mt-4 pr-2">
                            Showing {filteredCars.length} of {cars.length} cars
                        </p>
                    </div>
                )}
            </div>

            {/* Register/Edit Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="glass-card w-full max-w-lg p-8"
                    >
                        <h2 className="text-2xl font-bold mb-6">{editMode ? 'Edit Car' : 'Register New Car'}</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm text-gray-400 mb-1">Plate Number</label>
                                    <input
                                        required
                                        type="text"
                                        className="input-field"
                                        value={formData.plateNumber}
                                        disabled={editMode}
                                        onChange={e => setFormData({ ...formData, plateNumber: e.target.value.toUpperCase() })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm text-gray-400 mb-1">Car Type</label>
                                    <input
                                        required
                                        type="text"
                                        className="input-field"
                                        value={formData.type}
                                        onChange={e => setFormData({ ...formData, type: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm text-gray-400 mb-1">Model</label>
                                    <input
                                        required
                                        type="text"
                                        className="input-field"
                                        value={formData.model}
                                        onChange={e => setFormData({ ...formData, model: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm text-gray-400 mb-1">Year</label>
                                    <input
                                        required
                                        type="number"
                                        className="input-field"
                                        value={formData.manufacturingYear}
                                        onChange={e => setFormData({ ...formData, manufacturingYear: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm text-gray-400 mb-1">Driver Phone</label>
                                <input
                                    required
                                    type="tel"
                                    pattern="^07[2389][0-9]{7}$"
                                    title="Phone must start with 078, 079, 073, or 072 and be exactly 10 digits"
                                    className="input-field"
                                    value={formData.driverPhone}
                                    onChange={e => setFormData({ ...formData, driverPhone: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm text-gray-400 mb-1">Mechanic Name</label>
                                <input
                                    required
                                    type="text"
                                    className="input-field"
                                    value={formData.mechanicName}
                                    onChange={e => setFormData({ ...formData, mechanicName: e.target.value })}
                                />
                            </div>

                            <div className="flex justify-end gap-3 mt-8">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-gray-400 hover:text-white transition-colors">Cancel</button>
                                <button type="submit" className="btn-primary">{editMode ? 'Save Changes' : 'Register Car'}</button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}

            {/* Vehicle Lifetime Service History Modal */}
            {isHistoryModalOpen && historyCar && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="glass-card w-full max-w-3xl p-8"
                    >
                        <div className="flex justify-between items-center mb-6 border-b border-white/5 pb-4">
                            <div>
                                <h2 className="text-2xl font-bold flex items-center gap-2">
                                    <History className="text-cyan-400" /> Vehicle Service History
                                </h2>
                                <p className="text-sm text-gray-400 mt-1">
                                    Lifetime operations profile for <span className="font-bold text-emerald-400">{historyCar.plateNumber}</span> ({historyCar.type} {historyCar.model})
                                </p>
                            </div>
                            <button 
                                onClick={() => setIsHistoryModalOpen(false)} 
                                className="text-gray-400 hover:text-white transition-colors text-2xl font-bold"
                            >
                                &times;
                            </button>
                        </div>

                        {carHistoryRecords.length === 0 ? (
                            <div className="text-center py-12 text-gray-500 flex flex-col items-center">
                                <CarIcon size={48} className="mb-4 opacity-10" />
                                <p className="text-lg font-medium">No Lifetime Service History Found</p>
                                <p className="text-sm text-gray-600 mt-1">This vehicle has not been assigned any service records yet.</p>
                            </div>
                        ) : (
                            <div className="overflow-x-auto max-h-[350px] overflow-y-auto pr-2">
                                <table className="w-full text-left text-sm">
                                    <thead className="bg-white/5 text-gray-400 uppercase text-xs sticky top-0 bg-obsidian-900 z-10">
                                        <tr>
                                            <th className="px-4 py-3">Date</th>
                                            <th className="px-4 py-3">Service Details</th>
                                            <th className="px-4 py-3 text-right">Total Price</th>
                                            <th className="px-4 py-3 text-right">Amount Paid</th>
                                            <th className="px-4 py-3 text-right">Outstanding</th>
                                            <th className="px-4 py-3 text-center">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {carHistoryRecords.map((record) => {
                                            const totalCost = record.cost || record.serviceId?.servicePrice || 0;
                                            const paid = record.amountPaid || 0;
                                            const outstanding = Math.max(0, totalCost - paid);

                                            return (
                                                <tr key={record._id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                                    <td className="px-4 py-3 text-xs text-gray-400 whitespace-nowrap">
                                                        {new Date(record.serviceDate).toLocaleDateString()}
                                                    </td>
                                                    <td className="px-4 py-3 font-medium text-gray-200">
                                                        {record.serviceId?.serviceName || 'Unknown Service'}
                                                    </td>
                                                    <td className="px-4 py-3 text-right font-bold text-gray-300">
                                                        {totalCost.toLocaleString()} RWF
                                                    </td>
                                                    <td className="px-4 py-3 text-right font-bold text-emerald-400">
                                                        {paid.toLocaleString()} RWF
                                                    </td>
                                                    <td className="px-4 py-3 text-right font-semibold">
                                                        {outstanding > 0 ? (
                                                            <span className="text-red-400">{outstanding.toLocaleString()} RWF</span>
                                                        ) : (
                                                            <span className="text-gray-500">—</span>
                                                        )}
                                                    </td>
                                                    <td className="px-4 py-3 text-center">
                                                        <span className={`py-0.5 px-2 rounded-full text-[10px] font-semibold border ${getStatusColor(record.paymentStatus)}`}>
                                                            {record.paymentStatus}
                                                        </span>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        )}

                        <div className="flex justify-end gap-3 mt-8 pt-4 border-t border-white/5">
                            <button 
                                type="button" 
                                onClick={() => setIsHistoryModalOpen(false)} 
                                className="btn-primary border-none"
                            >
                                Close Profile
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </div>
    );
};

export default Cars;
