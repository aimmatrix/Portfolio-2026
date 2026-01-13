import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

const Hero = () => {
    return (
        <section className="min-h-screen flex flex-col justify-center items-center relative px-4 text-center">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="relative z-10"
            >
                <span className="inline-block py-1 px-3 rounded-full bg-glass border border-glassBorder text-sm text-neonCyan mb-6 tracking-wide">
                    Class of 2027 — Available for Internships
                </span>

                <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 tracking-tight">
                    Muhammad <span className="text-gradient">Usman</span>
                </h1>

                <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
                    2nd Year Computer Science Student at Middlesex University. <br />
                    Engineering full-stack environments and interactive logic systems.
                </p>

                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => document.getElementById('selected-work')?.scrollIntoView({ behavior: 'smooth' })}
                    className="bg-white text-black px-8 py-3 rounded-full font-semibold hover:bg-neonCyan hover:text-black transition-colors duration-300 cursor-hover"
                >
                    View Work
                </motion.button>
            </motion.div>

            {/* Decorative Elements */}
            <div className="absolute top-1/4 left-10 w-64 h-64 bg-neonPurple/20 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-1/4 right-10 w-64 h-64 bg-neonCyan/20 rounded-full blur-[100px] pointer-events-none" />

            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute bottom-10 text-gray-500"
            >
                <ArrowDown size={24} />
            </motion.div>
        </section>
    );
};

export default Hero;
