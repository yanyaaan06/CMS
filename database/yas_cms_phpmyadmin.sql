-- =====================================================
-- YAS Clinic Management System (CMS) - MySQL Schema
-- Optimized for phpMyAdmin Import
-- =====================================================
-- Database: yas_cms
-- Version: 1.0
-- Created: 2024
-- =====================================================

-- Note: Create database 'yas_cms' in phpMyAdmin first, or change USE statement below

-- =====================================================
-- TABLE: patients
-- =====================================================
CREATE TABLE IF NOT EXISTS `patients` (
    `id` INT(11) AUTO_INCREMENT PRIMARY KEY,
    `patient_id` VARCHAR(20) UNIQUE NOT NULL COMMENT 'Unique patient identifier (e.g., P001)',
    `full_name` VARCHAR(255) NOT NULL,
    `middle_name` VARCHAR(100) DEFAULT NULL,
    `dob` DATE NOT NULL,
    `gender` ENUM('Male', 'Female', 'Other', 'Prefer not to say') NOT NULL,
    `blood_type` ENUM('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'Unknown') NOT NULL,
    `allergies` TEXT COMMENT 'Comma-separated list of known allergies',
    `email` VARCHAR(255) DEFAULT NULL,
    `phone` VARCHAR(20) NOT NULL,
    `alternate_phone` VARCHAR(20) DEFAULT NULL,
    `address` TEXT NOT NULL,
    `city` VARCHAR(100) NOT NULL,
    `state` VARCHAR(100) NOT NULL,
    `zip_code` VARCHAR(20) NOT NULL,
    `country` VARCHAR(100) NOT NULL DEFAULT 'USA',
    `emergency_contact_name` VARCHAR(255) NOT NULL,
    `emergency_contact_relationship` VARCHAR(50) NOT NULL,
    `emergency_contact_phone` VARCHAR(20) NOT NULL,
    `emergency_contact_email` VARCHAR(255) DEFAULT NULL,
    `next_of_kin_name` VARCHAR(255) NOT NULL,
    `next_of_kin_relationship` VARCHAR(50) NOT NULL,
    `next_of_kin_phone` VARCHAR(20) NOT NULL,
    `next_of_kin_address` TEXT NOT NULL,
    `registration_status` ENUM('draft', 'submitted', 'approved', 'active') DEFAULT 'draft',
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Add indexes for patients table
ALTER TABLE `patients` ADD INDEX `idx_patient_id` (`patient_id`);
ALTER TABLE `patients` ADD INDEX `idx_full_name` (`full_name`);
ALTER TABLE `patients` ADD INDEX `idx_phone` (`phone`);
ALTER TABLE `patients` ADD INDEX `idx_email` (`email`);

-- =====================================================
-- TABLE: appointments
-- =====================================================
CREATE TABLE IF NOT EXISTS `appointments` (
    `id` INT(11) AUTO_INCREMENT PRIMARY KEY,
    `patient_id` INT(11) NOT NULL,
    `appointment_time` TIME NOT NULL,
    `appointment_date` DATE NOT NULL,
    `status` ENUM('waiting', 'with-nurse', 'with-doctor', 'completed') DEFAULT 'waiting',
    `priority` TINYINT(1) DEFAULT 0 COMMENT 'Emergency flag (0=false, 1=true)',
    `reason` VARCHAR(255) NOT NULL,
    `doctor_name` VARCHAR(255) DEFAULT NULL,
    `nurse_name` VARCHAR(255) DEFAULT NULL,
    `check_in_time` DATETIME DEFAULT NULL,
    `check_out_time` DATETIME DEFAULT NULL,
    `notes` TEXT DEFAULT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Add indexes and foreign key for appointments table
ALTER TABLE `appointments` ADD INDEX `idx_patient_id` (`patient_id`);
ALTER TABLE `appointments` ADD INDEX `idx_appointment_date` (`appointment_date`);
ALTER TABLE `appointments` ADD INDEX `idx_status` (`status`);
ALTER TABLE `appointments` ADD INDEX `idx_priority` (`priority`);
ALTER TABLE `appointments` ADD INDEX `idx_check_in_time` (`check_in_time`);
ALTER TABLE `appointments` ADD CONSTRAINT `fk_appointments_patient` FOREIGN KEY (`patient_id`) REFERENCES `patients` (`id`) ON DELETE CASCADE;

-- =====================================================
-- TABLE: inventory
-- =====================================================
CREATE TABLE IF NOT EXISTS `inventory` (
    `id` INT(11) AUTO_INCREMENT PRIMARY KEY,
    `item_name` VARCHAR(255) NOT NULL,
    `generic_name` VARCHAR(255) DEFAULT NULL,
    `category` VARCHAR(100) NOT NULL COMMENT 'e.g., Analgesic, Antibiotic, NSAID',
    `stock_level` INT(11) NOT NULL DEFAULT 0,
    `reorder_point` INT(11) NOT NULL DEFAULT 10,
    `max_stock` INT(11) NOT NULL DEFAULT 100,
    `unit` VARCHAR(50) NOT NULL DEFAULT 'Tablets' COMMENT 'Tablets, Capsules, Bottles, etc.',
    `unit_price` DECIMAL(10,2) NOT NULL,
    `expiry_date` DATE DEFAULT NULL,
    `supplier` VARCHAR(255) DEFAULT NULL,
    `batch_number` VARCHAR(100) DEFAULT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Add indexes for inventory table
ALTER TABLE `inventory` ADD INDEX `idx_item_name` (`item_name`);
ALTER TABLE `inventory` ADD INDEX `idx_category` (`category`);
ALTER TABLE `inventory` ADD INDEX `idx_stock_level` (`stock_level`);
ALTER TABLE `inventory` ADD INDEX `idx_expiry_date` (`expiry_date`);

-- =====================================================
-- TABLE: approvals
-- =====================================================
CREATE TABLE IF NOT EXISTS `approvals` (
    `id` INT(11) AUTO_INCREMENT PRIMARY KEY,
    `request_type` VARCHAR(100) NOT NULL COMMENT 'e.g., Patient Registration, Budget Allocation, Staff Hiring',
    `status` ENUM('Pending', 'Approved', 'Rejected') DEFAULT 'Pending',
    `requester_name` VARCHAR(255) NOT NULL,
    `amount` DECIMAL(10,2) DEFAULT NULL COMMENT 'Optional amount for financial requests',
    `description` TEXT DEFAULT NULL,
    `requested_by` INT(11) DEFAULT NULL COMMENT 'User ID who made the request',
    `approved_by` INT(11) DEFAULT NULL COMMENT 'User ID who approved/rejected',
    `approval_date` DATETIME DEFAULT NULL,
    `notes` TEXT DEFAULT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Add indexes for approvals table
ALTER TABLE `approvals` ADD INDEX `idx_status` (`status`);
ALTER TABLE `approvals` ADD INDEX `idx_request_type` (`request_type`);
ALTER TABLE `approvals` ADD INDEX `idx_requester_name` (`requester_name`);
ALTER TABLE `approvals` ADD INDEX `idx_created_at` (`created_at`);

-- =====================================================
-- TABLE: users
-- =====================================================
CREATE TABLE IF NOT EXISTS `users` (
    `id` INT(11) AUTO_INCREMENT PRIMARY KEY,
    `name` VARCHAR(255) NOT NULL,
    `email` VARCHAR(255) UNIQUE NOT NULL,
    `password_hash` VARCHAR(255) NOT NULL,
    `role` ENUM('admin', 'doctor', 'nurse', 'receptionist', 'pharmacist') NOT NULL,
    `phone` VARCHAR(20) DEFAULT NULL,
    `department` VARCHAR(100) DEFAULT NULL,
    `is_active` TINYINT(1) DEFAULT 1,
    `last_login` DATETIME DEFAULT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Add indexes for users table
ALTER TABLE `users` ADD INDEX `idx_email` (`email`);
ALTER TABLE `users` ADD INDEX `idx_role` (`role`);

-- =====================================================
-- TABLE: user_permissions
-- =====================================================
CREATE TABLE IF NOT EXISTS `user_permissions` (
    `id` INT(11) AUTO_INCREMENT PRIMARY KEY,
    `user_id` INT(11) NOT NULL,
    `permission` VARCHAR(100) NOT NULL COMMENT 'e.g., view:patients, edit:medical-records',
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Add indexes and foreign key for user_permissions table
ALTER TABLE `user_permissions` ADD UNIQUE KEY `unique_user_permission` (`user_id`, `permission`);
ALTER TABLE `user_permissions` ADD INDEX `idx_user_id` (`user_id`);
ALTER TABLE `user_permissions` ADD INDEX `idx_permission` (`permission`);
ALTER TABLE `user_permissions` ADD CONSTRAINT `fk_user_permissions_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

-- =====================================================
-- TABLE: medical_records
-- =====================================================
CREATE TABLE IF NOT EXISTS `medical_records` (
    `id` INT(11) AUTO_INCREMENT PRIMARY KEY,
    `patient_id` INT(11) NOT NULL,
    `record_date` DATE NOT NULL,
    `doctor_name` VARCHAR(255) NOT NULL,
    `chief_complaint` TEXT NOT NULL,
    `history_of_present_illness` TEXT DEFAULT NULL,
    `physical_examination` TEXT DEFAULT NULL,
    `diagnosis` TEXT NOT NULL,
    `treatment_plan` TEXT DEFAULT NULL,
    `clinical_notes` TEXT DEFAULT NULL,
    `created_by` INT(11) DEFAULT NULL COMMENT 'User ID who created the record',
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Add indexes and foreign key for medical_records table
ALTER TABLE `medical_records` ADD INDEX `idx_patient_id` (`patient_id`);
ALTER TABLE `medical_records` ADD INDEX `idx_record_date` (`record_date`);
ALTER TABLE `medical_records` ADD INDEX `idx_doctor_name` (`doctor_name`);
ALTER TABLE `medical_records` ADD CONSTRAINT `fk_medical_records_patient` FOREIGN KEY (`patient_id`) REFERENCES `patients` (`id`) ON DELETE CASCADE;

-- =====================================================
-- TABLE: prescriptions
-- =====================================================
CREATE TABLE IF NOT EXISTS `prescriptions` (
    `id` INT(11) AUTO_INCREMENT PRIMARY KEY,
    `medical_record_id` INT(11) NOT NULL,
    `patient_id` INT(11) NOT NULL,
    `medicine_name` VARCHAR(255) NOT NULL,
    `dosage` VARCHAR(100) NOT NULL COMMENT 'e.g., 500mg',
    `frequency` VARCHAR(100) NOT NULL COMMENT 'e.g., Twice daily',
    `duration` VARCHAR(100) NOT NULL COMMENT 'e.g., 7 days',
    `quantity` INT(11) NOT NULL,
    `instructions` TEXT DEFAULT NULL,
    `prescribed_by` VARCHAR(255) NOT NULL COMMENT 'Doctor name',
    `prescribed_date` DATE NOT NULL,
    `status` ENUM('prescribed', 'dispensed', 'completed', 'cancelled') DEFAULT 'prescribed',
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Add indexes and foreign keys for prescriptions table
ALTER TABLE `prescriptions` ADD INDEX `idx_patient_id` (`patient_id`);
ALTER TABLE `prescriptions` ADD INDEX `idx_medical_record_id` (`medical_record_id`);
ALTER TABLE `prescriptions` ADD INDEX `idx_status` (`status`);
ALTER TABLE `prescriptions` ADD CONSTRAINT `fk_prescriptions_medical_record` FOREIGN KEY (`medical_record_id`) REFERENCES `medical_records` (`id`) ON DELETE CASCADE;
ALTER TABLE `prescriptions` ADD CONSTRAINT `fk_prescriptions_patient` FOREIGN KEY (`patient_id`) REFERENCES `patients` (`id`) ON DELETE CASCADE;

-- =====================================================
-- TABLE: dispensing
-- =====================================================
CREATE TABLE IF NOT EXISTS `dispensing` (
    `id` INT(11) AUTO_INCREMENT PRIMARY KEY,
    `prescription_id` INT(11) NOT NULL,
    `inventory_id` INT(11) NOT NULL,
    `quantity_dispensed` INT(11) NOT NULL,
    `dispensed_by` INT(11) DEFAULT NULL COMMENT 'User ID (pharmacist)',
    `dispensed_date` DATETIME NOT NULL,
    `notes` TEXT DEFAULT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Add indexes and foreign keys for dispensing table
ALTER TABLE `dispensing` ADD INDEX `idx_prescription_id` (`prescription_id`);
ALTER TABLE `dispensing` ADD INDEX `idx_inventory_id` (`inventory_id`);
ALTER TABLE `dispensing` ADD INDEX `idx_dispensed_date` (`dispensed_date`);
ALTER TABLE `dispensing` ADD CONSTRAINT `fk_dispensing_prescription` FOREIGN KEY (`prescription_id`) REFERENCES `prescriptions` (`id`) ON DELETE CASCADE;
ALTER TABLE `dispensing` ADD CONSTRAINT `fk_dispensing_inventory` FOREIGN KEY (`inventory_id`) REFERENCES `inventory` (`id`) ON DELETE RESTRICT;

-- =====================================================
-- TABLE: billing
-- =====================================================
CREATE TABLE IF NOT EXISTS `billing` (
    `id` INT(11) AUTO_INCREMENT PRIMARY KEY,
    `patient_id` INT(11) NOT NULL,
    `appointment_id` INT(11) DEFAULT NULL,
    `medical_record_id` INT(11) DEFAULT NULL,
    `bill_date` DATE NOT NULL,
    `total_amount` DECIMAL(10,2) NOT NULL,
    `paid_amount` DECIMAL(10,2) DEFAULT 0.00,
    `balance` DECIMAL(10,2) NOT NULL,
    `status` ENUM('pending', 'partial', 'paid', 'cancelled') DEFAULT 'pending',
    `payment_method` VARCHAR(50) DEFAULT NULL,
    `payment_date` DATETIME DEFAULT NULL,
    `notes` TEXT DEFAULT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Add indexes and foreign keys for billing table
ALTER TABLE `billing` ADD INDEX `idx_patient_id` (`patient_id`);
ALTER TABLE `billing` ADD INDEX `idx_status` (`status`);
ALTER TABLE `billing` ADD INDEX `idx_bill_date` (`bill_date`);
ALTER TABLE `billing` ADD CONSTRAINT `fk_billing_patient` FOREIGN KEY (`patient_id`) REFERENCES `patients` (`id`) ON DELETE CASCADE;
ALTER TABLE `billing` ADD CONSTRAINT `fk_billing_appointment` FOREIGN KEY (`appointment_id`) REFERENCES `appointments` (`id`) ON DELETE SET NULL;
ALTER TABLE `billing` ADD CONSTRAINT `fk_billing_medical_record` FOREIGN KEY (`medical_record_id`) REFERENCES `medical_records` (`id`) ON DELETE SET NULL;

-- =====================================================
-- TABLE: billing_items
-- =====================================================
CREATE TABLE IF NOT EXISTS `billing_items` (
    `id` INT(11) AUTO_INCREMENT PRIMARY KEY,
    `billing_id` INT(11) NOT NULL,
    `item_description` VARCHAR(255) NOT NULL,
    `quantity` INT(11) DEFAULT 1,
    `unit_price` DECIMAL(10,2) NOT NULL,
    `total_price` DECIMAL(10,2) NOT NULL,
    `item_type` ENUM('consultation', 'medicine', 'procedure', 'other') NOT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Add indexes and foreign key for billing_items table
ALTER TABLE `billing_items` ADD INDEX `idx_billing_id` (`billing_id`);
ALTER TABLE `billing_items` ADD CONSTRAINT `fk_billing_items_billing` FOREIGN KEY (`billing_id`) REFERENCES `billing` (`id`) ON DELETE CASCADE;

-- =====================================================
-- TABLE: audit_logs
-- =====================================================
CREATE TABLE IF NOT EXISTS `audit_logs` (
    `id` INT(11) AUTO_INCREMENT PRIMARY KEY,
    `user_id` INT(11) DEFAULT NULL,
    `action` VARCHAR(100) NOT NULL COMMENT 'e.g., CREATE_PATIENT, UPDATE_APPOINTMENT',
    `table_name` VARCHAR(100) NOT NULL,
    `record_id` INT(11) DEFAULT NULL,
    `old_values` JSON DEFAULT NULL,
    `new_values` JSON DEFAULT NULL,
    `ip_address` VARCHAR(45) DEFAULT NULL,
    `user_agent` TEXT DEFAULT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Add indexes and foreign key for audit_logs table
ALTER TABLE `audit_logs` ADD INDEX `idx_user_id` (`user_id`);
ALTER TABLE `audit_logs` ADD INDEX `idx_action` (`action`);
ALTER TABLE `audit_logs` ADD INDEX `idx_table_name` (`table_name`);
ALTER TABLE `audit_logs` ADD INDEX `idx_created_at` (`created_at`);
ALTER TABLE `audit_logs` ADD CONSTRAINT `fk_audit_logs_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL;

-- =====================================================
-- INSERT DEFAULT DATA
-- =====================================================

-- Insert default admin user (password: 'password' - should be hashed in production)
-- Using bcrypt hash for 'password'
INSERT INTO `users` (`name`, `email`, `password_hash`, `role`, `is_active`) VALUES
('John Doe', 'admin@yas.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin', 1),
('Dr. Williams', 'doctor@yas.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'doctor', 1),
('Nurse Mary', 'nurse@yas.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'nurse', 1);

-- Insert sample inventory items
INSERT INTO `inventory` (`item_name`, `generic_name`, `category`, `stock_level`, `reorder_point`, `max_stock`, `unit`, `unit_price`, `expiry_date`, `supplier`) VALUES
('Paracetamol 500mg', 'Acetaminophen', 'Analgesic', 150, 50, 500, 'Tablets', 0.50, '2025-12-31', 'PharmaCorp'),
('Amoxicillin 250mg', 'Amoxicillin', 'Antibiotic', 25, 30, 200, 'Capsules', 2.50, '2025-06-30', 'MedSupply Inc'),
('Ibuprofen 400mg', 'Ibuprofen', 'NSAID', 200, 100, 400, 'Tablets', 0.75, '2026-03-15', 'HealthPharm');

-- =====================================================
-- END OF SCHEMA
-- =====================================================
