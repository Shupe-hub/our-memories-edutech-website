import React, { useState } from 'react';
import { motion } from 'framer-motion';
import AnimatedSection from './AnimatedSection';
import AnimatedTitle from './AnimatedTitle';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaPaperPlane } from 'react-icons/fa';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Thank you ${formData.name}! We'll contact you at ${formData.email} soon.`);
        setFormData({ name: '', email: '', subject: '', message: '' });
    };

    return (
        <AnimatedSection id="contact" className="section-padding bg-dark" delay={0.3}>
            <div className="container mx-auto px-4">
                <AnimatedTitle>
                    <h2 className="section-title">Contact Us</h2>
                </AnimatedTitle>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h3 className="text-2xl font-bold text-primary mb-6">Get In Touch</h3>
                        <p className="text-dark-text mb-8">
                            Ready to transform your educational or business processes with technology?
                            Contact us for a free consultation and quote.
                        </p>

                        <div className="space-y-6">
                            {[
                                { icon: FaMapMarkerAlt, title: 'Address', text: 'STAND NO 363 MADEIRA VILLAGE GA SEKORORO, MADEIRA VILLAGE, LIMPOPO, 0890' },
                                { icon: FaPhone, title: 'Phone', text: '+27 12 345 6789' },
                                { icon: FaEnvelope, title: 'Email', text: 'info@ourmemoriesedutech.co.za' }
                            ].map((item, index) => (
                                <motion.div
                                    key={index}
                                    className="flex items-start gap-4"
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1, duration: 0.5 }}
                                >
                                    <div className="bg-dark-card p-3 rounded-full shadow-md">
                                        <item.icon className="text-secondary text-xl" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-primary">{item.title}</h4>
                                        <p className="text-dark-text">{item.text}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <form onSubmit={handleSubmit} className="card">
                            {['name', 'email', 'subject'].map((field, index) => (
                                <motion.div
                                    key={field}
                                    className="mb-4"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1, duration: 0.5 }}
                                >
                                    <label className="block text-primary mb-2 capitalize" htmlFor={field}>
                                        {field === 'name' ? 'Full Name' :
                                            field === 'email' ? 'Email Address' : 'Subject'}
                                    </label>
                                    <input
                                        type={field === 'email' ? 'email' : 'text'}
                                        id={field}
                                        name={field}
                                        value={formData[field]}
                                        onChange={handleChange}
                                        className="form-input"
                                        required
                                    />
                                </motion.div>
                            ))}

                            <motion.div
                                className="mb-6"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3, duration: 0.5 }}
                            >
                                <label className="block text-primary mb-2" htmlFor="message">
                                    Message
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows="5"
                                    className="form-textarea"
                                    required
                                ></textarea>
                            </motion.div>

                            <motion.button
                                type="submit"
                                className="btn btn-primary w-full flex items-center justify-center gap-2"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <FaPaperPlane />
                                Send Message
                            </motion.button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </AnimatedSection>
    );
};

export default Contact;