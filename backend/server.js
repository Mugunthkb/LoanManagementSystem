const app = require('./src/app');
const sequelize = require('./src/config/database');
const { User, Customer, Loan, Transaction } = require('./src/models');

const PORT = process.env.PORT || 5000;

// Sync database and start server
sequelize.sync({ alter: true }) // alter: true updates tables if models change (dev only)
    .then(() => {
        console.log('Database synced');
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((err) => {
        console.error('Failed to sync database:', err);
    });
