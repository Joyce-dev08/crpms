const Payment = require('../models/Payment');
const ServiceRecord = require('../models/ServiceRecord');

// @desc    Create a new payment and update record
// @route   POST /api/payments
// @access  Private
const createPayment = async (req, res) => {
    try {
        const { recordId, receivedBy, paymentDate, amount } = req.body;

        const record = await ServiceRecord.findById(recordId).populate('serviceId');
        if (!record) {
            return res.status(404).json({ message: 'Service record not found' });
        }

        const amt = Number(amount);
        const newAmountPaid = record.amountPaid + amt;
        const cost = record.cost;

        if (newAmountPaid > cost) {
            return res.status(400).json({ message: `Payment exceeds balance. Max payable: ${cost - record.amountPaid} RWF` });
        }

        const payment = await Payment.create({
            recordId,
            amount: amt,
            receivedBy,
            paymentDate: paymentDate || Date.now()
        });

        let paymentStatus = 'Unpaid';
        if (newAmountPaid >= cost) paymentStatus = 'Paid';
        else if (newAmountPaid > 0) paymentStatus = 'Partial';

        await ServiceRecord.findByIdAndUpdate(
            recordId,
            { amountPaid: newAmountPaid, paymentStatus, paymentId: payment._id },
            { runValidators: false }
        );

        res.status(201).json(payment);
    } catch (error) {
        console.error('createPayment error:', error.message);
        res.status(500).json({ message: error.message || 'Server error processing payment' });
    }
};

// @desc    Get all payments
// @route   GET /api/payments
// @access  Private
const getPayments = async (req, res) => {
    try {
        const payments = await Payment.find({})
            .populate({
                path: 'recordId',
                populate: [
                    { path: 'carId' },
                    { path: 'serviceId' }
                ]
            })
            .sort({ paymentDate: -1 });
        res.json(payments);
    } catch (error) {
        console.error('getPayments error:', error.message);
        res.status(500).json({ message: 'Server error fetching payments' });
    }
};

// @desc    Delete a payment
// @route   DELETE /api/payments/:id
// @access  Private
const deletePayment = async (req, res) => {
    try {
        const payment = await Payment.findById(req.params.id);
        if (!payment) return res.status(404).json({ message: 'Payment not found' });

        // Update the associated ServiceRecord to subtract this amount
        const record = await ServiceRecord.findById(payment.recordId);
        if (record) {
            const newAmountPaid = Math.max(0, record.amountPaid - payment.amount);
            let paymentStatus = 'Unpaid';
            if (newAmountPaid >= record.cost) paymentStatus = 'Paid';
            else if (newAmountPaid > 0) paymentStatus = 'Partial';

            await ServiceRecord.findByIdAndUpdate(
                payment.recordId,
                { amountPaid: newAmountPaid, paymentStatus },
                { runValidators: false }
            );
        }

        await payment.deleteOne();
        res.json({ message: 'Payment removed and record balance updated' });
    } catch (error) {
        console.error('deletePayment error:', error.message);
        res.status(500).json({ message: 'Server error deleting payment' });
    }
};

module.exports = { createPayment, getPayments, deletePayment };
