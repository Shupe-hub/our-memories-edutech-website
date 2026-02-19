import React from 'react';
import { motion } from 'framer-motion';
import AnimatedSection from './AnimatedSection';
import AnimatedTitle from './AnimatedTitle';

const About = () => {
    return (
        <AnimatedSection id="about" className="section-padding bg-dark-card" delay={0.2}>
            <div className="container mx-auto px-4">
                <AnimatedTitle>
                    <h2 className="section-title">About Us</h2>
                </AnimatedTitle>

                <div className="flex flex-col lg:flex-row items-center gap-12">
                    <motion.div
                        className="lg:w-1/2"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <img
                            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                            alt="Our Memories EduTech Team"
                            className="rounded-xl shadow-lg w-full"
                        />
                    </motion.div>

                    <motion.div
                        className="lg:w-1/2"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <h3 className="text-2xl font-bold text-primary mb-4">
                            Your Trusted Partner in Educational Technology
                        </h3>
                        <p className="text-dark-text mb-4">
                            Our Memories EduTech (Pty) Ltd is a South African registered company specializing in innovative
                            educational technology solutions. We combine technical expertise with pedagogical understanding
                            to create tools that enhance teaching and learning.
                        </p>
                        <p className="text-dark-text mb-4">
                            Founded in 2026, our mission is to bridge the gap between technology and education, providing
                            schools, universities, and businesses with cutting-edge solutions that are practical, scalable,
                            and effective.
                        </p>
                        <p className="text-dark-text mb-6">
                            As a registered entity with the Companies and Intellectual Property Commission (CIPC), we are
                            committed to professional standards, compliance, and delivering value to our clients across
                            South Africa.
                        </p>
                        <motion.div
                            className="bg-dark p-4 rounded-lg mb-6"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                        >
                            <p className="font-semibold text-primary">Company Registration:</p>
                            <p className="text-secondary">2026/102027/07</p>
                        </motion.div>
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <a href="#contact" className="btn btn-primary">
                                Contact Us Today
                            </a>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </AnimatedSection>
    );
};

export default About;