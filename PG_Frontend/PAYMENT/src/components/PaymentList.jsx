import React from 'react';
import { useNavigate } from 'react-router-dom';

const PaymentList = ({ payments, onDelete }) => {
    const navigate = useNavigate();

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleString();
    };

    const getStatusClass = (status) => {
        const classes = {
            'PENDING': 'status-pending',
            'COMPLETED': 'status-completed',
            'FAILED': 'status-failed',
            'REFUNDED': 'status-refunded'
        };
        return classes[status] || 'status-pending';
    };

    const getStatusText = (status) => {
        return status.charAt(0).toUpperCase() + status.slice(1).toLowerCase();
    };

    const getPaymentMethodIcon = (method) => {
        const icons = {
            'CREDIT_CARD': '💳',
            'DEBIT_CARD': '💳',
            'MASTERCARD': '💳',
            'RUPAY': '🟠',
            'NET_BANKING': '🏦',
            'WALLET': '👛',
            'EMI': '📅',
            'NEFT': '🏦',
            'RTGS': '🏦',
            'IMPS': '📱',
            'PAYTM': '📱',
            'PHONEPE': '📱',
            'GOOGLE_PAY': '📱',
            'AMAZON_PAY': '📦',
            'FREECHARGE': '⚡',
            'MOBIKWIK': '🟣',
            'OLAMONEY': '🟢'
        };
        return icons[method] || '💳';
    };

    const copyTransactionId = (transactionId) => {
        navigator.clipboard.writeText(transactionId);
        alert(`✅ Transaction ID ${transactionId} copied to clipboard!`);
    };

    return (
        <div className="table-container">
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Transaction ID</th>
                        <th>Customer Name</th>
                        <th>Amount</th>
                        <th>Payment Method</th>
                        <th>Status</th>
                        <th>Payment Date</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {payments.length === 0 ? (
                        <tr>
                            <td colSpan="8" style={{ textAlign: 'center' }}>
                                No payments found
                            </td>
                        </tr>
                    ) : (
                        payments.map((payment) => (
                            <tr key={payment.id}>
                                <td>{payment.id}</td>
                                <td>
                                    <span 
                                        style={{ 
                                            cursor: 'pointer', 
                                            fontFamily: 'monospace',
                                            background: 'rgba(168, 192, 255, 0.1)',
                                            padding: '4px 8px',
                                            borderRadius: '6px',
                                            display: 'inline-block'
                                        }}
                                        onClick={() => copyTransactionId(payment.transactionId)}
                                        title="Click to copy Transaction ID"
                                    >
                                        {payment.transactionId} 📋
                                    </span>
                                </td>
                                <td>{payment.customerName}</td>
                                <td><strong>{payment.currency} {payment.amount}</strong></td>
                                <td>{getPaymentMethodIcon(payment.paymentMethod)} {payment.paymentMethod?.replace('_', ' ')}</td>
                                <td>
                                    <span className={`status-badge ${getStatusClass(payment.paymentStatus)}`}>
                                        {getStatusText(payment.paymentStatus)}
                                    </span>
                                </td>
                                <td>{formatDate(payment.paymentDate)}</td>
                                <td>
                                    <div className="action-buttons">
                                        <button
                                            className="btn btn-sm btn-primary"
                                            onClick={() => navigate(`/payment/${payment.id}`)}
                                        >
                                            View
                                        </button>
                                        <button
                                            className="btn btn-sm btn-secondary"
                                            onClick={() => navigate(`/update/${payment.id}`)}
                                        >
                                            Edit
                                        </button>
                                        <button
                                            className="btn btn-sm btn-danger"
                                            onClick={() => onDelete(payment.id)}
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default PaymentList;