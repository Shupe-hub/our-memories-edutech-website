// src/components/AnimatedTitle.jsx
import React from 'react';
import { motion } from 'framer-motion';

const AnimatedTitle = ({ children, className = '' }) => {
    return (
        <motion.div
            className={className}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
                duration: 0.6,
                ease: "easeOut"
            }}
        >
            {children}
        </motion.div>
    );
};

export default AnimatedTitle;