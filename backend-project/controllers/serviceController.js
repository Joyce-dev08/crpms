const Service = require('../models/Service');

const createService = async (req, res) => {
    try {
        const { serviceCode, serviceName, servicePrice, serviceDescription } = req.body;
        const serviceExists = await Service.findOne({ serviceCode });
        if (serviceExists) {
            return res.status(400).json({ message: 'Service code already exists' });
        }
        const service = await Service.create({ serviceCode, serviceName, servicePrice, serviceDescription });
        res.status(201).json(service);
    } catch (error) {
        console.error('createService error:', error.message);
        res.status(500).json({ message: error.message || 'Server error creating service' });
    }
};

const getServices = async (req, res) => {
    try {
        const services = await Service.find({}).sort({ serviceCode: 1 });
        res.json(services);
    } catch (error) {
        res.status(500).json({ message: 'Server error fetching services' });
    }
};

const updateService = async (req, res) => {
    try {
        const { serviceName, servicePrice, serviceDescription } = req.body;
        const updated = await Service.findByIdAndUpdate(
            req.params.id,
            { serviceName, servicePrice, serviceDescription },
            { new: true, runValidators: false }
        );
        if (!updated) return res.status(404).json({ message: 'Service not found' });
        res.json(updated);
    } catch (error) {
        console.error('updateService error:', error.message);
        res.status(500).json({ message: error.message || 'Server error updating service' });
    }
};

const deleteService = async (req, res) => {
    try {
        const service = await Service.findById(req.params.id);
        if (!service) return res.status(404).json({ message: 'Service not found' });
        await service.deleteOne();
        res.json({ message: 'Service removed' });
    } catch (error) {
        res.status(500).json({ message: 'Server error deleting service' });
    }
};

module.exports = { createService, getServices, updateService, deleteService };
