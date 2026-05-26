const mongoose = require('mongoose');

const serviceRecordSchema = mongoose.Schema({
    carId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Car',
        required: true
    },
    serviceId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Service',
        required: true
    },
    serviceDate: {
        type: Date,
        default: Date.now
    },
    cost: {
        type: Number,
        required: [true, 'Service cost is required'],
        min: [0, 'Cost must be positive']
    },
    amountPaid: {
        type: Number,
        default: 0,
        min: [0, 'Amount paid must be positive']
    },
    paymentStatus: {
        type: String,
        enum: ['Paid', 'Partial', 'Unpaid'],
        default: 'Unpaid'
    },
    paymentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Payment'
    }
}, {
    timestamps: true
});

// Virtual field to calculate remaining amount
serviceRecordSchema.virtual('amountDue').get(function() {
    return this.cost - this.amountPaid;
});

// Pre-save hook to automatically update payment status
serviceRecordSchema.pre('save', async function() {
    if (this.amountPaid >= this.cost) {
        this.paymentStatus = 'Paid';
    } else if (this.amountPaid > 0) {
        this.paymentStatus = 'Partial';
    } else {
        this.paymentStatus = 'Unpaid';
    }
});

const ServiceRecord = mongoose.model('ServiceRecord', serviceRecordSchema);

module.exports = ServiceRecord;
