import React, { useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const navItems = [
        { name: 'Home', href: '#home' },
        { name: 'Services', href: '#services' },
        { name: 'About', href: '#about' },
        { name: 'Contact', href: '#contact' },
    ];

    React.useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`fixed w-full z-50 transition-all duration-300 ${
            scrolled
                ? 'bg-dark-card/95 backdrop-blur-lg border-b border-dark-border shadow-xl py-3'
                : 'bg-dark-card border-b border-dark-border shadow-lg py-4'
        }`}>
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center">
                    {/* Logo Section */}
                    <div className="flex items-center space-x-3">
                        <div className="flex items-center space-x-3">
                            {/*
                            <img
                                src="/download%20(2).png"
                                alt="Our Memories EduTech"
                                className="h-20 w-auto" // Adjust height as needed
                            />
                            */}
                            <div className="text-1xl font-bold">
                                <div className="text-primary">Our Memories</div>
                                <div className="text-secondary text-xl">EduTech</div>
                            </div>
                        </div>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center space-x-8">
                        {navItems.map((item) => (
                            <a
                                key={item.name}
                                href={item.href}
                                className="nav-link"
                            >
                                {item.name}
                            </a>
                        ))}

                        {/* Get Quote Button with Gradient Border */}
                        <a
                            href="#contact"
                            className="relative px-6 py-3 font-semibold text-white rounded-lg overflow-hidden group"
                        >
                            {/* Gradient Border (2px thick) */}
                            <span className="absolute inset-0 bg-gradient-to-r from-secondary to-accent rounded-lg"></span>

                            {/* Button Background */}
                            <span className="absolute inset-[2px] bg-dark rounded-lg group-hover:bg-dark-card transition-colors duration-300"></span>

                            {/* Button Text */}
                            <span className="relative z-10 group-hover:text-accent transition-colors duration-300">
                                Get Quote
                            </span>
                        </a>
                    </nav>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-2xl text-primary"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <FaTimes /> : <FaBars />}
                    </button>
                </div>

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <div className="md:hidden mt-4 pb-4 border-t border-dark-border pt-4">
                        <div className="flex flex-col space-y-4">
                            {navItems.map((item) => (
                                <a
                                    key={item.name}
                                    href={item.href}
                                    className="nav-link py-2"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {item.name}
                                </a>
                            ))}

                            {/* Mobile Get Quote Button with Gradient Border */}
                            <a
                                href="#contact"
                                className="relative px-6 py-3 font-semibold text-white rounded-lg overflow-hidden group w-full text-center"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {/* Gradient Border */}
                                <span className="absolute inset-0 bg-gradient-to-r from-secondary to-accent rounded-lg"></span>

                                {/* Button Background */}
                                <span className="absolute inset-[2px] bg-dark rounded-xl group-hover:bg-dark-card transition-colors duration-300"></span>

                                {/* Button Text */}
                                <span className="relative z-10 group-hover:text-accent transition-colors duration-300">
                                    Get Quote
                                </span>
                            </a>
                        </div>
                    </div>
                )}
            </div>
        </header>
    );
};

export default Header;