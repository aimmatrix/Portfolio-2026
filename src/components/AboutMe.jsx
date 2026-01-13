import { motion } from 'framer-motion';

const AboutMe = () => {
    return (
        <section className="py-20 px-4 max-w-4xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="glass-panel p-8 md:p-12 relative overflow-hidden"
            >
                <div className="absolute top-0 right-0 w-32 h-32 bg-neonCyan/10 rounded-full blur-[50px] pointer-events-none" />

                <h2 className="text-3xl font-display font-bold mb-8 text-center md:text-left">
                    About <span className="text-gradient">Me</span>
                </h2>

                <div className="space-y-6 text-gray-300 leading-relaxed text-lg">
                    <p>
                        I am a Computer Science student driven by the challenge of turning complex logic into seamless user experiences.
                        My journey involves bridging the gap between robust backend architecture and intuitive frontend design.
                    </p>

                    <p>
                        During my time as a Software Intern at <span className="text-white font-semibold">Z's Oven</span>, I moved beyond the classroom to build
                        production-ready web solutions and custom Java data entry systems. Currently, I am focused on mastering the
                        MERN stack and TypeScript, while exploring the intersection of AI-driven development and financial technology
                        through my project, <span className="text-neonPurple">STASH AI</span>.
                    </p>

                    <p>
                        When I'm not coding, you'll find me analyzing Formula 1 telemetry (which inspired my project, <span className="text-neonCyan">PITSTOP</span>)
                        or building procedural physics in game engines. I am currently seeking placement opportunities for <span className="text-white font-semibold">2026/2027</span> where
                        I can contribute to high-impact engineering teams.
                    </p>
                </div>
            </motion.div>
        </section>
    );
};

export default AboutMe;
