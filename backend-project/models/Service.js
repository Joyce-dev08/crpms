const mongoose = require('mongoose');

const serviceSchema = mongoose.Schema({
    serviceCode: {
        type: String,
        required: [true, 'Service code is required'],
        unique: true
    },
    serviceName: {
        type: String,
        required: [true, 'Service name is required']
    },
    servicePrice: {
        type: Number,
        required: [true, 'Service price is required'],
        min: [0, 'Price must be positive']
    },
    serviceDescription: {
        type: String
    }
}, {
    timestamps: true
});

const Service = mongoose.model('Service', serviceSchema);

module.exports = Service;
