import { motion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';

const Experience = () => {
    const experiences = [
        {
            id: 1,
            role: "Software Engineering Intern",
            company: "Z's Oven",
            date: "Summer 2024",
            achievements: [
                "Full-Stack Development: Designed and deployed a responsive company website, improving digital presence and customer accessibility.",
                "System Automation: Engineered a custom Java-based Data Entry System to streamline internal inventory tracking, reducing manual entry errors by ~30%.",
                "Database Integration: Implemented localized storage solutions to ensure secure and efficient retrieval of business transaction records.",
                "Cross-Platform Logic: Bridged the gap between legacy paper processes and modern digital workflows through custom software tools."
            ]
        }
    ];

    return (
        <section className="py-20 px-4 max-w-4xl mx-auto">
            <h2 className="text-3xl font-display font-bold text-center mb-16">
                Professional <span className="text-gradient">Experience</span>
            </h2>

            <div className="space-y-12">
                {experiences.map((exp, index) => (
                    <motion.div
                        key={exp.id}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="glass-panel p-8 md:p-10 border-l-4 border-l-neonCyan"
                    >
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                            <div>
                                <h3 className="text-2xl font-bold text-white flex items-center gap-3">
                                    <Briefcase className="text-neonCyan" size={24} />
                                    {exp.role}
                                </h3>
                                <p className="text-xl text-gray-400 mt-1 font-semibold">{exp.company}</p>
                            </div>

                            <div className="flex items-center gap-2 text-neonPurple bg-neonPurple/10 px-4 py-1.5 rounded-full text-sm font-mono">
                                <Calendar size={16} />
                                {exp.date}
                            </div>
                        </div>

                        <ul className="space-y-4">
                            {exp.achievements.map((item, i) => (
                                <li key={i} className="flex items-start gap-3 text-gray-300 leading-relaxed">
                                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-neonCyan flex-shrink-0" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Experience;
