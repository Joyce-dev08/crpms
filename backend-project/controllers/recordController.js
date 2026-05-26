const ServiceRecord = require('../models/ServiceRecord');
const Service = require('../models/Service');

// @desc    Create a new service record
// @route   POST /api/records
// @access  Private
const createRecord = async (req, res) => {
    try {
        const { carId, serviceId, amountPaid } = req.body;

        if (!carId || !serviceId) {
            return res.status(400).json({ message: 'Car and Service are required' });
        }

        const service = await Service.findById(serviceId);
        if (!service) {
            return res.status(404).json({ message: 'Service not found' });
        }

        const cost = service.servicePrice;
        const paid = Number(amountPaid) || 0;

        if (paid > cost) {
            return res.status(400).json({ message: 'Amount paid cannot exceed service price' });
        }

        let paymentStatus = 'Unpaid';
        if (paid >= cost) {
            paymentStatus = 'Paid';
        } else if (paid > 0) {
            paymentStatus = 'Partial';
        }

        const record = await ServiceRecord.create({
            carId,
            serviceId,
            serviceDate: Date.now(),
            cost,
            amountPaid: paid,
            paymentStatus
        });

        res.status(201).json(record);
    } catch (error) {
        console.error('createRecord error:', error.message);
        res.status(500).json({ message: error.message || 'Server error creating record' });
    }
};

// @desc    Get all service records with populated data
// @route   GET /api/records
// @access  Private
const getRecords = async (req, res) => {
    try {
        const records = await ServiceRecord.find({})
            .populate('carId')
            .populate('serviceId')
            .populate('paymentId')
            .sort({ createdAt: -1 });
        res.json(records);
    } catch (error) {
        console.error('getRecords error:', error.message);
        res.status(500).json({ message: 'Server error fetching records' });
    }
};

// @desc    Get single record
// @route   GET /api/records/:id
// @access  Private
const getRecordById = async (req, res) => {
    try {
        const record = await ServiceRecord.findById(req.params.id)
            .populate('carId')
            .populate('serviceId')
            .populate('paymentId');
        if (record) {
            res.json(record);
        } else {
            res.status(404).json({ message: 'Record not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server error fetching record' });
    }
};

// @desc    Update service record (amount paid)
// @route   PUT /api/records/:id
// @access  Private
const updateRecord = async (req, res) => {
    try {
        const record = await ServiceRecord.findById(req.params.id);
        if (!record) return res.status(404).json({ message: 'Record not found' });

        const newAmountPaid = req.body.amountPaid !== undefined ? Number(req.body.amountPaid) : record.amountPaid;
        const cost = record.cost;

        if (newAmountPaid > cost) {
            return res.status(400).json({ message: 'Amount paid cannot exceed service price' });
        }

        let paymentStatus = 'Unpaid';
        if (newAmountPaid >= cost) paymentStatus = 'Paid';
        else if (newAmountPaid > 0) paymentStatus = 'Partial';

        const updated = await ServiceRecord.findByIdAndUpdate(
            req.params.id,
            { amountPaid: newAmountPaid, paymentStatus },
            { new: true, runValidators: false }
        ).populate('carId').populate('serviceId');

        res.json(updated);
    } catch (error) {
        console.error('updateRecord error:', error.message);
        res.status(500).json({ message: error.message || 'Server error updating record' });
    }
};

// @desc    Delete service record
// @route   DELETE /api/records/:id
// @access  Private
const deleteRecord = async (req, res) => {
    try {
        const record = await ServiceRecord.findById(req.params.id);
        if (record) {
            await record.deleteOne();
            res.json({ message: 'Record removed' });
        } else {
            res.status(404).json({ message: 'Record not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server error deleting record' });
    }
};

module.exports = { createRecord, getRecords, getRecordById, updateRecord, deleteRecord };
