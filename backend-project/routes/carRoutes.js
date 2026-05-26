const express = require('express');
const router = express.Router();
const { createCar, getCars, updateCar, deleteCar } = require('../controllers/carController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
    .post(protect, createCar)
    .get(protect, getCars);

router.route('/:id')
    .put(protect, updateCar)
    .delete(protect, deleteCar);

module.exports = router;

