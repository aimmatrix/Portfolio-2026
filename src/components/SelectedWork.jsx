import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Github, BookOpen, X } from 'lucide-react';
import { selectedWork } from '../ProjectData';

const SelectedWork = () => {
    const [selectedProject, setSelectedProject] = useState(null);

    return (
        <section className="py-24 px-4 max-w-7xl mx-auto">
            <motion.h2
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="text-4xl font-display font-bold mb-16 text-center md:text-left"
            >
                Selected <span className="text-gray-500">Work</span>
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {selectedWork.map((project) => (
                    <motion.div
                        key={project.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="group relative"
                    >
                        {/* Card Content */}
                        <div className="glass-panel p-8 h-full hover:border-neonCyan/30 transition-colors duration-500 relative overflow-hidden group-hover:shadow-[0_0_30px_rgba(0,243,255,0.1)] flex flex-col">

                            {/* Category Badge */}
                            <div className="flex justify-between items-start mb-6">
                                <span className="text-neonCyan text-sm font-mono uppercase tracking-wider">{project.category}</span>
                                <Github className="text-gray-400 hover:text-white transition-colors cursor-pointer" size={20} />
                            </div>

                            {/* Title & Description */}
                            <h3 className="text-3xl font-bold mb-4 group-hover:text-neonCyan transition-colors">{project.title}</h3>
                            <p className="text-gray-400 mb-8 leading-relaxed">
                                {project.description}
                            </p>

                            {/* Tags */}
                            <div className="flex flex-wrap gap-2 mb-8 mt-auto">
                                {project.tech.map((t, i) => (
                                    <span key={i} className="px-3 py-1 bg-white/5 rounded-md text-xs text-gray-300">
                                        {t}
                                    </span>
                                ))}
                            </div>

                            {/* Actions */}
                            <div className="flex items-center gap-6 text-sm font-semibold pt-6 border-t border-white/10">
                                <span className="flex items-center gap-2 cursor-pointer hover:text-neonCyan transition-colors">
                                    View Project <ArrowUpRight size={16} />
                                </span>

                                {project.caseStudy && (
                                    <button
                                        onClick={() => setSelectedProject(project)}
                                        className="flex items-center gap-2 text-neonPurple hover:text-white transition-colors"
                                    >
                                        <BookOpen size={16} /> Case Study
                                    </button>
                                )}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Case Study Modal */}
            <AnimatePresence>
                {selectedProject && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedProject(null)}
                            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                        />

                        <motion.div
                            layoutId={`project-${selectedProject.id}`}
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="glass-panel w-full max-w-2xl max-h-[80vh] overflow-y-auto relative z-10 p-8 md:p-12 border-neonPurple/30 shadow-[0_0_50px_rgba(188,19,254,0.1)]"
                        >
                            <button
                                onClick={() => setSelectedProject(null)}
                                className="absolute top-6 right-6 text-gray-400 hover:text-white"
                            >
                                <X size={24} />
                            </button>

                            <h3 className="text-3xl font-bold mb-2 text-white">{selectedProject.title}</h3>
                            <span className="text-neonPurple font-mono text-sm mb-8 block">Technical Case Study</span>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                                <div className="space-y-4">
                                    <h4 className="text-xl font-bold text-red-400 mb-3 border-b border-red-400/20 pb-2">The Problem</h4>
                                    <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                                        {selectedProject.caseStudy.challenge}
                                    </p>
                                </div>

                                <div className="space-y-6">
                                    <h4 className="text-xl font-bold text-emerald-400 mb-4 border-b border-emerald-400/20 pb-2">The Engineering Solution</h4>
                                    <div className="space-y-6">
                                        {selectedProject.caseStudy.solutions.map((sol, idx) => (
                                            <div key={idx} className="bg-white/5 p-4 rounded-lg border-l-2 border-emerald-500/50">
                                                <h5 className="font-bold text-emerald-300 mb-2 text-sm">{sol.title}</h5>
                                                <p className="text-gray-400 text-sm">{sol.desc}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default SelectedWork;
