import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

const AddLoan = () => {
    const [customers, setCustomers] = useState([]);
    const [customerId, setCustomerId] = useState('');
    const [amount, setAmount] = useState('');
    const [interestRate, setInterestRate] = useState('');
    const [duration, setDuration] = useState('');
    const [startDate, setStartDate] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const fetchCustomers = async () => {
            try {
                const response = await api.get('/customers');
                setCustomers(response.data);
            } catch (error) {
                console.error('Error fetching customers', error);
            }
        };
        fetchCustomers();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/loans', {
                customerId,
                amount,
                interestRate,
                duration,
                startDate
            });
            navigate('/loans');
        } catch (error) {
            console.error('Error creating loan', error);
            alert('Failed to create loan');
        }
    };

    return (
        <div className="max-w-2xl mx-auto bg-white p-8 rounded shadow">
            <h1 className="text-2xl font-bold mb-6">Create Loan</h1>
            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label className="block text-gray-700 font-bold mb-2">Customer</label>
                    <select
                        className="w-full border p-2 rounded"
                        value={customerId}
                        onChange={(e) => setCustomerId(e.target.value)}
                        required
                    >
                        <option value="">Select Customer</option>
                        {customers.map((customer) => (
                            <option key={customer.id} value={customer.id}>{customer.name}</option>
                        ))}
                    </select>
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 font-bold mb-2">Loan Amount</label>
                    <input
                        type="number"
                        className="w-full border p-2 rounded"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        required
                    />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 font-bold mb-2">Interest Rate (%)</label>
                    <input
                        type="number"
                        step="0.01"
                        className="w-full border p-2 rounded"
                        value={interestRate}
                        onChange={(e) => setInterestRate(e.target.value)}
                        required
                    />
                    <p className="text-sm text-gray-500 mt-1">Monthly Interest Rate</p>
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 font-bold mb-2">Duration (Months)</label>
                    <input
                        type="number"
                        className="w-full border p-2 rounded"
                        value={duration}
                        onChange={(e) => setDuration(e.target.value)}
                        required
                    />
                </div>
                <div className="mb-6">
                    <label className="block text-gray-700 font-bold mb-2">Start Date</label>
                    <input
                        type="date"
                        className="w-full border p-2 rounded"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        required
                    />
                </div>
                <button
                    type="submit"
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                    Create Loan
                </button>
            </form>
        </div>
    );
};

export default AddLoan;
