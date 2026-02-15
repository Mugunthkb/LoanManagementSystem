
const bcrypt = require('bcryptjs');
const { User } = require('./src/models');
const sequelize = require('./src/config/database');
require('dotenv').config();

async function createAdmin() {
    try {
        await sequelize.authenticate();
        console.log('Database connected.');

        const hashedPassword = await bcrypt.hash('password123', 10);

        const [user, created] = await User.findOrCreate({
            where: { username: 'admin' },
            defaults: {
                password: hashedPassword,
                role: 'admin'
            }
        });

        if (created) {
            console.log('Admin user created successfully.');
            console.log('Username: admin');
            console.log('Password: password123');
        } else {
            console.log('Admin user already exists.');
        }

    } catch (error) {
        console.error('Error creating admin user:', error);
    } finally {
        await sequelize.close();
    }
}

createAdmin();
