import React from 'react';
import "../index.css";
import { FaWhatsapp, FaFacebook, FaTwitter } from 'react-icons/fa';
export default function Navbar1() {
    const currentDate = new Date().toLocaleDateString();
    return (
        <div className="navbar2-wrapper">
            <section id="custom-header">
                <nav className="navbar navbar-expand-lg navbar-light w-100 shadow navbar-bg">
                    <div className="custom-container">
                        {/* Left Side - Bold Date */}
                        <div className="custom-date">
                            <span>{currentDate}</span>
                        </div>
                        {/* Center - Horizontal Sliding Text */}
                        <div className="custom-center">
                            <div className="sliding-text">
                                <span>Welcome &nbsp; Stay &nbsp; Updated &nbsp;  Enjoy &nbsp; Browsing</span>
                            </div>
                        </div>
                        {/* Right Side - Social Media Icons */}
                        <div className="custom-social-links">
                            <a href="https://wa.me/" target="_blank" rel="noopener noreferrer">
                                <FaWhatsapp className="custom-icon whatsapp-icon" />
                            </a>
                            <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer">
                                <FaFacebook className="custom-icon facebook-icon" />
                            </a>
                            <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer">
                                <FaTwitter className="custom-icon twitter-icon" />
                            </a>
                        </div>
                    </div>
                </nav>
            </section>
        </div>
    );
}






