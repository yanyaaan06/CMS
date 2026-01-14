# Environment Setup Instructions

## Step 1: Create .env File

Create a file named `.env` in the root directory of your project with the following content:

```
DB_HOST=localhost
DB_USER=root
DB_PASS=
DB_NAME=yas_clinic
```

**Important Notes:**
- Make sure `.env` is in the root directory (same level as `package.json`)
- The `DB_PASS` is empty (no password for root user in WAMP)
- If your database name is different, update `DB_NAME` accordingly

## Step 2: Install Dependencies

Make sure you have both `mysql2` and `dotenv` installed:

```bash
npm install mysql2 dotenv
```

## Step 3: Test the Connection

Run the test:

```bash
node db.js
```

**Expected Output:**
```
Database Connected
Connection test completed successfully
```

## Troubleshooting

If you see an error:
1. Make sure `.env` file exists in the root directory
2. Verify MySQL is running in WAMP
3. Check that database `yas_clinic` exists in phpMyAdmin
4. Verify the values in `.env` match your MySQL setup
