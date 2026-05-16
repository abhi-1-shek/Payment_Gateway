import React, { useState } from 'react';
import PaymentList from '../components/PaymentList';
import axiosInstance from '../api/axiosConfig';

const CustomerPayments = () => {
    const [email, setEmail] = useState('');
    const [payments, setPayments] = useState([]);
    const [searched, setSearched] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!email) {
            alert('Please enter an email address');
            return;
        }

        try {
            setLoading(true);
            setError('');
            const response = await axiosInstance.get(`/payments/customer/${email}`);
            setPayments(response.data);
            setSearched(true);
        } catch (err) {
            setError('Failed to fetch customer payments');
            setPayments([]);
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this payment?')) {
            try {
                await axiosInstance.delete(`/payments/${id}`);
                // Refresh the list
                const response = await axiosInstance.get(`/payments/customer/${email}`);
                setPayments(response.data);
                alert('Payment deleted successfully!');
            } catch (err) {
                alert('Failed to delete payment');
                console.error(err);
            }
        }
    };

    return (
        <div className="container">
            <h1>Customer Payments</h1>
            
            <div className="form-container">
                <form onSubmit={handleSearch}>
                    <div className="form-group">
                        <label>Customer Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter customer email"
                            required
                        />
                    </div>
                    <button type="submit" className="btn btn-primary" disabled={loading}>
                        {loading ? 'Searching...' : 'Search Payments'}
                    </button>
                </form>
            </div>

            {error && <div className="alert alert-error">{error}</div>}
            
            {searched && !loading && (
                <>
                    <h3 style={{ marginTop: '2rem' }}>
                        Found {payments.length} payment(s) for {email}
                    </h3>
                    {payments.length > 0 ? (
                        <PaymentList payments={payments} onDelete={handleDelete} />
                    ) : (
                        <div className="alert alert-info">
                            No payments found for this customer
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default CustomerPayments;