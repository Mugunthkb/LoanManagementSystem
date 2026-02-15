INSERT INTO Customers (name, mobile, address, referredBy, createdAt, updatedAt) VALUES 
('Aarav Sharma', '9876543210', '123 MG Road, Bangalore', NULL, NOW(), NOW()),
('Vivaan Patel', '9123456789', '456 Anna Salai, Chennai', 'Aarav Sharma', NOW(), NOW()),
('Aditya Kumar', '9988776655', '789 Park Street, Kolkata', NULL, NOW(), NOW()),
('Vihaan Singh', '8877665544', '101 Sector 17, Chandigarh', 'Aditya Kumar', NOW(), NOW()),
('Arjun Das', '7766554433', '202 Banjara Hills, Hyderabad', NULL, NOW(), NOW()),
('Sai Lakshmi', '6655443322', '303 Marine Drive, Mumbai', 'Arjun Das', NOW(), NOW()),
('Reyansh Gupta', '5544332211', '404 Connaught Place, New Delhi', NULL, NOW(), NOW()),
('Ayaan Reddy', '9876501234', '505 Law College Road, Pune', 'Reyansh Gupta', NOW(), NOW()),
('Krishna Iyer', '8765421098', '606 Residency Road, Bangalore', NULL, NOW(), NOW()),
('Ishaan Verma', '7654310987', '707 Gomti Nagar, Lucknow', 'Krishna Iyer', NOW(), NOW());
