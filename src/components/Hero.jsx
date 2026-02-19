import React from 'react';
import { motion } from 'framer-motion';
import AnimatedTitle from './AnimatedTitle';

const Hero = () => {
    return (
        <section
            id="home"
            className="pt-32 pb-20 md:pt-40 md:pb-28"
            style={{
                backgroundImage: `linear-gradient(rgba(17, 24, 39, 0.9), rgba(17, 24, 39, 0.9)), url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
            }}
        >
            <div className="container mx-auto px-4 text-center">
                <AnimatedTitle>
                    <h1 className="text-4xl md:text-6xl font-bold mb-6 text-primary">
                        Transforming Education Through Technology
                    </h1>
                </AnimatedTitle>

                <motion.p
                    className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-dark-text"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                >
                    Custom EduTech solutions and comprehensive IT services for schools, institutions, and businesses across South Africa.
                </motion.p>

                <motion.div
                    className="flex flex-col md:flex-row gap-4 justify-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                >
                    <a href="#services" className="btn btn-primary text-lg px-8 py-4">
                        Our Services
                    </a>
                    <a href="#contact" className="btn btn-accent text-lg px-8 py-4">
                        Free Consultation
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;