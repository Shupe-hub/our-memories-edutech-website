import React from 'react';
import { motion } from 'framer-motion';

const ServiceCard = ({ icon: Icon, title, description }) => {
    return (
        <motion.div
            className="card hover:border-secondary transition-all duration-300"
            whileHover={{
                y: -10,
                transition: { duration: 0.2 }
            }}
        >
            <motion.div
                className="text-4xl text-secondary mb-4"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.2 }}
            >
                <Icon />
            </motion.div>
            <h3 className="text-xl font-bold text-primary mb-3">{title}</h3>
            <p className="text-dark-text">{description}</p>
        </motion.div>
    );
};

export default ServiceCard;