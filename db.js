require('dotenv').config();
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(process.env.DB_NAME || 'expense_tracker', process.env.DB_USER || 'root', process.env.DB_PASSWORD, {
    host: process.env.DB_HOST || 'localhost',
    dialect: 'mysql'
});

sequelize.authenticate()
    .then(() => console.log('MySQL Database connected'))
    .catch(err => console.error('Error connecting to MySQL:', err));

module.exports = sequelize;
