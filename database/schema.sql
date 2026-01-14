-- =====================================================
-- YAS Clinic Management System (CMS) - MySQL Schema
-- =====================================================
-- Database: yas_cms
-- Version: 1.0
-- Created: 2024
-- =====================================================

-- Create Database
CREATE DATABASE IF NOT EXISTS yas_cms CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE yas_cms;

-- =====================================================
-- TABLE: patients
-- =====================================================
CREATE TABLE patients (
    id INT AUTO_INCREMENT PRIMARY KEY,
    patient_id VARCHAR(20) UNIQUE NOT NULL COMMENT 'Unique patient identifier (e.g., P001)',
    full_name VARCHAR(255) NOT NULL,
    middle_name VARCHAR(100),
    dob DATE NOT NULL,
    gender ENUM('Male', 'Female', 'Other', 'Prefer not to say') NOT NULL,
    blood_type ENUM('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'Unknown') NOT NULL,
    allergies TEXT COMMENT 'Comma-separated list of known allergies',
    email VARCHAR(255),
    phone VARCHAR(20) NOT NULL,
    alternate_phone VARCHAR(20),
    address TEXT NOT NULL,
    city VARCHAR(100) NOT NULL,
    state VARCHAR(100) NOT NULL,
    zip_code VARCHAR(20) NOT NULL,
    country VARCHAR(100) NOT NULL DEFAULT 'USA',
    emergency_contact_name VARCHAR(255) NOT NULL,
    emergency_contact_relationship VARCHAR(50) NOT NULL,
    emergency_contact_phone VARCHAR(20) NOT NULL,
    emergency_contact_email VARCHAR(255),
    next_of_kin_name VARCHAR(255) NOT NULL,
    next_of_kin_relationship VARCHAR(50) NOT NULL,
    next_of_kin_phone VARCHAR(20) NOT NULL,
    next_of_kin_address TEXT NOT NULL,
    registration_status ENUM('draft', 'submitted', 'approved', 'active') DEFAULT 'draft',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_patient_id (patient_id),
    INDEX idx_full_name (full_name),
    INDEX idx_phone (phone),
    INDEX idx_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- TABLE: appointments
-- =====================================================
CREATE TABLE appointments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    patient_id INT NOT NULL,
    appointment_time TIME NOT NULL,
    appointment_date DATE NOT NULL,
    status ENUM('waiting', 'with-nurse', 'with-doctor', 'completed') DEFAULT 'waiting',
    priority BOOLEAN DEFAULT FALSE COMMENT 'Emergency flag',
    reason VARCHAR(255) NOT NULL,
    doctor_name VARCHAR(255),
    nurse_name VARCHAR(255),
    check_in_time DATETIME,
    check_out_time DATETIME,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE,
    INDEX idx_patient_id (patient_id),
    INDEX idx_appointment_date (appointment_date),
    INDEX idx_status (status),
    INDEX idx_priority (priority),
    INDEX idx_check_in_time (check_in_time)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- TABLE: inventory
-- =====================================================
CREATE TABLE inventory (
    id INT AUTO_INCREMENT PRIMARY KEY,
    item_name VARCHAR(255) NOT NULL,
    generic_name VARCHAR(255),
    category VARCHAR(100) NOT NULL COMMENT 'e.g., Analgesic, Antibiotic, NSAID',
    stock_level INT NOT NULL DEFAULT 0,
    reorder_point INT NOT NULL DEFAULT 10,
    max_stock INT NOT NULL DEFAULT 100,
    unit VARCHAR(50) NOT NULL DEFAULT 'Tablets' COMMENT 'Tablets, Capsules, Bottles, etc.',
    unit_price DECIMAL(10,2) NOT NULL,
    expiry_date DATE,
    supplier VARCHAR(255),
    batch_number VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_item_name (item_name),
    INDEX idx_category (category),
    INDEX idx_stock_level (stock_level),
    INDEX idx_expiry_date (expiry_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- TABLE: approvals
-- =====================================================
CREATE TABLE approvals (
    id INT AUTO_INCREMENT PRIMARY KEY,
    request_type VARCHAR(100) NOT NULL COMMENT 'e.g., Patient Registration, Budget Allocation, Staff Hiring',
    status ENUM('Pending', 'Approved', 'Rejected') DEFAULT 'Pending',
    requester_name VARCHAR(255) NOT NULL,
    amount DECIMAL(10,2) COMMENT 'Optional amount for financial requests',
    description TEXT,
    requested_by INT COMMENT 'User ID who made the request',
    approved_by INT COMMENT 'User ID who approved/rejected',
    approval_date DATETIME,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_status (status),
    INDEX idx_request_type (request_type),
    INDEX idx_requester_name (requester_name),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- TABLE: users
-- =====================================================
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('admin', 'doctor', 'nurse', 'receptionist', 'pharmacist') NOT NULL,
    phone VARCHAR(20),
    department VARCHAR(100),
    is_active BOOLEAN DEFAULT TRUE,
    last_login DATETIME,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_role (role)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- TABLE: user_permissions
-- =====================================================
CREATE TABLE user_permissions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    permission VARCHAR(100) NOT NULL COMMENT 'e.g., view:patients, edit:medical-records',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY unique_user_permission (user_id, permission),
    INDEX idx_user_id (user_id),
    INDEX idx_permission (permission)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- TABLE: medical_records
-- =====================================================
CREATE TABLE medical_records (
    id INT AUTO_INCREMENT PRIMARY KEY,
    patient_id INT NOT NULL,
    record_date DATE NOT NULL,
    doctor_name VARCHAR(255) NOT NULL,
    chief_complaint TEXT NOT NULL,
    history_of_present_illness TEXT,
    physical_examination TEXT,
    diagnosis TEXT NOT NULL,
    treatment_plan TEXT,
    clinical_notes TEXT,
    created_by INT COMMENT 'User ID who created the record',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE,
    INDEX idx_patient_id (patient_id),
    INDEX idx_record_date (record_date),
    INDEX idx_doctor_name (doctor_name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- TABLE: prescriptions
-- =====================================================
CREATE TABLE prescriptions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    medical_record_id INT NOT NULL,
    patient_id INT NOT NULL,
    medicine_name VARCHAR(255) NOT NULL,
    dosage VARCHAR(100) NOT NULL COMMENT 'e.g., 500mg',
    frequency VARCHAR(100) NOT NULL COMMENT 'e.g., Twice daily',
    duration VARCHAR(100) NOT NULL COMMENT 'e.g., 7 days',
    quantity INT NOT NULL,
    instructions TEXT,
    prescribed_by VARCHAR(255) NOT NULL COMMENT 'Doctor name',
    prescribed_date DATE NOT NULL,
    status ENUM('prescribed', 'dispensed', 'completed', 'cancelled') DEFAULT 'prescribed',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (medical_record_id) REFERENCES medical_records(id) ON DELETE CASCADE,
    FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE,
    INDEX idx_patient_id (patient_id),
    INDEX idx_medical_record_id (medical_record_id),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- TABLE: dispensing
-- =====================================================
CREATE TABLE dispensing (
    id INT AUTO_INCREMENT PRIMARY KEY,
    prescription_id INT NOT NULL,
    inventory_id INT NOT NULL,
    quantity_dispensed INT NOT NULL,
    dispensed_by INT COMMENT 'User ID (pharmacist)',
    dispensed_date DATETIME NOT NULL,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (prescription_id) REFERENCES prescriptions(id) ON DELETE CASCADE,
    FOREIGN KEY (inventory_id) REFERENCES inventory(id) ON DELETE RESTRICT,
    INDEX idx_prescription_id (prescription_id),
    INDEX idx_inventory_id (inventory_id),
    INDEX idx_dispensed_date (dispensed_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- TABLE: billing
-- =====================================================
CREATE TABLE billing (
    id INT AUTO_INCREMENT PRIMARY KEY,
    patient_id INT NOT NULL,
    appointment_id INT,
    medical_record_id INT,
    bill_date DATE NOT NULL,
    total_amount DECIMAL(10,2) NOT NULL,
    paid_amount DECIMAL(10,2) DEFAULT 0.00,
    balance DECIMAL(10,2) NOT NULL,
    status ENUM('pending', 'partial', 'paid', 'cancelled') DEFAULT 'pending',
    payment_method VARCHAR(50),
    payment_date DATETIME,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE,
    FOREIGN KEY (appointment_id) REFERENCES appointments(id) ON DELETE SET NULL,
    FOREIGN KEY (medical_record_id) REFERENCES medical_records(id) ON DELETE SET NULL,
    INDEX idx_patient_id (patient_id),
    INDEX idx_status (status),
    INDEX idx_bill_date (bill_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- TABLE: billing_items
-- =====================================================
CREATE TABLE billing_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    billing_id INT NOT NULL,
    item_description VARCHAR(255) NOT NULL,
    quantity INT DEFAULT 1,
    unit_price DECIMAL(10,2) NOT NULL,
    total_price DECIMAL(10,2) NOT NULL,
    item_type ENUM('consultation', 'medicine', 'procedure', 'other') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (billing_id) REFERENCES billing(id) ON DELETE CASCADE,
    INDEX idx_billing_id (billing_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- TABLE: audit_logs
-- =====================================================
CREATE TABLE audit_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    action VARCHAR(100) NOT NULL COMMENT 'e.g., CREATE_PATIENT, UPDATE_APPOINTMENT',
    table_name VARCHAR(100) NOT NULL,
    record_id INT,
    old_values JSON,
    new_values JSON,
    ip_address VARCHAR(45),
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_user_id (user_id),
    INDEX idx_action (action),
    INDEX idx_table_name (table_name),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- INSERT DEFAULT DATA
-- =====================================================

-- Insert default admin user (password: 'password' - should be hashed in production)
-- Using bcrypt hash for 'password'
INSERT INTO users (name, email, password_hash, role, is_active) VALUES
('John Doe', 'admin@yas.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin', TRUE),
('Dr. Williams', 'doctor@yas.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'doctor', TRUE),
('Nurse Mary', 'nurse@yas.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'nurse', TRUE);

-- Insert sample inventory items
INSERT INTO inventory (item_name, generic_name, category, stock_level, reorder_point, max_stock, unit, unit_price, expiry_date, supplier) VALUES
('Paracetamol 500mg', 'Acetaminophen', 'Analgesic', 150, 50, 500, 'Tablets', 0.50, '2025-12-31', 'PharmaCorp'),
('Amoxicillin 250mg', 'Amoxicillin', 'Antibiotic', 25, 30, 200, 'Capsules', 2.50, '2025-06-30', 'MedSupply Inc'),
('Ibuprofen 400mg', 'Ibuprofen', 'NSAID', 200, 100, 400, 'Tablets', 0.75, '2026-03-15', 'HealthPharm');

-- =====================================================
-- VIEWS
-- =====================================================

-- View: Active Appointments Today
CREATE OR REPLACE VIEW v_appointments_today AS
SELECT 
    a.id,
    a.patient_id,
    p.full_name AS patient_name,
    p.patient_id AS patient_code,
    a.appointment_date,
    a.appointment_time,
    a.status,
    a.priority,
    a.reason,
    a.check_in_time,
    a.doctor_name,
    a.nurse_name
FROM appointments a
INNER JOIN patients p ON a.patient_id = p.id
WHERE a.appointment_date = CURDATE()
AND a.status != 'completed'
ORDER BY a.priority DESC, a.appointment_time ASC;

-- View: Low Stock Items
CREATE OR REPLACE VIEW v_low_stock_items AS
SELECT 
    id,
    item_name,
    category,
    stock_level,
    reorder_point,
    max_stock,
    unit,
    unit_price,
    (stock_level <= reorder_point) AS is_low_stock
FROM inventory
WHERE stock_level <= reorder_point
ORDER BY (stock_level / reorder_point) ASC;

-- View: Pending Approvals
CREATE OR REPLACE VIEW v_pending_approvals AS
SELECT 
    id,
    request_type,
    status,
    requester_name,
    amount,
    description,
    created_at,
    DATEDIFF(NOW(), created_at) AS days_pending
FROM approvals
WHERE status = 'Pending'
ORDER BY created_at ASC;

-- =====================================================
-- STORED PROCEDURES
-- =====================================================

DELIMITER //

-- Procedure: Get Patient Appointments
CREATE PROCEDURE sp_get_patient_appointments(IN p_patient_id INT)
BEGIN
    SELECT 
        a.*,
        p.full_name AS patient_name,
        p.patient_id AS patient_code
    FROM appointments a
    INNER JOIN patients p ON a.patient_id = p.id
    WHERE a.patient_id = p_patient_id
    ORDER BY a.appointment_date DESC, a.appointment_time DESC;
END //

-- Procedure: Update Appointment Status
CREATE PROCEDURE sp_update_appointment_status(
    IN p_appointment_id INT,
    IN p_new_status VARCHAR(20),
    IN p_user_name VARCHAR(255)
)
BEGIN
    UPDATE appointments
    SET 
        status = p_new_status,
        updated_at = NOW(),
        check_in_time = CASE 
            WHEN p_new_status = 'with-nurse' AND check_in_time IS NULL THEN NOW()
            ELSE check_in_time
        END,
        check_out_time = CASE 
            WHEN p_new_status = 'completed' THEN NOW()
            ELSE check_out_time
        END,
        nurse_name = CASE 
            WHEN p_new_status = 'with-nurse' THEN p_user_name
            ELSE nurse_name
        END,
        doctor_name = CASE 
            WHEN p_new_status = 'with-doctor' THEN p_user_name
            ELSE doctor_name
        END
    WHERE id = p_appointment_id;
END //

-- Procedure: Dispense Medicine
CREATE PROCEDURE sp_dispense_medicine(
    IN p_prescription_id INT,
    IN p_inventory_id INT,
    IN p_quantity INT,
    IN p_dispensed_by INT
)
BEGIN
    DECLARE v_current_stock INT;
    
    START TRANSACTION;
    
    -- Get current stock
    SELECT stock_level INTO v_current_stock
    FROM inventory
    WHERE id = p_inventory_id;
    
    -- Check if sufficient stock
    IF v_current_stock < p_quantity THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Insufficient stock';
    END IF;
    
    -- Update inventory
    UPDATE inventory
    SET stock_level = stock_level - p_quantity
    WHERE id = p_inventory_id;
    
    -- Create dispensing record
    INSERT INTO dispensing (prescription_id, inventory_id, quantity_dispensed, dispensed_by, dispensed_date)
    VALUES (p_prescription_id, p_inventory_id, p_quantity, p_dispensed_by, NOW());
    
    -- Update prescription status
    UPDATE prescriptions
    SET status = 'dispensed'
    WHERE id = p_prescription_id;
    
    COMMIT;
END //

DELIMITER ;

-- =====================================================
-- END OF SCHEMA
-- =====================================================
