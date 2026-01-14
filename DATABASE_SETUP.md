# Database Connection Setup

## Step 1: Install Dependencies

Run this command to install mysql2 and dotenv:

```bash
npm install mysql2 dotenv
```

## Step 2: Create .env File

Create a `.env` file in the root directory with the following content:

```
DB_HOST=localhost
DB_USER=root
DB_PASS=
DB_NAME=yas_cms
```

**Note**: 
- If your database is named `yas_clinic` instead of `yas_cms`, change `DB_NAME` accordingly
- If your MySQL root user has a password, add it to `DB_PASS`
- Make sure `.env` is in your `.gitignore` file (it should be by default)

## Step 3: Test the Connection

Run the test script:

```bash
node test-db.js
```

Or test directly:

```bash
node db.js
```

## Expected Output

If successful, you should see:

```
🔌 Testing database connection...

✅ Database Connected Successfully!
📊 Connected to database: yas_cms
🖥️  Host: localhost
👤 User: root
✅ Test query executed successfully

🎉 Database connection test completed successfully!
```

## Troubleshooting

### Error: "Access denied for user 'root'@'localhost'"
- Check your MySQL root password in `.env` file
- Verify WAMP MySQL is running
- Try resetting MySQL password in phpMyAdmin

### Error: "Unknown database 'yas_cms'"
- Make sure you've imported the database schema in phpMyAdmin
- Check the database name matches in `.env` file
- Create the database manually if needed

### Error: "Can't connect to MySQL server"
- Make sure WAMP is running
- Check MySQL service is started in WAMP
- Verify MySQL port (default: 3306) is not blocked

## Using the Connection in Your Code

```javascript
const { pool } = require('./db');

// Example query
async function getPatients() {
    try {
        const [rows] = await pool.execute('SELECT * FROM patients LIMIT 10');
        return rows;
    } catch (error) {
        console.error('Database error:', error);
        throw error;
    }
}
```

## Files Created

- `db.js` - Database connection pool and test function
- `test-db.js` - Standalone test script
- `.env.example` - Template for environment variables
- `.env` - Your actual configuration (create this manually)
