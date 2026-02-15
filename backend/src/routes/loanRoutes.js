const express = require('express');
const { createLoan, getLoans, getLoanById, repayLoan } = require('../controllers/loanController');
const authMiddleware = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/', authMiddleware, createLoan);
router.get('/', authMiddleware, getLoans);
router.get('/:id', authMiddleware, getLoanById);
router.post('/:id/repay', authMiddleware, repayLoan);

module.exports = router;
