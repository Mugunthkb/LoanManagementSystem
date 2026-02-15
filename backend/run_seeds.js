const fs = require('fs');
const path = require('path');
const sequelize = require('./src/config/database');

async function runSeeds() {
    try {
        await sequelize.authenticate();
        console.log('Database connected...');

        const scripts = [
            'add_customers.sql',
            'add_loans.sql',
            'add_transactions.sql'
        ];

        console.log('Clearing existing data...');
        await sequelize.query('SET FOREIGN_KEY_CHECKS = 0');
        await sequelize.query('TRUNCATE TABLE Transactions');
        await sequelize.query('TRUNCATE TABLE Loans');
        await sequelize.query('TRUNCATE TABLE Customers');
        await sequelize.query('SET FOREIGN_KEY_CHECKS = 1');
        console.log('Tables truncated.');

        for (const script of scripts) {
            const filePath = path.join(__dirname, 'sql', script);
            console.log(`Reading ${script}...`);
            const sql = fs.readFileSync(filePath, 'utf8');

            console.log(`Executing ${script}...`);
            // Use raw query. We assume each file contains valid SQL.
            // If there are multiple statements, this might fail unless multipleStatements is enabled,
            // but our files define single multi-row INSERTs, so it should be fine.
            await sequelize.query(sql);
            console.log(`Executed ${script} successfully.`);
        }

        console.log('All seeds executed successfully.');
        process.exit(0);
    } catch (error) {
        console.error('Error running seeds:', error);
        process.exit(1);
    }
}

runSeeds();
