import { Mail, Linkedin, Github } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="py-12 border-t border-glassBorder text-center">
            <div className="flex justify-center gap-8 mb-8">
                <a href="https://github.com/aimmatrix" target="_blank" rel="noopener noreferrer" className="p-3 bg-glass rounded-full hover:bg-neonCyan hover:text-black transition-all cursor-hover" aria-label="GitHub Profile">
                    <Github size={24} />
                </a>
                <a href="https://www.linkedin.com/in/muhammad-usman-2004" target="_blank" rel="noopener noreferrer" className="p-3 bg-glass rounded-full hover:bg-neonPurple hover:text-white transition-all cursor-hover" aria-label="LinkedIn Profile">
                    <Linkedin size={24} />
                </a>
                <a href="mailto:m.tusman2004@gmail.com" className="p-3 bg-glass rounded-full hover:bg-white hover:text-black transition-all cursor-hover" aria-label="Send Email">
                    <Mail size={24} />
                </a>
            </div>
            <p className="text-gray-500 text-sm">
                © 2026 Muhammad Usman. Built with <span className="text-neonCyan">React & Tailwind CSS</span>.
            </p>
        </footer>
    );
};

export default Footer;
