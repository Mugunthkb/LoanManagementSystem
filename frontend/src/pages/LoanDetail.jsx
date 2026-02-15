import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

const LoanDetail = () => {
    const { id } = useParams();
    const [loan, setLoan] = useState(null);
    const [repaymentAmount, setRepaymentAmount] = useState('');
    const [loading, setLoading] = useState(true);

    const fetchLoan = async () => {
        try {
            const response = await api.get(`/loans/${id}`);
            setLoan(response.data);
        } catch (error) {
            console.error('Error fetching loan details', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchLoan();
    }, [id]);

    const handleRepayment = async (e) => {
        e.preventDefault();
        try {
            await api.post(`/loans/${id}/repay`, { amount: repaymentAmount });
            setRepaymentAmount('');
            fetchLoan(); // Refresh data
        } catch (error) {
            console.error('Error processing repayment', error);
            alert('Repayment failed');
        }
    };

    const generatePDF = () => {
        const doc = new jsPDF();

        doc.setFontSize(20);
        doc.text('Loan Report', 14, 22);

        doc.setFontSize(12);
        doc.text(`Loan ID: ${loan.id}`, 14, 40);
        doc.text(`Customer Name: ${loan.Customer.name}`, 14, 50);
        doc.text(`Status: ${loan.status}`, 14, 60);

        doc.text('Loan Details:', 14, 80);
        const loanDetails = [
            ['Principal Amount', `$${loan.principalAmount}`],
            ['Interest Rate', `${loan.interestRate}%`],
            ['Duration', `${loan.duration} Months`],
            ['Total Interest', `$${loan.totalInterest}`],
            ['Total Paid', `$${loan.paidAmount}`],
            ['Remaining Amount', `$${loan.remainingAmount}`],
        ];

        doc.autoTable({
            startY: 85,
            head: [['Description', 'Value']],
            body: loanDetails,
        });

        const transactions = loan.Transactions || [];
        if (transactions.length > 0) {
            doc.text('Transaction History:', 14, doc.lastAutoTable.finalY + 15);

            const transactionRows = transactions.map(t => [
                new Date(t.date).toLocaleDateString(),
                t.type.toUpperCase(),
                `$${t.amount}`,
                t.description
            ]);

            doc.autoTable({
                startY: doc.lastAutoTable.finalY + 20,
                head: [['Date', 'Type', 'Amount', 'Description']],
                body: transactionRows,
            });
        }

        doc.save(`Loan_Report_${loan.id}.pdf`);
    };

    if (loading) return <div>Loading...</div>;
    if (!loan) return <div>Loan not found</div>;

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Loan Details: #{loan.id}</h1>
                <button
                    onClick={generatePDF}
                    className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                >
                    Download PDF Report
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div className="bg-white p-6 rounded shadow">
                    <h2 className="text-xl font-bold mb-4">Customer Info</h2>
                    <p><strong>Name:</strong> {loan.Customer.name}</p>
                    <p><strong>Mobile:</strong> {loan.Customer.mobile}</p>
                    <p><strong>Address:</strong> {loan.Customer.address}</p>
                </div>
                <div className="bg-white p-6 rounded shadow">
                    <h2 className="text-xl font-bold mb-4">Financial Summary</h2>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <p className="text-gray-600">Principal</p>
                            <p className="font-bold">${loan.principalAmount}</p>
                        </div>
                        <div>
                            <p className="text-gray-600">Total Interest</p>
                            <p className="font-bold">${loan.totalInterest}</p>
                        </div>
                        <div>
                            <p className="text-gray-600">Paid Amount</p>
                            <p className="font-bold text-green-600">${loan.paidAmount}</p>
                        </div>
                        <div>
                            <p className="text-gray-600">Remaining</p>
                            <p className="font-bold text-red-600">${loan.remainingAmount}</p>
                        </div>
                    </div>
                </div>
            </div>

            {loan.status === 'active' && (
                <div className="bg-white p-6 rounded shadow mb-8">
                    <h2 className="text-xl font-bold mb-4">Make Repayment</h2>
                    <form onSubmit={handleRepayment} className="flex gap-4">
                        <input
                            type="number"
                            className="border p-2 rounded flex-1"
                            placeholder="Enter Amount"
                            value={repaymentAmount}
                            onChange={(e) => setRepaymentAmount(e.target.value)}
                            required
                        />
                        <button
                            type="submit"
                            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
                        >
                            Repay
                        </button>
                    </form>
                </div>
            )}

            <div className="bg-white rounded shadow overflow-hidden">
                <div className="px-6 py-4 border-b">
                    <h2 className="text-xl font-bold">Transaction History</h2>
                </div>
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {loan.Transactions && loan.Transactions.map((t) => (
                            <tr key={t.id}>
                                <td className="px-6 py-4 whitespace-nowrap">{new Date(t.date).toLocaleDateString()}</td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${t.type === 'credit' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                        {t.type.toUpperCase()}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">${t.amount}</td>
                                <td className="px-6 py-4 whitespace-nowrap">{t.description}</td>
                            </tr>
                        ))}
                        {(!loan.Transactions || loan.Transactions.length === 0) && (
                            <tr>
                                <td colSpan="4" className="px-6 py-4 text-center text-gray-500">No transactions found</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default LoanDetail;
