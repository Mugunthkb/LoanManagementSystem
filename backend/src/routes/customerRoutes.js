const express = require('express');
const { createCustomer, getCustomers, getCustomerById } = require('../controllers/customerController');
const authMiddleware = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/', authMiddleware, createCustomer);
router.get('/', authMiddleware, getCustomers);
router.get('/:id', authMiddleware, getCustomerById);

module.exports = router;
