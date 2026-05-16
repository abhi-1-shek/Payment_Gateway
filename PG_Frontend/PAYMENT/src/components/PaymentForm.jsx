import React, { useState, useEffect } from 'react';

const PaymentForm = ({ onSubmit, initialData = {}, isUpdate = false }) => {
    const [formData, setFormData] = useState({
        transactionId: initialData.transactionId || '',
        customerName: initialData.customerName || '',
        customerEmail: initialData.customerEmail || '',
        amount: initialData.amount || '',
        currency: initialData.currency || 'INR',
        paymentMethod: initialData.paymentMethod || '',
        paymentStatus: initialData.paymentStatus || 'PENDING',
        paymentDate: initialData.paymentDate || new Date().toISOString().slice(0, 16),
        description: initialData.description || '',
        cardLastFourDigits: initialData.cardLastFourDigits || '',
        billingAddress: initialData.billingAddress || ''
    });

    // Auto-generate Transaction ID on component mount (for new payments only)
    useEffect(() => {
        if (!isUpdate && !formData.transactionId) {
            generateTransactionId();
        }
    }, []);

    const generateTransactionId = () => {
        const timestamp = Date.now();
        const random = Math.floor(Math.random() * 10000);
        const transactionId = `TXN${timestamp}${random}`;
        setFormData(prev => ({ ...prev, transactionId }));
    };

    const regenerateTransactionId = () => {
        generateTransactionId();
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // Validation for card payments
        const cardMethods = ['CREDIT_CARD', 'DEBIT_CARD', 'MASTERCARD', 'RUPAY'];
        if (cardMethods.includes(formData.paymentMethod)) {
            if (!formData.cardLastFourDigits || formData.cardLastFourDigits.length !== 4) {
                alert('Please enter the last 4 digits of your card');
                return;
            }
            if (!/^\d{4}$/.test(formData.cardLastFourDigits)) {
                alert('Card last 4 digits should contain only numbers');
                return;
            }
        }
        
        onSubmit(formData);
    };

    // Currency options - Indian Rupee only
    const currencies = [
        { code: 'INR', symbol: '₹', name: 'Indian Rupee', flag: '🇮🇳' }
    ];

    // Payment method options for India
    const paymentMethods = [
        { value: 'CREDIT_CARD', label: '💳 Credit Card', icon: '💳', description: 'Visa, Mastercard, RuPay' },
        { value: 'DEBIT_CARD', label: '💳 Debit Card', icon: '💳', description: 'Visa, Mastercard, RuPay, Maestro' },
        { value: 'MASTERCARD', label: '💳 Mastercard', icon: '💳', description: 'Mastercard Credit/Debit' },
        { value: 'RUPAY', label: '🟠 RuPay Card', icon: '🟠', description: 'RuPay Credit/Debit Card' },
        { value: 'NET_BANKING', label: '🏦 Net Banking', icon: '🏦', description: 'All major Indian banks' },
        { value: 'WALLET', label: '👛 Digital Wallet', icon: '👛', description: 'Paytm, PhonePe, Google Pay, Amazon Pay' },
        { value: 'EMI', label: '📅 EMI (Easy Monthly Installments)', icon: '📅', description: 'Credit Card EMI, Debit Card EMI' },
        { value: 'NEFT', label: '🏦 NEFT Transfer', icon: '🏦', description: 'National Electronic Funds Transfer' },
        { value: 'RTGS', label: '🏦 RTGS Transfer', icon: '🏦', description: 'Real Time Gross Settlement' },
        { value: 'IMPS', label: '📱 IMPS Transfer', icon: '📱', description: 'Immediate Payment Service' },
        { value: 'PAYTM', label: '📱 Paytm', icon: '📱', description: 'Paytm Wallet' },
        { value: 'PHONEPE', label: '📱 PhonePe', icon: '📱', description: 'PhonePe Wallet/UPI' },
        { value: 'GOOGLE_PAY', label: '📱 Google Pay', icon: '📱', description: 'Google Pay (Tez)' },
        { value: 'AMAZON_PAY', label: '📦 Amazon Pay', icon: '📦', description: 'Amazon Pay Wallet' },
        { value: 'FREECHARGE', label: '⚡ Freecharge', icon: '⚡', description: 'Freecharge Wallet' },
        { value: 'MOBIKWIK', label: '🟣 Mobikwik', icon: '🟣', description: 'Mobikwik Wallet' },
        { value: 'OLAMONEY', label: '🟢 Ola Money', icon: '🟢', description: 'Ola Money Wallet' }
    ];

    // Get selected payment method details
    const selectedPaymentMethod = paymentMethods.find(m => m.value === formData.paymentMethod);
    const isCardPayment = ['CREDIT_CARD', 'DEBIT_CARD', 'MASTERCARD', 'RUPAY'].includes(formData.paymentMethod);

    return (
        <form onSubmit={handleSubmit}>
            <div className="form-group">
                <label>Transaction ID *</label>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <input
                        type="text"
                        name="transactionId"
                        value={formData.transactionId}
                        onChange={handleChange}
                        required
                        disabled={isUpdate}
                        style={{ flex: 1, fontFamily: 'monospace' }}
                        readOnly={!isUpdate}
                    />
                    {!isUpdate && (
                        <button 
                            type="button" 
                            onClick={regenerateTransactionId}
                            className="btn btn-secondary"
                            style={{ padding: '0.9rem 1.5rem', whiteSpace: 'nowrap' }}
                        >
                            🔄 Regenerate
                        </button>
                    )}
                </div>
                {!isUpdate && (
                    <small style={{ color: '#94a3b8', display: 'block', marginTop: '5px' }}>
                        Transaction ID is auto-generated. Click regenerate to change.
                    </small>
                )}
            </div>

            <div className="form-group">
                <label>Customer Name *</label>
                <input
                    type="text"
                    name="customerName"
                    value={formData.customerName}
                    onChange={handleChange}
                    required
                    placeholder="Enter customer full name"
                />
            </div>

            <div className="form-group">
                <label>Customer Email *</label>
                <input
                    type="email"
                    name="customerEmail"
                    value={formData.customerEmail}
                    onChange={handleChange}
                    required
                    placeholder="customer@example.com"
                />
            </div>

            <div className="form-group">
                <label>Amount *</label>
                <input
                    type="number"
                    name="amount"
                    value={formData.amount}
                    onChange={handleChange}
                    step="0.01"
                    required
                    placeholder="Enter amount"
                />
            </div>

            <div className="form-group">
                <label>Currency *</label>
                <select name="currency" value={formData.currency} onChange={handleChange} required>
                    {currencies.map(currency => (
                        <option key={currency.code} value={currency.code}>
                            {currency.flag} {currency.code} - {currency.name} ({currency.symbol})
                        </option>
                    ))}
                </select>
                <small style={{ color: '#94a3b8', display: 'block', marginTop: '5px' }}>
                    🇮🇳 Only Indian Rupee (INR) is supported
                </small>
            </div>

            <div className="form-group">
                <label>Payment Method *</label>
                <select 
                    name="paymentMethod" 
                    value={formData.paymentMethod} 
                    onChange={handleChange} 
                    required
                >
                    <option value="">Select Payment Method</option>
                    {paymentMethods.map(method => (
                        <option key={method.value} value={method.value}>
                            {method.label}
                        </option>
                    ))}
                </select>
                {selectedPaymentMethod && (
                    <small style={{ color: '#a8c0ff', display: 'block', marginTop: '5px' }}>
                        {selectedPaymentMethod.description}
                    </small>
                )}
            </div>

            {isCardPayment && (
                <div className="form-group">
                    <label>Card Last Four Digits *</label>
                    <input
                        type="text"
                        name="cardLastFourDigits"
                        value={formData.cardLastFourDigits}
                        onChange={handleChange}
                        maxLength="4"
                        placeholder="Last 4 digits of card"
                        pattern="[0-9]{4}"
                        title="Please enter exactly 4 digits"
                        required={isCardPayment}
                    />
                    <small style={{ color: '#94a3b8', display: 'block', marginTop: '5px' }}>
                        Enter the last 4 digits of your card (e.g., 1234)
                    </small>
                </div>
            )}

            <div className="form-group">
                <label>Payment Status *</label>
                <select name="paymentStatus" value={formData.paymentStatus} onChange={handleChange} required>
                    <option value="PENDING">⏳ Pending</option>
                    <option value="COMPLETED">✅ Completed</option>
                    <option value="FAILED">❌ Failed</option>
                    <option value="REFUNDED">🔄 Refunded</option>
                </select>
            </div>

            <div className="form-group">
                <label>Payment Date *</label>
                <input
                    type="datetime-local"
                    name="paymentDate"
                    value={formData.paymentDate}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="form-group">
                <label>Description</label>
                <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows="3"
                    placeholder="Add any additional details about the payment..."
                />
            </div>

            <div className="form-group">
                <label>Billing Address</label>
                <textarea
                    name="billingAddress"
                    value={formData.billingAddress}
                    onChange={handleChange}
                    rows="2"
                    placeholder="Enter billing address"
                />
            </div>

            <button type="submit" className="btn btn-primary">
                {isUpdate ? 'Update Payment' : 'Create Payment'}
            </button>
        </form>
    );
};

export default PaymentForm;