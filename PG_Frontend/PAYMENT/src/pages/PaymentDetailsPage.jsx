import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import PaymentDetails from '../components/PaymentDetails';
import axiosInstance from '../api/axiosConfig';

const PaymentDetailsPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [payment, setPayment] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchPayment();
    }, [id]);

    const fetchPayment = async () => {
        try {
            setLoading(true);
            const response = await axiosInstance.get(`/payments/${id}`);
            setPayment(response.data);
            setError('');
        } catch (err) {
            setError('Failed to fetch payment details');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="container">Loading...</div>;
    if (error) return <div className="container alert alert-error">{error}</div>;
    if (!payment) return <div className="container">Payment not found</div>;

    return (
        <div className="container">
            <div style={{ marginBottom: '1rem' }}>
                <button className="btn btn-secondary" onClick={() => navigate('/')}>
                    Back to Dashboard
                </button>
            </div>
            <PaymentDetails payment={payment} />
        </div>
    );
};

export default PaymentDetailsPage;