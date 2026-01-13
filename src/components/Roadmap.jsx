import { motion } from 'framer-motion';

const roadmapItems = [
    {
        title: "Advanced React Patterns",
        description: "Deepening knowledge of custom hooks, performance optimization, and the React 19 concurrent features."
    },
    {
        title: "Type-Safe Development",
        description: "Migrating all JavaScript repositories to TypeScript to ensure enterprise-grade maintainability and fewer runtime errors."
    },
    {
        title: "Modern Styling",
        description: "Implementing the latest Tailwind CSS v4 features, focusing on container queries and advanced CSS variables for theme-heavy applications."
    },
    {
        title: "System Design",
        description: "Studying scalable backend architectures and exploring how to optimize MongoDB aggregation pipelines for the PITSTOP platform."
    },
    {
        title: "Placement 2026/27",
        description: "Actively seeking a Software Engineering placement to contribute to production-level codebases and learn from senior engineering teams."
    }
];

const Roadmap = () => {
    return (
        <section className="py-20 px-4 max-w-6xl mx-auto">
            <h2 className="text-3xl font-display font-bold text-center mb-16 text-gray-200">
                Current Focus / <span className="text-white">2026 Roadmap</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {roadmapItems.map((item, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.05 }}
                        className="border border-white/10 p-8 rounded-none bg-[#0a0a0a] hover:bg-[#111] hover:border-white/30 transition-all duration-300"
                    >
                        <h3 className="text-xl font-bold text-white mb-4 tracking-tight">{item.title}</h3>
                        <p className="text-gray-400 text-base leading-relaxed">{item.description}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Roadmap;
