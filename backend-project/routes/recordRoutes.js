const express = require('express');
const router = express.Router();
const { createRecord, getRecords, getRecordById, updateRecord, deleteRecord } = require('../controllers/recordController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
    .post(protect, createRecord)
    .get(protect, getRecords);

router.route('/:id')
    .get(protect, getRecordById)
    .put(protect, updateRecord)
    .delete(protect, deleteRecord);

module.exports = router;
