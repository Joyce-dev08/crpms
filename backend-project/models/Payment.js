const mongoose = require('mongoose');

const paymentSchema = mongoose.Schema({
    recordId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'ServiceRecord',
        required: true
    },
    amount: {
        type: Number,
        required: [true, 'Amount is required'],
        min: [0, 'Amount must be positive']
    },
    paymentDate: {
        type: Date,
        default: Date.now
    },
    receivedBy: {
        type: String,
        required: [true, 'Receiver name is required']
    }
}, {
    timestamps: true
});

const Payment = mongoose.model('Payment', paymentSchema);

module.exports = Payment;

