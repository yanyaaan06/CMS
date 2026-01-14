// Simple test script to verify database connection
// Run with: node test-db.js

const { testConnection } = require('./db');

console.log('🔌 Testing database connection...\n');

testConnection()
    .then((success) => {
        if (success) {
            console.log('\n✅ All tests passed! Database is ready to use.');
            process.exit(0);
        } else {
            console.log('\n❌ Connection test failed. Please check your configuration.');
            process.exit(1);
        }
    })
    .catch((error) => {
        console.error('\n❌ Unexpected error:', error);
        process.exit(1);
    });
