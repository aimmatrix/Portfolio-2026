import { motion, AnimatePresence } from 'framer-motion';
import { X, Github, ArrowUpRight } from 'lucide-react';
import { useEffect } from 'react';

const ProjectModal = ({ project, onClose }) => {
    // Lock scroll when modal is open
    useEffect(() => {
        if (project) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [project]);

    // Handle Esc key
    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [onClose]);

    if (!project) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                />

                <motion.div
                    layoutId={`project-${project.id}`}
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    onClick={(e) => e.stopPropagation()}
                    className="w-full max-w-4xl max-h-[85vh] overflow-y-auto relative z-10 bg-zinc-950/70 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl"
                >
                    <div className="p-8 md:p-10">
                        {/* Top: Title & Close */}
                        <div className="flex justify-between items-start mb-8">
                            <div>
                                <h3 className="text-3xl font-display font-bold text-white mb-2">{project.title}</h3>
                                <p className="text-neonCyan font-mono text-sm tracking-wide">Technical Landscape Analysis</p>
                            </div>
                            <button
                                onClick={onClose}
                                className="text-gray-400 hover:text-white bg-white/5 p-2 rounded-full hover:bg-white/10 transition-colors"
                                aria-label="Close modal"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        {/* Middle: Deep Dive Content */}
                        {project.caseStudy ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-10">
                                <div className="space-y-4">
                                    <h4 className="text-lg font-bold text-red-400 border-b border-red-400/20 pb-2 flex items-center gap-2">
                                        The Problem
                                    </h4>
                                    <p className="text-gray-300 leading-relaxed text-sm md:text-base border-l-2 border-red-400/30 pl-4 bg-red-400/5 p-4 rounded-r-lg">
                                        {project.caseStudy.challenge}
                                    </p>
                                </div>

                                <div className="space-y-6">
                                    <h4 className="text-lg font-bold text-emerald-400 border-b border-emerald-400/20 pb-2 flex items-center gap-2">
                                        The Engineering Solution
                                    </h4>
                                    <div className="space-y-4">
                                        {project.caseStudy.solutions.map((sol, idx) => (
                                            <div key={idx} className="bg-emerald-400/5 p-4 rounded-lg border border-emerald-400/10">
                                                <h5 className="font-bold text-emerald-300 mb-1 text-sm">{sol.title}</h5>
                                                <p className="text-gray-400 text-xs leading-relaxed">{sol.desc}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <p className="text-gray-400 mb-8 italic">Full technical breakdown coming soon.</p>
                        )}

                        {/* Bottom: Tech Stack & Links */}
                        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-8 border-t border-white/10">
                            <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                                {project.tech.map((t, i) => (
                                    <span key={i} className="px-3 py-1 bg-white/5 border border-white/10 rounded-md text-xs text-gray-300">
                                        {t}
                                    </span>
                                ))}
                            </div>

                            <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 px-6 py-2.5 bg-neonPurple/10 text-neonPurple hover:bg-neonPurple hover:text-white rounded-full transition-all font-semibold text-sm"
                            >
                                <Github size={18} />
                                View Repository
                            </a>
                        </div>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default ProjectModal;
