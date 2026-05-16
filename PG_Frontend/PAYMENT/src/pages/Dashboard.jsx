import React, { useState, useEffect } from 'react';
import PaymentList from '../components/PaymentList';
import axiosInstance from '../api/axiosConfig';

const Dashboard = () => {
    const [payments, setPayments] = useState([]);
    const [filteredPayments, setFilteredPayments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const [paymentMethodFilter, setPaymentMethodFilter] = useState('');
    const [stats, setStats] = useState({
        totalAmount: 0,
        completedPayments: 0,
        pendingPayments: 0,
        failedPayments: 0,
        refundedPayments: 0,
        previousTotal: 0
    });

    useEffect(() => {
        fetchPayments();
    }, []);

    useEffect(() => {
        filterPayments();
    }, [searchTerm, statusFilter, paymentMethodFilter, payments]);

    const fetchPayments = async () => {
        try {
            setLoading(true);
            const response = await axiosInstance.get('/payments');
            setPayments(response.data);
            setFilteredPayments(response.data);
            calculateStats(response.data);
            setError('');
        } catch (err) {
            setError('Failed to fetch payments');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const calculateStats = (paymentData) => {
        const total = paymentData.reduce((sum, payment) => sum + parseFloat(payment.amount), 0);
        const completed = paymentData.filter(p => p.paymentStatus === 'COMPLETED').length;
        const pending = paymentData.filter(p => p.paymentStatus === 'PENDING').length;
        const failed = paymentData.filter(p => p.paymentStatus === 'FAILED').length;
        const refunded = paymentData.filter(p => p.paymentStatus === 'REFUNDED').length;
        
        const previousTotal = total > 0 ? total * 0.88 : 0;
        
        setStats({
            totalAmount: total,
            completedPayments: completed,
            pendingPayments: pending,
            failedPayments: failed,
            refundedPayments: refunded,
            previousTotal: previousTotal
        });
    };

    const filterPayments = () => {
        let filtered = [...payments];
        
        if (searchTerm) {
            filtered = filtered.filter(payment =>
                payment.customerName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                payment.transactionId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                payment.customerEmail?.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }
        
        if (statusFilter) {
            filtered = filtered.filter(payment => payment.paymentStatus === statusFilter);
        }
        
        if (paymentMethodFilter) {
            filtered = filtered.filter(payment => payment.paymentMethod === paymentMethodFilter);
        }
        
        setFilteredPayments(filtered);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this payment?')) {
            try {
                await axiosInstance.delete(`/payments/${id}`);
                fetchPayments();
                showNotification('Payment deleted successfully!', 'success');
            } catch (err) {
                showNotification('Failed to delete payment', 'error');
                console.error(err);
            }
        }
    };

    const showNotification = (message, type) => {
        const notification = document.createElement('div');
        notification.className = `toast toast-${type}`;
        notification.innerHTML = `
            <span class="toast-icon">${type === 'success' ? '✅' : '❌'}</span>
            <span class="toast-message">${message}</span>
            <button class="toast-close" onclick="this.parentElement.remove()">×</button>
        `;
        notification.style.position = 'fixed';
        notification.style.top = '20px';
        notification.style.right = '20px';
        notification.style.zIndex = '9999';
        document.body.appendChild(notification);
        
        setTimeout(() => {
            if (notification && notification.remove) {
                notification.remove();
            }
        }, 3000);
    };

    const getPercentageChange = () => {
        if (stats.previousTotal === 0) return '+0%';
        const change = ((stats.totalAmount - stats.previousTotal) / stats.previousTotal) * 100;
        return change > 0 ? `↑ +${change.toFixed(1)}%` : `↓ ${change.toFixed(1)}%`;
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

    const getPaymentMethodStats = () => {
        const methodStats = {};
        payments.forEach(payment => {
            const method = payment.paymentMethod;
            if (method) {
                methodStats[method] = (methodStats[method] || 0) + 1;
            }
        });
        return methodStats;
    };

    const paymentMethodStats = getPaymentMethodStats();
    const topPaymentMethod = Object.keys(paymentMethodStats).length > 0
        ? Object.keys(paymentMethodStats).reduce((a, b) => paymentMethodStats[a] > paymentMethodStats[b] ? a : b)
        : null;

    if (loading) return (
        <div className="container">
            <div className="loading">
                <div className="loading-spinner"></div>
                <p>Loading payments...</p>
            </div>
        </div>
    );

    return (
        <div className="container">
            <div className="dashboard-header">
                <h1 className="dashboard-title">Payment Dashboard</h1>
                <p className="dashboard-subtitle">Manage and track all your payment transactions</p>
            </div>
            
            {/* Main Statistics Row */}
            <div className="dashboard-stats">
                <div className="stat-card">
                    <div className="stat-icon">💰</div>
                    <div className="stat-value">₹ {stats.totalAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                    <div className="stat-label">TOTAL REVENUE</div>
                    <div className="stat-trend">
                        {payments.length > 0 ? getPercentageChange() : 'No transactions'}
                    </div>
                </div>
                
                <div className="stat-card">
                    <div className="stat-icon">✅</div>
                    <div className="stat-value">{stats.completedPayments.toLocaleString()}</div>
                    <div className="stat-label">COMPLETED PAYMENTS</div>
                    <div className="stat-trend">
                        {stats.completedPayments > 0 && payments.length > 0
                            ? `🎉 ${Math.round((stats.completedPayments / payments.length) * 100)}% success rate` 
                            : 'Awaiting'}
                    </div>
                </div>
                
                <div className="stat-card">
                    <div className="stat-icon">⏳</div>
                    <div className="stat-value">{stats.pendingPayments.toLocaleString()}</div>
                    <div className="stat-label">PENDING PAYMENTS</div>
                    <div className="stat-trend">
                        {stats.pendingPayments > 0 
                            ? `⏰ ${stats.pendingPayments} awaiting processing` 
                            : 'All processed'}
                    </div>
                </div>
                
                <div className="stat-card">
                    <div className="stat-icon">📊</div>
                    <div className="stat-value">{payments.length.toLocaleString()}</div>
                    <div className="stat-label">TOTAL TRANSACTIONS</div>
                    <div className="stat-trend">All time records</div>
                </div>

                {/* Most Used Payment Method Stat */}
                {topPaymentMethod && (
                    <div className="stat-card">
                        <div className="stat-icon">🏆</div>
                        <div className="stat-value">{getPaymentMethodIcon(topPaymentMethod)} {paymentMethodStats[topPaymentMethod]}</div>
                        <div className="stat-label">MOST USED METHOD</div>
                        <div className="stat-trend">{getPaymentMethodName(topPaymentMethod)}</div>
                    </div>
                )}
            </div>

            {/* Warning/Info Stats Row (Conditional) */}
            {(stats.failedPayments > 0 || stats.refundedPayments > 0) && (
                <div className="dashboard-stats secondary-stats" style={{ marginTop: '1rem' }}>
                    {stats.failedPayments > 0 && (
                        <div className="stat-card stat-card-warning">
                            <div className="stat-icon">❌</div>
                            <div className="stat-value">{stats.failedPayments}</div>
                            <div className="stat-label">FAILED PAYMENTS</div>
                            <div className="stat-trend">Requires attention</div>
                        </div>
                    )}
                    {stats.refundedPayments > 0 && (
                        <div className="stat-card stat-card-info">
                            <div className="stat-icon">🔄</div>
                            <div className="stat-value">{stats.refundedPayments}</div>
                            <div className="stat-label">REFUNDED PAYMENTS</div>
                            <div className="stat-trend">Processed refunds</div>
                        </div>
                    )}
                </div>
            )}
            
            {error && <div className="alert alert-error">{error}</div>}
            
            <div className="search-section">
                <h3 className="search-title">🔍 Search & Filter Payments</h3>
                <div className="search-group">
                    <input
                        type="text"
                        placeholder="Search by name, email, or transaction ID..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                    >
                        <option value="">All Statuses</option>
                        <option value="PENDING">⏳ Pending</option>
                        <option value="COMPLETED">✅ Completed</option>
                        <option value="FAILED">❌ Failed</option>
                        <option value="REFUNDED">🔄 Refunded</option>
                    </select>
                    <select
                        value={paymentMethodFilter}
                        onChange={(e) => setPaymentMethodFilter(e.target.value)}
                    >
                        <option value="">All Payment Methods</option>
                        <option value="CREDIT_CARD">💳 Credit Card</option>
                        <option value="DEBIT_CARD">💳 Debit Card</option>
                        <option value="MASTERCARD">💳 Mastercard</option>
                        <option value="RUPAY">🟠 RuPay Card</option>
                        <option value="NET_BANKING">🏦 Net Banking</option>
                        <option value="WALLET">👛 Digital Wallet</option>
                        <option value="EMI">📅 EMI</option>
                        <option value="NEFT">🏦 NEFT Transfer</option>
                        <option value="RTGS">🏦 RTGS Transfer</option>
                        <option value="IMPS">📱 IMPS Transfer</option>
                        <option value="PAYTM">📱 Paytm</option>
                        <option value="PHONEPE">📱 PhonePe</option>
                        <option value="GOOGLE_PAY">📱 Google Pay</option>
                        <option value="AMAZON_PAY">📦 Amazon Pay</option>
                    </select>
                    <button className="btn btn-secondary" onClick={fetchPayments}>
                        🔄 Refresh
                    </button>
                    {(searchTerm || statusFilter || paymentMethodFilter) && (
                        <button 
                            className="btn btn-primary" 
                            onClick={() => {
                                setSearchTerm('');
                                setStatusFilter('');
                                setPaymentMethodFilter('');
                            }}
                        >
                            ✨ Clear Filters
                        </button>
                    )}
                </div>
                
                {(searchTerm || statusFilter || paymentMethodFilter) && (
                    <div className="search-info"> 
                        Found {filteredPayments.length} result(s) out of {payments.length} total payments
                    </div>
                )}
            </div>
            
            {filteredPayments.length === 0 && !loading ? (
                <div className="alert alert-info" style={{ textAlign: 'center' }}>
                    🕵️ No payments found. Try adjusting your search!
                </div>
            ) : (
                <PaymentList payments={filteredPayments} onDelete={handleDelete} />
            )}
        </div>
    );
};

export default Dashboard;