import React from 'react';
import { motion } from 'framer-motion';
import ServiceCard from './ServiceCard';
import AnimatedSection from './AnimatedSection';
import AnimatedTitle from './AnimatedTitle';
import {
    FaLaptopCode, FaCode, FaCloud,
    FaChartLine, FaPaintBrush, FaGraduationCap
} from 'react-icons/fa';

const Services = () => {
    const services = [
        { icon: FaLaptopCode, title: 'Educational Technology', description: 'Learning Management Systems (LMS), E-Learning Platforms, Student Management Systems, Educational App Development.' },
        { icon: FaCode, title: 'Software Development', description: 'Custom Web & Mobile Applications, Enterprise Systems, API Development & Integration, System Maintenance.' },
        { icon: FaCloud, title: 'Cloud & IT Solutions', description: 'Cloud Migration, Server Management, Cybersecurity, Data Protection, Backup & Disaster Recovery.' },
        { icon: FaChartLine, title: 'IT Consulting', description: 'Digital Transformation, IT Strategy & Planning, System Analysis & Design, Technology Advisory.' },
        { icon: FaPaintBrush, title: 'UI/UX Design', description: 'User Interface Design, User Experience Optimization, Wireframing & Prototyping, Branding.' },
        { icon: FaGraduationCap, title: 'Training & Support', description: 'Software Training, ICT Workshops, Educational Technology Training, Technical Support & Documentation.' },
    ];

    return (
        <AnimatedSection id="services" className="section-padding bg-dark" delay={0.1}>
            <div className="container mx-auto px-4">
                <AnimatedTitle>
                    <h2 className="section-title">Our Services</h2>
                </AnimatedTitle>

                <motion.p
                    className="text-center text-dark-text text-lg mb-12 max-w-3xl mx-auto"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                >
                    Comprehensive IT & EduTech solutions tailored to meet the unique needs of educational institutions and businesses.
                </motion.p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{
                                duration: 0.5,
                                delay: index * 0.1,
                                ease: "easeOut"
                            }}
                        >
                            <ServiceCard
                                icon={service.icon}
                                title={service.title}
                                description={service.description}
                            />
                        </motion.div>
                    ))}
                </div>
            </div>
        </AnimatedSection>
    );
};

export default Services;