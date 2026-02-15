# Loan Management System

A full-stack Loan Management System built with React, Node.js, Express, and MySQL.

## Project Structure

- `backend/`: Node.js + Express + Sequelize (MySQL)
- `frontend/`: React + Vite + Tailwind CSS

## Prerequisites

- Node.js installed
- MySQL Server running
- Database created (or let Sequelize create tables, but DB must exist)

## Setup and Running

### 1. Database Setup

Ensure your MySQL server is running. Create a database named `loan_management_system` or update the `DB_NAME` in `backend/.env`.

Update `backend/.env` with your MySQL credentials:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=loan_management_system
```

### 2. Backend Setup

```bash
cd backend
npm install
npm run dev
```
The server will start on `http://localhost:5000`.

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```
The frontend will start on date provided by Vite (usually `http://localhost:5173`).

## Features

- **Authentication**: JWT-based login/register.
- **Customers**: Add and view customers.
- **Loans**: Create loans, calculate interest (Monthly Interest = Amount * Rate / 100).
- **Transactions**: Automatic tracking of disbursements and repayments.
- **Dashboard**: Visual charts for loan portfolio.
- **Reports**: Download PDF reports for individual loans.

## API Documentation

- `POST /api/auth/register`: Register user
- `POST /api/auth/login`: Login user
- `GET /api/customers`: Get all customers
- `POST /api/customers`: Add customer
- `GET /api/loans`: Get all loans
- `POST /api/loans`: Create loan
- `GET /api/loans/:id`: Get loan details
- `POST /api/loans/:id/repay`: Repay loan
- `GET /api/transactions`: Get all transactions
