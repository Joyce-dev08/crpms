const express = require('express');
const router = express.Router();
const { createPayment, getPayments, deletePayment } = require('../controllers/paymentController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
    .post(protect, createPayment)
    .get(protect, getPayments);

router.route('/:id')
    .delete(protect, deletePayment);

module.exports = router;
