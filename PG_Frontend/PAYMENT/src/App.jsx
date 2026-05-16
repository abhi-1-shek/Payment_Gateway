import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import CreatePayment from './pages/CreatePayment';
import PaymentDetailsPage from './pages/PaymentDetailsPage';
import UpdatePaymentPage from './pages/UpdatePaymentPage';
import CustomerPayments from './pages/CustomerPayments';

function App() {
    const [showScrollTop, setShowScrollTop] = useState(false);
    const [isLightTheme, setIsLightTheme] = useState(true);

    // Scroll to top button visibility
    useEffect(() => {
        const handleScroll = () => {
            setShowScrollTop(window.scrollY > 300);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Load theme from localStorage
    useEffect(() => {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            setIsLightTheme(false);
            document.body.classList.add('dark-theme');
            document.body.classList.remove('light-theme');
        } else {
            setIsLightTheme(true);
            document.body.classList.add('light-theme');
            document.body.classList.remove('dark-theme');
        }
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const toggleTheme = () => {
        if (isLightTheme) {
            document.body.classList.remove('light-theme');
            document.body.classList.add('dark-theme');
            localStorage.setItem('theme', 'dark');
        } else {
            document.body.classList.remove('dark-theme');
            document.body.classList.add('light-theme');
            localStorage.setItem('theme', 'light');
        }
        setIsLightTheme(!isLightTheme);
    };

    // Keyboard shortcuts
    useEffect(() => {
        const handleKeyPress = (e) => {
            // Ctrl + N for new payment
            if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
                e.preventDefault();
                window.location.href = '/create';
            }
            // Ctrl + D for dashboard
            if ((e.ctrlKey || e.metaKey) && e.key === 'd') {
                e.preventDefault();
                window.location.href = '/';
            }
            // Ctrl + C for customer payments
            if ((e.ctrlKey || e.metaKey) && e.key === 'c') {
                e.preventDefault();
                window.location.href = '/customer';
            }
            // Escape key to close modals
            if (e.key === 'Escape') {
                document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
            }
        };
        window.addEventListener('keydown', handleKeyPress);
        return () => window.removeEventListener('keydown', handleKeyPress);
    }, []);

    return (
        <Router>
            <div className="app">
                {/* Floating Ornaments for decoration */}
                <div className="floating-ornament" style={{ top: '10%', left: '3%', fontSize: '3rem', animationDelay: '0s' }}>💳</div>
                <div className="floating-ornament" style={{ bottom: '15%', right: '5%', fontSize: '4rem', animationDelay: '1s' }}>💰</div>
                <div className="floating-ornament" style={{ top: '25%', right: '8%', fontSize: '2.5rem', animationDelay: '2s' }}>💎</div>
                <div className="floating-ornament" style={{ bottom: '30%', left: '8%', fontSize: '3.5rem', animationDelay: '1.5s' }}>✨</div>
                <div className="floating-ornament" style={{ top: '60%', left: '85%', fontSize: '2rem', animationDelay: '2.5s' }}>⭐</div>
                <div className="floating-ornament" style={{ top: '80%', right: '15%', fontSize: '2.8rem', animationDelay: '3s' }}>🔒</div>
                <div className="floating-ornament" style={{ bottom: '50%', left: '15%', fontSize: '2.2rem', animationDelay: '3.5s' }}>💵</div>
                
                
                <Navbar />
                
                <main>
                    <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/create" element={<CreatePayment />} />
                        <Route path="/payment/:id" element={<PaymentDetailsPage />} />
                        <Route path="/update/:id" element={<UpdatePaymentPage />} />
                        <Route path="/customer" element={<CustomerPayments />} />
                    </Routes>
                </main>
                
                {/* Scroll to Top Button */}
                {showScrollTop && (
                    <button 
                        onClick={scrollToTop}
                        className="scroll-top-btn"
                        aria-label="Scroll to top"
                        title="Scroll to top"
                    >
                        ↑
                    </button>
                )}
                
                {/* Footer Bottom */}
                <div className="footer-bottom">
                    <p>&copy; 2026 Payment Gateway System. All rights reserved.</p>
                    <p className="footer-credit">🔒 Secure Payment Processing | 24/7 Customer Support | PCI DSS Compliant</p>
                </div>
            </div>
        </Router>
    );
}

export default App;