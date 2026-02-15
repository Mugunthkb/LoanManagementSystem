import React, { useEffect, useState } from 'react';
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
} from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';
import api from '../services/api';

ChartJS.register(
    ArcElement,
    Tooltip,
    Legend,
    CategoryScale,
    LinearScale,
    BarElement,
    Title
);

const Dashboard = () => {
    const [loans, setLoans] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchLoans = async () => {
            try {
                const response = await api.get('/loans');
                setLoans(response.data);
            } catch (error) {
                console.error('Error fetching loans', error);
            } finally {
                setLoading(false);
            }
        };
        fetchLoans();
    }, []);

    if (loading) return <div>Loading...</div>;

    const totalPrincipal = loans.reduce((acc, loan) => acc + parseFloat(loan.principalAmount), 0);
    const totalInterest = loans.reduce((acc, loan) => acc + parseFloat(loan.totalInterest), 0);
    const totalPaid = loans.reduce((acc, loan) => acc + parseFloat(loan.paidAmount), 0);
    const totalRemaining = loans.reduce((acc, loan) => acc + parseFloat(loan.remainingAmount), 0);

    const pieData = {
        labels: ['Principal', 'Total Interest'],
        datasets: [
            {
                data: [totalPrincipal, totalInterest],
                backgroundColor: ['#36A2EB', '#FF6384'],
                hoverBackgroundColor: ['#36A2EB', '#FF6384'],
            },
        ],
    };

    const barData = {
        labels: ['Paid Amount', 'Remaining Amount'],
        datasets: [
            {
                label: 'Amount',
                data: [totalPaid, totalRemaining],
                backgroundColor: ['#4BC0C0', '#FFCE56'],
            },
        ],
    };

    return (
        <div>
            <h1 className="text-3xl font-bold mb-8">Dashboard</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded shadow">
                    <h3 className="text-xl font-semibold mb-4 text-center">Principal vs Interest</h3>
                    <div className="h-64 flex justify-center">
                        <Pie data={pieData} />
                    </div>
                </div>
                <div className="bg-white p-6 rounded shadow">
                    <h3 className="text-xl font-semibold mb-4 text-center">Paid vs Remaining</h3>
                    <div className="h-64 flex justify-center">
                        <Bar options={{ maintainAspectRatio: false }} data={barData} />
                    </div>
                </div>
            </div>

            <div className="mt-8 bg-white p-6 rounded shadow">
                <h3 className="text-xl font-semibold mb-4">Loan Overview</h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
                    <div className="p-4 bg-blue-50 rounded">
                        <p className="text-gray-500">Total Loans</p>
                        <p className="text-2xl font-bold">{loans.length}</p>
                    </div>
                    <div className="p-4 bg-green-50 rounded">
                        <p className="text-gray-500">Active Loans</p>
                        <p className="text-2xl font-bold">{loans.filter(l => l.status === 'active').length}</p>
                    </div>
                    <div className="p-4 bg-red-50 rounded">
                        <p className="text-gray-500">Closed Loans</p>
                        <p className="text-2xl font-bold">{loans.filter(l => l.status === 'closed').length}</p>
                    </div>
                    <div className="p-4 bg-yellow-50 rounded">
                        <p className="text-gray-500">Total Receivable</p>
                        <p className="text-2xl font-bold">${totalRemaining.toFixed(2)}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
