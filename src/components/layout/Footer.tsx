export function Footer() {
    return (
        <footer className="py-8 bg-black/80 border-t border-white/5 backdrop-blur-sm">
            <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-gray-500 text-sm">
                    © {new Date().getFullYear()} Bon. All rights reserved.
                </p>
                <div className="flex gap-6">
                    <a href="https://linkedin/fetisha12.com" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white transition-colors text-sm">LinkedIn</a>
                    <a href="https://github/fetisha1" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white transition-colors text-sm">GitHub</a>
                    <a href="https://x.com/FatiYusuf14" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white transition-colors text-sm">Twitter</a>
                </div>
            </div>
        </footer>
    );
}
