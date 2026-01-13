import { motion } from 'framer-motion';
import { skills } from '../ProjectData';

const Skills = () => {
    return (
        <section className="py-20 px-4 max-w-6xl mx-auto">
            <h2 className="text-3xl font-display font-bold text-center mb-16">
                Technical <span className="text-gradient">Arsenal</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {skills.map((skillGroup, groupIndex) => (
                    <motion.div
                        key={groupIndex}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: groupIndex * 0.1 }}
                        className="glass-panel p-6"
                    >
                        <h3 className="text-xl font-bold mb-6 text-neonCyan/80">{skillGroup.category}</h3>
                        <div className="flex flex-wrap gap-3">
                            {skillGroup.items.map((skill, index) => (
                                <span
                                    key={index}
                                    className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-gray-300 hover:text-white hover:border-neonPurple/50 transition-colors cursor-default"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Skills;
