import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to="/" className="navbar-brand">
                    Payment Gateway
                </Link>
                <div className="navbar-menu">
                    <Link to="/" className="navbar-item">
                        Dashboard
                    </Link>
                    <Link to="/create" className="navbar-item">
                        Create Payment
                    </Link>
                    <Link to="/customer" className="navbar-item">
                        Customer Payments
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;