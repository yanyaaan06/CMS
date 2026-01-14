# Executive Management Dashboard Setup

## Overview

The Executive Management Dashboard is a responsive React component with full CRUD integration to MySQL database.

## Features

✅ **Read**: Fetches data from MySQL `approvals` table  
✅ **Update**: Approve/Reject buttons update records in MySQL  
✅ **Delete**: Archive option for old requests  
✅ **Responsive**: Desktop table view, mobile card view  
✅ **Design**: Deep Navy (#2c3e50) and Mint Green (#10b981) theme

## Database Setup

**Important**: Make sure your database name matches!

- If your database is named `yas_clinic`, update `.env`:
  ```
  DB_NAME=yas_clinic
  ```

- If your database is named `yas_cms`, update `.env`:
  ```
  DB_NAME=yas_cms
  ```

The `approvals` table should have these columns:
- `id` (INT AUTO_INCREMENT PRIMARY KEY)
- `request_type` (VARCHAR)
- `status` (ENUM: 'Pending', 'Approved', 'Rejected')
- `requester_name` (VARCHAR)
- `amount` (DECIMAL, nullable)
- `description` (TEXT, nullable)
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

## API Routes Created

1. **GET `/api/approvals`** - Fetch all approvals
2. **POST `/api/approvals`** - Create new approval
3. **PUT `/api/approvals/[id]`** - Update approval (Approve/Reject)
4. **DELETE `/api/approvals/[id]`** - Archive approval

## Component Features

### Desktop View (>768px)
- Full table with all columns
- Inline action buttons
- Hover effects

### Mobile View (<768px)
- Stacked card layout
- Easy-to-read information
- Full-width action buttons
- Touch-friendly interface

## Usage

The dashboard is automatically integrated into the home page (`/`). 

To use it on a different page:

```tsx
import ExecutiveManagementDashboard from '@/components/ExecutiveManagementDashboard';

export default function MyPage() {
  return <ExecutiveManagementDashboard />;
}
```

## Testing

1. Make sure MySQL is running in WAMP
2. Verify database connection in `.env` file
3. Ensure `approvals` table exists in your database
4. Visit `http://localhost:3000` to see the dashboard
5. Test Approve/Reject/Archive buttons

## Troubleshooting

**Error: "Failed to fetch approvals"**
- Check database connection in `.env`
- Verify database name matches
- Ensure MySQL is running

**Error: "Table doesn't exist"**
- Import the database schema from `database/complete_schema_phpmyadmin.sql`
- Verify table name is `approvals` (lowercase)

**Buttons not working**
- Check browser console for errors
- Verify API routes are accessible
- Check network tab for failed requests
