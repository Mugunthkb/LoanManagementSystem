const { Loan, Transaction, Customer } = require('../models');
const sequelize = require('../config/database');

exports.createLoan = async (req, res) => {
    const t = await sequelize.transaction();
    try {
        const { customerId, amount, interestRate, duration, startDate } = req.body;

        const principal = parseFloat(amount);
        const rate = parseFloat(interestRate);
        const months = parseInt(duration);

        // Interest Calculation Logic: Monthly Interest = (Loan Amount * Interest Rate) / 100
        // Assuming Interest Rate is provided as a percentage (e.g., 2 for 2%)
        const monthlyInterest = (principal * rate) / 100;
        const totalInterest = monthlyInterest * months;
        const remainingAmount = principal + totalInterest;

        const loan = await Loan.create({
            customerId,
            amount: principal,
            interestRate: rate,
            duration: months,
            startDate,
            principalAmount: principal,
            monthlyInterest,
            totalInterest,
            paidAmount: 0,
            remainingAmount,
            status: 'active'
        }, { transaction: t });

        // Transaction Rule: Loan Disbursement -> Debit
        await Transaction.create({
            loanId: loan.id,
            type: 'debit',
            amount: principal,
            description: 'Loan Disbursement'
        }, { transaction: t });

        await t.commit();
        res.status(201).json(loan);
    } catch (error) {
        await t.rollback();
        res.status(500).json({ error: error.message });
    }
};

exports.getLoans = async (req, res) => {
    try {
        const loans = await Loan.findAll({ include: [Customer] });
        res.json(loans);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getLoanById = async (req, res) => {
    try {
        const loan = await Loan.findByPk(req.params.id, {
            include: [Customer, { model: Transaction, as: 'Transactions' }]
        });
        if (!loan) return res.status(404).json({ error: 'Loan not found' });
        res.json(loan);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.repayLoan = async (req, res) => {
    const t = await sequelize.transaction();
    try {
        const { id } = req.params;
        const { amount } = req.body;
        const repaymentAmount = parseFloat(amount);

        const loan = await Loan.findByPk(id, { transaction: t });
        if (!loan) {
            await t.rollback();
            return res.status(404).json({ error: 'Loan not found' });
        }

        if (loan.status === 'closed') {
            await t.rollback();
            return res.status(400).json({ error: 'Loan is already closed' });
        }

        loan.paidAmount = parseFloat(loan.paidAmount) + repaymentAmount;
        loan.remainingAmount = parseFloat(loan.remainingAmount) - repaymentAmount;

        if (loan.remainingAmount <= 0) {
            loan.remainingAmount = 0;
            loan.status = 'closed';
        }

        await loan.save({ transaction: t });

        // Transaction Rule: Loan Repayment -> Credit
        await Transaction.create({
            loanId: loan.id,
            type: 'credit',
            amount: repaymentAmount,
            description: 'Loan Repayment'
        }, { transaction: t });

        await t.commit();
        res.json(loan);
    } catch (error) {
        await t.rollback();
        res.status(500).json({ error: error.message });
    }
}
