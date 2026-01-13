import { motion } from 'framer-motion';
import { Gamepad2 } from 'lucide-react';
import { logicGames } from '../ProjectData';

const LogicGames = () => {
    return (
        <section className="py-24 px-4 max-w-7xl mx-auto bg-white/5 rounded-3xl my-12">
            <div className="flex items-center gap-4 mb-12 justify-center md:justify-start">
                <div className="p-3 bg-neonPurple/20 rounded-lg text-neonPurple">
                    <Gamepad2 size={32} />
                </div>
                <h2 className="text-3xl font-display font-bold">Logic & Games</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                {logicGames.map((game, index) => (
                    <motion.div
                        key={game.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="glass-panel p-6 hover:bg-white/5 transition-colors"
                    >
                        <h3 className="text-xl font-bold mb-2">{game.title}</h3>
                        <p className="text-gray-400 text-sm mb-4">{game.description}</p>
                        <div className="flex gap-2">
                            {game.tech.map((t, i) => (
                                <span key={i} className="text-xs text-neonPurple border border-neonPurple/30 px-2 py-1 rounded">
                                    {t}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default LogicGames;
