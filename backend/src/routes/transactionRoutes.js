const express = require('express');
const { getAllTransactions } = require('../controllers/transactionController');
const authMiddleware = require('../middleware/authMiddleware');
const router = express.Router();

router.get('/', authMiddleware, getAllTransactions);

module.exports = router;
