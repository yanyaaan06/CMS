# YAS - Clinic Management System (CMS)

## Project Description

The YAS Clinic Management System (CMS) is designed to digitize clinic operations, replacing manual or spreadsheet-based processes with an integrated digital platform. The system aims to improve patient care, workflow efficiency, data accuracy, reporting, and regulatory compliance through comprehensive digital transformation.

## Project Scope

### In Scope Modules:

1. **Electronic Patient Registration** ✅
   - Complete patient registration with demographics, contact information, and emergency contacts
   - Blood type and known allergies tracking with high-visibility alerts
   - Registration lifecycle management

2. **Electronic Medical Records (EMR)** 🔄
   - Digital patient medical records
   - Consultation documentation
   - Treatment history and notes
   - Medical history tracking

3. **Consultation & Treatment Documentation** 🔄
   - Detailed consultation notes
   - Treatment plans and prescriptions
   - Diagnosis documentation
   - Follow-up scheduling

4. **Appointment Scheduling & Queue Management** ✅
   - Live status tracking (Waiting, With Nurse, With Doctor, Completed)
   - Real-time queue management
   - Priority flag for emergency cases
   - Dashboard integration

5. **Medicine Inventory & Dispensing** 🔄
   - Medicine stock management
   - Inventory tracking and alerts
   - Dispensing records
   - Stock level monitoring

6. **Standard Clinic Reports & Analytics** 🔄
   - Performance metrics and trends
   - Patient statistics
   - Operational reports
   - Data visualization

7. **User Access Control and Security** 🔄
   - Role-based access control
   - User authentication
   - Permission management
   - Audit logging

## Features

- **Modern UI/UX**: Clean design with navy blue headers, white cards, and mint green accents
- **Real-time Updates**: Live status tracking and queue management
- **Priority Management**: Emergency case prioritization
- **Comprehensive Reporting**: Analytics and performance metrics
- **Secure Access**: User authentication and role-based permissions

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Charts**: Recharts
- **State Management**: React Context API

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
CMS/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout with Navbar and Sidebar
│   ├── page.tsx           # Home page (Executive Management Approval)
│   ├── dashboard/         # Dashboard module
│   ├── patients/          # Patient Registration module
│   ├── appointments/      # Appointment & Queue Management
│   ├── medical-records/   # EMR module
│   ├── inventory/         # Medicine Inventory & Dispensing
│   ├── reports/           # Reports & Analytics
│   └── [other modules]/
├── components/            # React components
│   ├── Navbar.tsx        # Top navigation bar
│   ├── Sidebar.tsx       # Sidebar navigation
│   └── [module components]/
├── contexts/              # React Context providers
│   └── AppointmentsContext.tsx
└── package.json          # Dependencies
```

## System Goals

- **Improve Patient Care**: Streamlined workflows and comprehensive patient records
- **Workflow Efficiency**: Digital processes replacing manual operations
- **Data Accuracy**: Centralized data management with validation
- **Reporting**: Standard clinic reports and analytics
- **Regulatory Compliance**: Secure, auditable medical records

## Color Palette

- **Navy Blue**: `#2c3e50` (Headers)
- **Mint Green**: `#10b981` (Accents, buttons)
- **Teal**: `#14b8a6` (Alternative accent)
- **White**: Cards and backgrounds
- **Gray**: `#f9fafb` (Page background)

## Typography

- **Headings**: Bold, sans-serif, uppercase tracking-wide
- **Body**: System font stack with smooth rendering

## Module Status

- ✅ Completed
- 🔄 In Progress
- ⏳ Planned
