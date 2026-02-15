INSERT INTO Transactions (loanId, type, amount, description, date, createdAt, updatedAt) VALUES 
-- Loan 1 (Customer 1)
(1, 'credit', 5000.00, 'Monthly Installment', '2024-02-01', NOW(), NOW()),
(1, 'credit', 5000.00, 'Monthly Installment', '2024-03-01', NOW(), NOW()),

-- Loan 2 (Customer 2)
(2, 'credit', 10000.00, 'Part Payment', '2023-07-15', NOW(), NOW()),
(2, 'credit', 15000.00, 'Part Payment', '2023-10-15', NOW(), NOW()),

-- Loan 3 (Customer 3) - Closed
(3, 'credit', 28500.00, 'Full Settlement', '2024-08-30', NOW(), NOW()),

-- Loan 4 (Customer 4)
(4, 'credit', 5000.00, 'Installment', '2023-12-20', NOW(), NOW()),

-- Loan 5 (Customer 5)
(5, 'credit', 3000.00, 'Installment', '2024-03-10', NOW(), NOW()),
(5, 'credit', 3000.00, 'Installment', '2024-04-10', NOW(), NOW()),

-- Loan 6 (Customer 6)
(6, 'credit', 20000.00, 'Bulk Payment', '2023-06-01', NOW(), NOW()),
(6, 'credit', 30000.00, 'Bulk Payment', '2024-01-01', NOW(), NOW()),

-- Loan 8 (Customer 8)
(8, 'credit', 15000.00, 'Quarterly Payment', '2023-11-01', NOW(), NOW()),

-- Loan 9 (Customer 9) - Closed
(9, 'credit', 49950.00, 'Full Settlement', '2024-05-01', NOW(), NOW()),

-- Loan 10 (Customer 10)
(10, 'credit', 8000.00, 'First Installment', '2024-02-15', NOW(), NOW());
