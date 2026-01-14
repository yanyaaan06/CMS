# How to Import YAS CMS Database into phpMyAdmin

## Step-by-Step Instructions

### Method 1: Import via phpMyAdmin Interface (Recommended)

1. **Open phpMyAdmin**
   - Navigate to `http://localhost/phpmyadmin` (or your phpMyAdmin URL)
   - Login with your MySQL credentials

2. **Create Database**
   - Click on "New" in the left sidebar
   - Enter database name: `yas_cms`
   - Select collation: `utf8mb4_unicode_ci`
   - Click "Create"

3. **Select the Database**
   - Click on `yas_cms` in the left sidebar to select it

4. **Import SQL File**
   - Click on the "Import" tab at the top
   - Click "Choose File" button
   - Select the file: `yas_cms_phpmyadmin.sql`
   - Make sure "Format" is set to "SQL"
   - Click "Go" button at the bottom

5. **Verify Import**
   - Check the left sidebar - you should see all tables created
   - Click on any table to verify the structure

### Method 2: Using SQL Tab (Alternative)

1. **Open phpMyAdmin** and login

2. **Create Database**
   - Click "New" → Enter `yas_cms` → Select `utf8mb4_unicode_ci` → Click "Create"

3. **Select Database**
   - Click on `yas_cms` in the left sidebar

4. **Open SQL Tab**
   - Click on the "SQL" tab at the top

5. **Copy and Paste**
   - Open `yas_cms_phpmyadmin.sql` in a text editor
   - Copy the entire contents
   - Paste into the SQL text area in phpMyAdmin
   - Click "Go"

### Troubleshooting

**If you get foreign key errors:**
- Make sure you're importing into an empty database
- Import tables in order (they're already in the correct order in the file)
- If errors persist, temporarily disable foreign key checks:
  ```sql
  SET FOREIGN_KEY_CHECKS=0;
  -- (paste your SQL here)
  SET FOREIGN_KEY_CHECKS=1;
  ```

**If you get syntax errors:**
- Make sure you're using MySQL 5.7+ or MariaDB 10.2+
- Check that the file encoding is UTF-8
- Try importing in smaller chunks if the file is too large

**If tables don't appear:**
- Refresh the page (F5)
- Check the "Structure" tab to see if tables were created
- Look for error messages at the bottom of the import page

### Verification Checklist

After import, verify:

- [ ] Database `yas_cms` exists
- [ ] All 12 tables are created:
  - [ ] patients
  - [ ] appointments
  - [ ] inventory
  - [ ] approvals
  - [ ] users
  - [ ] user_permissions
  - [ ] medical_records
  - [ ] prescriptions
  - [ ] dispensing
  - [ ] billing
  - [ ] billing_items
  - [ ] audit_logs
- [ ] Default users are inserted (check users table)
- [ ] Sample inventory items are inserted (check inventory table)

### Default Login Credentials

After import, you can login with:

- **Admin**: admin@yas.com / password
- **Doctor**: doctor@yas.com / password  
- **Nurse**: nurse@yas.com / password

⚠️ **IMPORTANT**: Change these passwords in production!

### File Location

The SQL file is located at:
```
database/yas_cms_phpmyadmin.sql
```

### Need Help?

If you encounter any issues:
1. Check the error message in phpMyAdmin
2. Verify your MySQL version (should be 5.7+)
3. Make sure you have proper permissions to create databases and tables
4. Check that InnoDB engine is available (it's the default in most installations)
