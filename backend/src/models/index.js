const sequelize = require('../config/database');
const User = require('./User');
const Customer = require('./Customer');
const Loan = require('./Loan');
const Transaction = require('./Transaction');

// Relationships
Customer.hasMany(Loan, { foreignKey: 'customerId', onDelete: 'CASCADE' });
Loan.belongsTo(Customer, { foreignKey: 'customerId' });

Loan.hasMany(Transaction, { foreignKey: 'loanId', onDelete: 'CASCADE' });
Transaction.belongsTo(Loan, { foreignKey: 'loanId' });

module.exports = {
    sequelize,
    User,
    Customer,
    Loan,
    Transaction,
};
