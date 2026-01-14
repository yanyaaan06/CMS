-- =====================================================
-- YAS CMS - Simplified Users Table (employee/staff)
-- Target DB: yas_cms
-- =====================================================

USE yas_cms;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('employee', 'staff') NOT NULL,
  position VARCHAR(100) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_role (role),
  INDEX idx_position (position),
  INDEX idx_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Test accounts
INSERT INTO users (name, email, password, role, position)
VALUES ('Yamaha Employee', 'employee@test.com', 'password', 'employee', 'Production Worker')
ON DUPLICATE KEY UPDATE name=VALUES(name), password=VALUES(password), role=VALUES(role), position=VALUES(position);

INSERT INTO users (name, email, password, role, position)
VALUES ('Clinic Admin', 'admin@test.com', 'password', 'staff', 'Admin')
ON DUPLICATE KEY UPDATE name=VALUES(name), password=VALUES(password), role=VALUES(role), position=VALUES(position);

INSERT INTO users (name, email, password, role, position)
VALUES ('Dr. Yamaha', 'doctor@test.com', 'password', 'staff', 'Doctor')
ON DUPLICATE KEY UPDATE name=VALUES(name), password=VALUES(password), role=VALUES(role), position=VALUES(position);

