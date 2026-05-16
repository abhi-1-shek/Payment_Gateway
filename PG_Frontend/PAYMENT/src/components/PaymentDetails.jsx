import React from 'react';

const PaymentDetails = ({ payment }) => {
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

    const copyToClipboard = (text, label) => {
        navigator.clipboard.writeText(text);
        alert(`✅ ${label} copied to clipboard!`);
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

    const getPaymentMethodName = (method) => {
        const names = {
            'CREDIT_CARD': 'Credit Card',
            'DEBIT_CARD': 'Debit Card',
            'MASTERCARD': 'Mastercard',
            'RUPAY': 'RuPay Card',
            'NET_BANKING': 'Net Banking',
            'WALLET': 'Digital Wallet',
            'EMI': 'EMI',
            'NEFT': 'NEFT Transfer',
            'RTGS': 'RTGS Transfer',
            'IMPS': 'IMPS Transfer',
            'PAYTM': 'Paytm',
            'PHONEPE': 'PhonePe',
            'GOOGLE_PAY': 'Google Pay',
            'AMAZON_PAY': 'Amazon Pay',
            'FREECHARGE': 'Freecharge',
            'MOBIKWIK': 'Mobikwik',
            'OLAMONEY': 'Ola Money'
        };
        return names[method] || method;
    };

    return (
        <div className="card">
            <h3 className="card-title">Payment Details</h3>
            <div className="form-group">
                <strong>ID:</strong> {payment.id}
            </div>
            <div className="form-group">
                <strong>Transaction ID:</strong>{' '}
                <span 
                    style={{ 
                        cursor: 'pointer', 
                        fontFamily: 'monospace',
                        background: 'rgba(168, 192, 255, 0.1)',
                        padding: '4px 8px',
                        borderRadius: '6px',
                        display: 'inline-block'
                    }}
                    onClick={() => copyToClipboard(payment.transactionId, 'Transaction ID')}
                    title="Click to copy"
                >
                    {payment.transactionId} 📋
                </span>
            </div>
            <div className="form-group">
                <strong>Customer Name:</strong> {payment.customerName}
            </div>
            <div className="form-group">
                <strong>Customer Email:</strong>{' '}
                <span 
                    style={{ cursor: 'pointer' }}
                    onClick={() => copyToClipboard(payment.customerEmail, 'Email')}
                    title="Click to copy email"
                >
                    {payment.customerEmail} 📋
                </span>
            </div>
            <div className="form-group">
                <strong>Amount:</strong> <span style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#a8c0ff' }}>{payment.currency} {payment.amount}</span>
            </div>
            <div className="form-group">
                <strong>Payment Method:</strong> {getPaymentMethodIcon(payment.paymentMethod)} {getPaymentMethodName(payment.paymentMethod)}
            </div>
            <div className="form-group">
                <strong>Payment Status:</strong>{' '}
                <span className={`status-badge ${getStatusClass(payment.paymentStatus)}`}>
                    {getStatusText(payment.paymentStatus)}
                </span>
            </div>
            <div className="form-group">
                <strong>Payment Date:</strong> {formatDate(payment.paymentDate)}
            </div>
            <div className="form-group">
                <strong>Description:</strong> {payment.description || 'N/A'}
            </div>
            <div className="form-group">
                <strong>Card Last Four Digits:</strong> {payment.cardLastFourDigits ? `•••• •••• •••• ${payment.cardLastFourDigits}` : 'N/A'}
            </div>
            <div className="form-group">
                <strong>Billing Address:</strong> {payment.billingAddress || 'N/A'}
            </div>
            <div className="form-group">
                <strong>Created At:</strong> {formatDate(payment.createdAt)}
            </div>
            <div className="form-group">
                <strong>Updated At:</strong> {payment.updatedAt ? formatDate(payment.updatedAt) : 'N/A'}
            </div>
        </div>
    );
};

export default PaymentDetails;