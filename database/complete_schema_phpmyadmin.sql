-- =====================================================
-- YAS Clinic Management System (CMS) - Complete Schema
-- Ready for phpMyAdmin SQL Console
-- =====================================================
-- Instructions:
-- 1. Create database 'yas_cms' in phpMyAdmin first
-- 2. Select the database
-- 3. Go to SQL tab
-- 4. Paste this entire script
-- 5. Click Go
-- =====================================================

-- =====================================================
-- TABLE: patients
-- Electronic Patient Registration - All Fields
-- =====================================================
CREATE TABLE IF NOT EXISTS `patients` (
    `id` INT(11) AUTO_INCREMENT PRIMARY KEY,
    `patient_id` VARCHAR(20) UNIQUE NOT NULL COMMENT 'Unique identifier (e.g., P001)',
    
    -- Basic Demographics
    `first_name` VARCHAR(100) NOT NULL,
    `last_name` VARCHAR(100) NOT NULL,
    `middle_name` VARCHAR(100) DEFAULT NULL,
    `dob` DATE NOT NULL,
    `gender` ENUM('Male', 'Female', 'Other', 'Prefer not to say') NOT NULL,
    `blood_type` ENUM('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'Unknown') NOT NULL,
    `known_allergies` TEXT COMMENT 'Comma-separated list of allergies',
    
    -- Contact/Locality
    `email` VARCHAR(255) DEFAULT NULL,
    `phone` VARCHAR(20) NOT NULL,
    `alternate_phone` VARCHAR(20) DEFAULT NULL,
    `address` TEXT NOT NULL,
    `city` VARCHAR(100) NOT NULL,
    `state` VARCHAR(100) NOT NULL,
    `zip_code` VARCHAR(20) NOT NULL,
    `country` VARCHAR(100) NOT NULL DEFAULT 'USA',
    
    -- Emergency/Next of Kin
    `emergency_contact_name` VARCHAR(255) NOT NULL,
    `emergency_contact_relationship` VARCHAR(50) NOT NULL,
    `emergency_contact_phone` VARCHAR(20) NOT NULL,
    `emergency_contact_email` VARCHAR(255) DEFAULT NULL,
    `next_of_kin_name` VARCHAR(255) NOT NULL,
    `next_of_kin_relationship` VARCHAR(50) NOT NULL,
    `next_of_kin_phone` VARCHAR(20) NOT NULL,
    `next_of_kin_address` TEXT NOT NULL,
    
    -- Registration Lifecycle
    `registration_status` ENUM('draft', 'submitted', 'approved', 'active') DEFAULT 'draft',
    
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Indexes for patients
ALTER TABLE `patients` ADD INDEX `idx_patient_id` (`patient_id`);
ALTER TABLE `patients` ADD INDEX `idx_full_name` (`first_name`, `last_name`);
ALTER TABLE `patients` ADD INDEX `idx_phone` (`phone`);
ALTER TABLE `patients` ADD INDEX `idx_email` (`email`);

-- =====================================================
-- TABLE: appointments
-- Appointment Scheduling & Queue Management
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
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (`patient_id`) REFERENCES `patients`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Indexes for appointments
ALTER TABLE `appointments` ADD INDEX `idx_patient_id` (`patient_id`);
ALTER TABLE `appointments` ADD INDEX `idx_appointment_date` (`appointment_date`);
ALTER TABLE `appointments` ADD INDEX `idx_status` (`status`);
ALTER TABLE `appointments` ADD INDEX `idx_priority` (`priority`);
ALTER TABLE `appointments` ADD INDEX `idx_check_in_time` (`check_in_time`);

-- =====================================================
-- TABLE: inventory
-- Medicine Inventory & Dispensing
-- =====================================================
CREATE TABLE IF NOT EXISTS `inventory` (
    `id` INT(11) AUTO_INCREMENT PRIMARY KEY,
    `item_name` VARCHAR(255) NOT NULL,
    `generic_name` VARCHAR(255) DEFAULT NULL,
    `category` VARCHAR(100) NOT NULL COMMENT 'e.g., Analgesic, Antibiotic, NSAID',
    `stock_level` INT(11) NOT NULL DEFAULT 0,
    `reorder_point` INT(11) NOT NULL DEFAULT 10 COMMENT 'Alert when stock reaches this level',
    `max_stock` INT(11) NOT NULL DEFAULT 100,
    `unit` VARCHAR(50) NOT NULL DEFAULT 'Tablets' COMMENT 'Tablets, Capsules, Bottles, etc.',
    `unit_price` DECIMAL(10,2) NOT NULL,
    `expiry_date` DATE DEFAULT NULL,
    `supplier` VARCHAR(255) DEFAULT NULL,
    `batch_number` VARCHAR(100) DEFAULT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Indexes for inventory
ALTER TABLE `inventory` ADD INDEX `idx_item_name` (`item_name`);
ALTER TABLE `inventory` ADD INDEX `idx_category` (`category`);
ALTER TABLE `inventory` ADD INDEX `idx_stock_level` (`stock_level`);
ALTER TABLE `inventory` ADD INDEX `idx_reorder_point` (`reorder_point`);
ALTER TABLE `inventory` ADD INDEX `idx_expiry_date` (`expiry_date`);

-- =====================================================
-- TABLE: approvals
-- Executive Management Approval Module
-- =====================================================
CREATE TABLE IF NOT EXISTS `approvals` (
    `id` INT(11) AUTO_INCREMENT PRIMARY KEY,
    `request_type` VARCHAR(100) NOT NULL COMMENT 'e.g., Patient Registration, Budget Allocation, Staff Hiring, Equipment Purchase, Policy Update',
    `status` ENUM('Pending', 'Approved', 'Rejected') DEFAULT 'Pending',
    `requester_name` VARCHAR(255) NOT NULL,
    `amount` DECIMAL(10,2) DEFAULT NULL COMMENT 'Financial amount if applicable',
    `description` TEXT DEFAULT NULL,
    `requested_by` INT(11) DEFAULT NULL COMMENT 'User ID who made the request',
    `approved_by` INT(11) DEFAULT NULL COMMENT 'User ID who approved/rejected',
    `approval_date` DATETIME DEFAULT NULL,
    `notes` TEXT DEFAULT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Indexes for approvals
ALTER TABLE `approvals` ADD INDEX `idx_status` (`status`);
ALTER TABLE `approvals` ADD INDEX `idx_request_type` (`request_type`);
ALTER TABLE `approvals` ADD INDEX `idx_requester_name` (`requester_name`);
ALTER TABLE `approvals` ADD INDEX `idx_created_at` (`created_at`);

-- =====================================================
-- SAMPLE DATA (Optional - Remove if not needed)
-- =====================================================

-- Sample patient
INSERT INTO `patients` (
    `patient_id`, `first_name`, `last_name`, `dob`, `gender`, `blood_type`, 
    `phone`, `address`, `city`, `state`, `zip_code`, `country`,
    `emergency_contact_name`, `emergency_contact_relationship`, `emergency_contact_phone`,
    `next_of_kin_name`, `next_of_kin_relationship`, `next_of_kin_phone`, `next_of_kin_address`,
    `registration_status`
) VALUES (
    'P001', 'John', 'Smith', '1985-05-15', 'Male', 'O+',
    '555-0101', '123 Main Street', 'New York', 'NY', '10001', 'USA',
    'Jane Smith', 'Spouse', '555-0102',
    'Jane Smith', 'Spouse', '555-0102', '123 Main Street, New York, NY 10001',
    'active'
);

-- Sample appointment
INSERT INTO `appointments` (
    `patient_id`, `appointment_time`, `appointment_date`, `status`, `reason`
) VALUES (
    1, '09:00:00', CURDATE(), 'waiting', 'Routine Checkup'
);

-- Sample inventory items
INSERT INTO `inventory` (
    `item_name`, `generic_name`, `category`, `stock_level`, `reorder_point`, 
    `max_stock`, `unit`, `unit_price`, `expiry_date`, `supplier`
) VALUES
('Paracetamol 500mg', 'Acetaminophen', 'Analgesic', 150, 50, 500, 'Tablets', 0.50, '2025-12-31', 'PharmaCorp'),
('Amoxicillin 250mg', 'Amoxicillin', 'Antibiotic', 25, 30, 200, 'Capsules', 2.50, '2025-06-30', 'MedSupply Inc'),
('Ibuprofen 400mg', 'Ibuprofen', 'NSAID', 200, 100, 400, 'Tablets', 0.75, '2026-03-15', 'HealthPharm');

-- Sample approval request
INSERT INTO `approvals` (
    `request_type`, `status`, `requester_name`, `amount`, `description`
) VALUES (
    'Budget Allocation', 'Pending', 'Finance Department', 5000.00, 'Monthly operational budget request'
);

-- =====================================================
-- END OF SCHEMA
-- =====================================================
