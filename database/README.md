# YAS CMS Database Schema

This directory contains the MySQL database schema for the YAS Clinic Management System.

## Files

- `schema.sql` - Complete database schema with tables, views, stored procedures, and sample data

## Installation

1. Make sure MySQL is installed and running
2. Run the schema file:

```bash
mysql -u root -p < schema.sql
```

Or using MySQL command line:

```sql
SOURCE database/schema.sql;
```

## Database Structure

### Core Tables

1. **patients** - Patient registration and demographics
2. **appointments** - Appointment scheduling and queue management
3. **inventory** - Medicine inventory and stock management
4. **approvals** - Executive management approval requests
5. **users** - User accounts and authentication
6. **user_permissions** - Role-based access control
7. **medical_records** - Electronic Medical Records (EMR)
8. **prescriptions** - Prescription management
9. **dispensing** - Medicine dispensing records
10. **billing** - Billing and invoicing
11. **billing_items** - Individual billing line items
12. **audit_logs** - System audit trail

### Views

- `v_appointments_today` - Active appointments for today
- `v_low_stock_items` - Inventory items below reorder point
- `v_pending_approvals` - Pending approval requests

### Stored Procedures

- `sp_get_patient_appointments` - Retrieve all appointments for a patient
- `sp_update_appointment_status` - Update appointment status with automatic timestamp handling
- `sp_dispense_medicine` - Dispense medicine with stock validation

## Default Credentials

Default users are created with the following credentials (password: `password`):

- **Admin**: admin@yas.com
- **Doctor**: doctor@yas.com
- **Nurse**: nurse@yas.com

**⚠️ IMPORTANT**: Change default passwords in production!

## Notes

- All tables include `created_at` and `updated_at` timestamps
- Foreign keys are properly defined with CASCADE/SET NULL where appropriate
- Indexes are created on frequently queried columns
- The schema uses UTF8MB4 character set for full Unicode support
- All monetary values use DECIMAL(10,2) for precision

## Connection String Example

```javascript
// Node.js / Next.js
const connection = {
  host: 'localhost',
  user: 'root',
  password: 'your_password',
  database: 'yas_cms',
  charset: 'utf8mb4'
};
```
