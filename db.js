const mysql = require('mysql2/promise');
require('dotenv').config();

// Database connection configuration from .env file
const dbConfig = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASS || '',
    database: process.env.DB_NAME || 'yas_clinic'
};

// Create connection pool
const pool = mysql.createPool({
    ...dbConfig,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Test connection function
async function testConnection() {
    try {
        const connection = await pool.getConnection();
        console.log('Database Connected');
        connection.release();
        return connection;
    } catch (error) {
        console.error('Database connection error:', error.message);
        throw error;
    }
}

// Export pool and test function
module.exports = {
    pool,
    testConnection
};

// Test connection if running directly
if (require.main === module) {
    testConnection()
        .then(() => {
            console.log('Connection test completed successfully');
            process.exit(0);
        })
        .catch((error) => {
            console.error('Connection test failed:', error.message);
            process.exit(1);
        });
}
