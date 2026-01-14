# YAS CMS - Default User Accounts

## Default Login Credentials

The following accounts are created by default in the YAS CMS database:

### 1. Administrator Account
- **Email**: `admin@yas.com`
- **Password**: `password`
- **Role**: `admin`
- **Name**: John Doe
- **Permissions**: All permissions (`*`)
- **Access Level**: Full system access

**Capabilities:**
- Full access to all modules
- User management
- System configuration
- All CRUD operations

---

### 2. Doctor Account
- **Email**: `doctor@yas.com`
- **Password**: `password`
- **Role**: `doctor`
- **Name**: Dr. Williams
- **Permissions**: 
  - View and edit patients
  - View and edit medical records
  - View and edit appointments
  - View and edit consultations

**Capabilities:**
- Patient management
- Medical records management
- Consultation documentation
- Prescription management
- Appointment management

---

### 3. Nurse Account
- **Email**: `nurse@yas.com`
- **Password**: `password`
- **Role**: `nurse`
- **Name**: Nurse Mary
- **Permissions**:
  - View patients
  - View medical records
  - View and edit appointments
  - View and edit queue

**Capabilities:**
- View patient information
- Queue management
- Appointment status updates
- Patient check-in

---

## User Roles in YAS CMS

### Available Roles:

1. **admin**
   - Full system access
   - User management
   - System configuration
   - All permissions

2. **doctor**
   - Patient care management
   - Medical records
   - Consultations
   - Prescriptions

3. **nurse**
   - Patient care support
   - Queue management
   - Appointment assistance

4. **receptionist**
   - Patient registration
   - Appointment scheduling
   - Basic patient information access

5. **pharmacist**
   - Inventory management
   - Medicine dispensing
   - Prescription fulfillment

---

## Security Notes

⚠️ **IMPORTANT**: 
- These are **default demo accounts** for development/testing
- **CHANGE ALL PASSWORDS** before deploying to production
- The password hash in the database is for the word "password"
- In production, use strong, unique passwords
- Consider implementing password complexity requirements
- Enable two-factor authentication for admin accounts

---

## How to Login

1. Navigate to: `/auth/login`
2. Enter one of the email addresses above
3. Enter password: `password`
4. Click "Sign In"

---

## Adding New Users

To add new users to the system:

### Via Database (phpMyAdmin):
```sql
INSERT INTO `users` (`name`, `email`, `password_hash`, `role`, `is_active`) 
VALUES ('New User', 'user@yas.com', '$2y$10$...', 'doctor', 1);
```

**Note**: Password hash must be generated using bcrypt. Use PHP's `password_hash()` function:
```php
password_hash('your_password', PASSWORD_BCRYPT)
```

### Via Application (Future Feature):
- Admin users can add new users through the User Management interface
- This feature will be available in a future update

---

## Password Reset

To reset a password in the database:

```sql
UPDATE `users` 
SET `password_hash` = '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi' 
WHERE `email` = 'user@yas.com';
```

This sets the password back to: `password`

---

## Account Status

All default accounts are set to **active** (`is_active = 1`)

To deactivate an account:
```sql
UPDATE `users` SET `is_active` = 0 WHERE `email` = 'user@yas.com';
```

---

## Last Updated

- Schema Version: 1.0
- Created: 2024
- Last Modified: 2024
