const Car = require('../models/Car');

const createCar = async (req, res) => {
    try {
        const { plateNumber, type, model, manufacturingYear, driverPhone, mechanicName } = req.body;
        const carExists = await Car.findOne({ plateNumber });
        if (carExists) {
            return res.status(400).json({ message: 'Car with this plate number already exists' });
        }
        const car = await Car.create({ plateNumber, type, model, manufacturingYear, driverPhone, mechanicName });
        res.status(201).json(car);
    } catch (error) {
        console.error('createCar error:', error.message);
        res.status(500).json({ message: error.message || 'Server error registering car' });
    }
};

const getCars = async (req, res) => {
    try {
        const cars = await Car.find({}).sort({ createdAt: -1 });
        res.json(cars);
    } catch (error) {
        res.status(500).json({ message: 'Server error fetching cars' });
    }
};

const updateCar = async (req, res) => {
    try {
        const { type, model, manufacturingYear, driverPhone, mechanicName } = req.body;
        const updated = await Car.findByIdAndUpdate(
            req.params.id,
            { type, model, manufacturingYear, driverPhone, mechanicName },
            { new: true, runValidators: false }
        );
        if (!updated) return res.status(404).json({ message: 'Car not found' });
        res.json(updated);
    } catch (error) {
        console.error('updateCar error:', error.message);
        res.status(500).json({ message: error.message || 'Server error updating car' });
    }
};

const deleteCar = async (req, res) => {
    try {
        const car = await Car.findById(req.params.id);
        if (!car) return res.status(404).json({ message: 'Car not found' });
        await car.deleteOne();
        res.json({ message: 'Car removed' });
    } catch (error) {
        res.status(500).json({ message: 'Server error deleting car' });
    }
};

module.exports = { createCar, getCars, updateCar, deleteCar };
