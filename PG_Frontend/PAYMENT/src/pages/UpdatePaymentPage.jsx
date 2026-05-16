import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import PaymentForm from '../components/PaymentForm';
import axiosInstance from '../api/axiosConfig';

const UpdatePaymentPage = () => {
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

    const handleSubmit = async (formData) => {
        try {
            await axiosInstance.put(`/payments/${id}`, formData);
            alert('Payment updated successfully!');
            navigate(`/payment/${id}`);
        } catch (err) {
            const errorMessage = err.response?.data?.message || 'Failed to update payment';
            alert(errorMessage);
            console.error(err);
        }
    };

    if (loading) return <div className="container">Loading...</div>;
    if (error) return <div className="container alert alert-error">{error}</div>;
    if (!payment) return <div className="container">Payment not found</div>;

    return (
        <div className="container">
            <div className="form-container">
                <h2 className="form-title">Update Payment</h2>
                <PaymentForm onSubmit={handleSubmit} initialData={payment} isUpdate={true} />
            </div>
        </div>
    );
};

export default UpdatePaymentPage;