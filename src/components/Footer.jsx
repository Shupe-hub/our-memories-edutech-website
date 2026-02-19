// src/components/Footer.jsx
import React from 'react';
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="bg-dark-card border-t border-dark-border">
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Company Info */}
                    <div>
                        <div className="text-2xl font-bold mb-4">
                            <div className="text-primary">Our Memories</div>
                            <div className="text-secondary">EduTech</div>
                        </div>
                        <p className="text-dark-text mb-4">
                            Transforming Education Through Technology. Your trusted partner in educational technology solutions.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="text-dark-text hover:text-accent text-xl transition-colors">
                                <FaFacebook />
                            </a>
                            <a href="#" className="text-dark-text hover:text-accent text-xl transition-colors">
                                <FaTwitter />
                            </a>
                            <a href="#" className="text-dark-text hover:text-accent text-xl transition-colors">
                                <FaLinkedin />
                            </a>
                            <a href="#" className="text-dark-text hover:text-accent text-xl transition-colors">
                                <FaInstagram />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-xl font-bold mb-4 text-primary">Quick Links</h4>
                        <ul className="space-y-2">
                            <li><a href="#home" className="text-dark-text hover:text-primary transition-colors">Home</a></li>
                            <li><a href="#services" className="text-dark-text hover:text-primary transition-colors">Services</a></li>
                            <li><a href="#about" className="text-dark-text hover:text-primary transition-colors">About</a></li>
                            <li><a href="#contact" className="text-dark-text hover:text-primary transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-xl font-bold mb-4 text-primary">Services</h4>
                        <ul className="space-y-2">
                            <li><a href="#" className="text-dark-text hover:text-primary transition-colors">EduTech Solutions</a></li>
                            <li><a href="#" className="text-dark-text hover:text-primary transition-colors">Software Development</a></li>
                            <li><a href="#" className="text-dark-text hover:text-primary transition-colors">IT Consulting</a></li>
                            <li><a href="#" className="text-dark-text hover:text-primary transition-colors">Training & Support</a></li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h4 className="text-xl font-bold mb-4 text-primary">Legal</h4>
                        <ul className="space-y-2">
                            <li><a href="#" className="text-dark-text hover:text-primary transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="text-dark-text hover:text-primary transition-colors">Terms of Service</a></li>
                            <li className="text-dark-text">Registration: 2026/102027/07</li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-dark-border mt-8 pt-8 text-center text-gray-500">
                    <p>&copy; {new Date().getFullYear()} Our Memories EduTech (Pty) Ltd. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;