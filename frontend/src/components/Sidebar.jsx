import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="w-64 bg-gray-800 text-white min-h-screen p-4">
            <h2 className="text-2xl font-bold mb-6">Loan Manager</h2>
            <nav>
                <ul className="space-y-2">
                    <li>
                        <Link to="/dashboard" className="block p-2 hover:bg-gray-700 rounded">Dashboard</Link>
                    </li>
                    <li>
                        <Link to="/customers" className="block p-2 hover:bg-gray-700 rounded">Customers</Link>
                    </li>
                    <li>
                        <Link to="/customers/add" className="block p-2 hover:bg-gray-700 rounded">Add Customer</Link>
                    </li>
                    <li>
                        <Link to="/loans" className="block p-2 hover:bg-gray-700 rounded">Loans</Link>
                    </li>
                    <li>
                        <Link to="/loans/add" className="block p-2 hover:bg-gray-700 rounded">Create Loan</Link>
                    </li>
                </ul>
            </nav>
            <button
                onClick={handleLogout}
                className="mt-6 w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded"
            >
                Logout
            </button>
        </div>
    );
};

export default Sidebar;
