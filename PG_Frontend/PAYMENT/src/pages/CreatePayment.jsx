import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PaymentForm from '../components/PaymentForm';
import axiosInstance from '../api/axiosConfig';

const CreatePayment = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (formData) => {
        try {
            setLoading(true);
            await axiosInstance.post('/payments', formData);
            alert('✅ Payment created successfully!');
            navigate('/');
        } catch (err) {
            const errorMessage = err.response?.data?.message || 'Failed to create payment';
            alert(`❌ ${errorMessage}`);
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container">
            <div className="form-container">
                <h2 className="form-title">Create New Payment</h2>
                {loading && (
                    <div className="loading">
                        <div className="loading-spinner"></div>
                        <p>Processing payment...</p>
                    </div>
                )}
                <PaymentForm onSubmit={handleSubmit} />
            </div>
        </div>
    );
};

export default CreatePayment;