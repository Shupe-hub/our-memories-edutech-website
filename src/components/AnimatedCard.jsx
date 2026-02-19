// src/components/AnimatedCard.jsx
import React from 'react';
import { motion } from 'framer-motion';

const AnimatedCard = ({ children, delay = 0, className = '' }) => {
    return (
        <motion.div
            className={className}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
                duration: 0.5,
                delay: delay,
                ease: "easeOut"
            }}
            whileHover={{
                y: -10,
                transition: { duration: 0.2 }
            }}
        >
            {children}
        </motion.div>
    );
};

export default AnimatedCard;