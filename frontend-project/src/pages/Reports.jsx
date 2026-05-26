import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FileText, Download } from 'lucide-react';
import api from '../services/api';
import toast from 'react-hot-toast';

const Reports = () => {
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const [reportType, setReportType] = useState('bill'); // 'bill' or 'daily'

    const fetchRecords = async () => {
        try {
            const { data } = await api.get('/records');
            setRecords(data);
        } catch (error) {
            toast.error('Failed to fetch records');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRecords();
    }, []);

    const handlePrint = () => {
        window.print();
    };

    const getDailyReport = () => {
        const today = new Date().toLocaleDateString();
        return records.filter(r => new Date(r.serviceDate).toLocaleDateString() === today);
    };

    const renderBillReport = () => (
        <table className="w-full text-left text-sm mt-6">
            <thead className="bg-white/5 text-gray-400 uppercase">
                <tr>
                    <th className="px-4 py-3 rounded-tl-lg">Plate Number</th>
                    <th className="px-4 py-3">Service Name</th>
                    <th className="px-4 py-3">Service Date</th>
                    <th className="px-4 py-3">Service Price</th>
                    <th className="px-4 py-3">Amount Paid</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 rounded-tr-lg">Payment Date</th>
                </tr>
            </thead>
            <tbody>
                {records.map((record, idx) => (
                    <motion.tr 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: idx * 0.05 }}
                        key={record._id} 
                        className="border-b border-white/5"
                    >
                        <td className="px-4 py-3 font-bold text-emerald-400">{record.carId?.plateNumber}</td>
                        <td className="px-4 py-3">{record.serviceId?.serviceName}</td>
                        <td className="px-4 py-3">{new Date(record.serviceDate).toLocaleDateString()}</td>
                        <td className="px-4 py-3">{record.serviceId?.servicePrice?.toLocaleString()}</td>
                        <td className="px-4 py-3">{record.amountPaid?.toLocaleString()}</td>
                        <td className="px-4 py-3">
                            <span className={`px-2 py-1 rounded text-xs ${record.paymentStatus === 'Paid' ? 'bg-emerald-500/20 text-emerald-400' : record.paymentStatus === 'Partial' ? 'bg-orange-500/20 text-orange-400' : 'bg-red-500/20 text-red-400'}`}>
                                {record.paymentStatus}
                            </span>
                        </td>
                        <td className="px-4 py-3">{record.paymentId ? new Date(record.paymentId.paymentDate).toLocaleDateString() : '-'}</td>
                    </motion.tr>
                ))}
            </tbody>
        </table>
    );

    const renderDailyReport = () => {
        const dailyRecords = getDailyReport();
        const totalAmount = dailyRecords.reduce((acc, curr) => acc + curr.amountPaid, 0);

        return (
            <>
                <table className="w-full text-left text-sm mt-6">
                    <thead className="bg-white/5 text-gray-400 uppercase">
                        <tr>
                            <th className="px-4 py-3 rounded-tl-lg">Plate Number</th>
                            <th className="px-4 py-3">Service Name</th>
                            <th className="px-4 py-3">Service Date</th>
                            <th className="px-4 py-3 rounded-tr-lg">Amount Paid</th>
                        </tr>
                    </thead>
                    <tbody>
                        {dailyRecords.map((record, idx) => (
                            <motion.tr 
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: idx * 0.05 }}
                                key={record._id} 
                                className="border-b border-white/5"
                            >
                                <td className="px-4 py-3 font-bold text-emerald-400">{record.carId?.plateNumber}</td>
                                <td className="px-4 py-3">{record.serviceId?.serviceName}</td>
                                <td className="px-4 py-3">{new Date(record.serviceDate).toLocaleDateString()}</td>
                                <td className="px-4 py-3 font-bold">{record.amountPaid?.toLocaleString()}</td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>
                <div className="mt-6 flex justify-end">
                    <div className="glass p-4 rounded-xl text-right">
                        <p className="text-gray-400 text-sm">Total Daily Collections</p>
                        <p className="text-3xl font-bold text-emerald-400">{totalAmount.toLocaleString()} RWF</p>
                    </div>
                </div>
            </>
        );
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center print:hidden">
                <div>
                    <h1 className="text-3xl font-bold">System Reports</h1>
                    <p className="text-gray-400 mt-1">Generate and export business data</p>
                </div>
                <div className="flex gap-4">
                    <select 
                        value={reportType} 
                        onChange={(e) => setReportType(e.target.value)}
                        className="input-field bg-obsidian-800 border-white/10"
                    >
                        <option value="bill">Service Bill Report</option>
                        <option value="daily">Daily Service Payment Report</option>
                    </select>
                    <button onClick={handlePrint} className="btn-primary flex items-center gap-2 border-none">
                        <Download size={20} /> Print / PDF
                    </button>
                </div>
            </div>

            <div className="glass-card print:shadow-none print:border-none print:p-0">
                <div className="text-center mb-8 hidden print:block text-black">
                    <h2 className="text-2xl font-bold">SmartPark CRPMS</h2>
                    <h3 className="text-xl">{reportType === 'bill' ? 'Service Bill Report' : 'Daily Service Payment Report'}</h3>
                    <p className="text-sm">Generated on: {new Date().toLocaleString()}</p>
                </div>

                {loading ? (
                    <div className="flex justify-center py-10 print:hidden">
                        <div className="w-8 h-8 border-2 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin"></div>
                    </div>
                ) : (
                    reportType === 'bill' ? renderBillReport() : renderDailyReport()
                )}
            </div>

            <style>
                {`
                    @media print {
                        body {
                            background: white !important;
                            color: black !important;
                        }
                        .glass-card {
                            background: white !important;
                        }
                        table th {
                            background: #f3f4f6 !important;
                            color: #374151 !important;
                        }
                        table td {
                            border-bottom: 1px solid #e5e7eb !important;
                            color: black !important;
                        }
                        .text-emerald-400 { color: #059669 !important; }
                    }
                `}
            </style>
        </div>
    );
};

export default Reports;
