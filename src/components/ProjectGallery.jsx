import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Github, BookOpen, X } from 'lucide-react';
import { selectedWork } from '../ProjectData';
import ProjectModal from './ProjectModal';

const ProjectGallery = () => {
    const [selectedProject, setSelectedProject] = useState(null);

    return (
        <section id="selected-work" className="py-24 px-4 max-w-7xl mx-auto">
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
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.3 }}
                        onClick={() => setSelectedProject(project)}
                        className="group relative cursor-pointer"
                    >
                        {/* Card Content */}
                        <div className="glass-panel p-8 h-full border border-white/5 hover:border-neonCyan/50 transition-colors duration-500 relative overflow-hidden shadow-lg hover:shadow-[0_0_30px_rgba(0,243,255,0.15)] flex flex-col">

                            {/* Category Badge */}
                            <div className="flex justify-between items-start mb-6">
                                <span className="text-neonCyan text-sm font-mono uppercase tracking-wider">{project.category}</span>
                                <div
                                    role="button"
                                    aria-label="View Source Code"
                                    className="cursor-pointer z-20"
                                    onClick={(e) => { e.stopPropagation(); window.open(project.link, '_blank'); }}
                                >
                                    <Github className="text-gray-400 hover:text-white transition-colors" size={20} />
                                </div>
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
                                <span className="flex items-center gap-2 group-hover:text-neonCyan transition-colors">
                                    View Project <ArrowUpRight size={16} />
                                </span>

                                {project.caseStudy && (
                                    <button className="flex items-center gap-2 text-neonPurple hover:text-white transition-colors ml-auto bg-neonPurple/10 px-4 py-2 rounded-full hover:bg-neonPurple/20">
                                        <BookOpen size={16} /> View Technical Deep Dive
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
                    <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
                )}
            </AnimatePresence>
        </section>
    );
};

export default ProjectGallery;
