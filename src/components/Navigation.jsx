import { useState } from 'react';
import { Send, Menu, X, ArrowRight } from 'lucide-react';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 glass-nav py-4">
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
            <Send size={20} className="text-white" />
          </div>
          <span className="text-xl font-manrope font-extrabold tracking-tight text-text-main">
            ILLUMINAGY
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-text-muted">
          <a href="#accueil" className="hover:text-primary transition-colors">Accueil</a>
          <a href="#features" className="hover:text-primary transition-colors">Fonctionnalités</a>
          <a href="#tarifs" className="hover:text-primary transition-colors">Tarifs</a>
          <a href="#faq" className="hover:text-primary transition-colors">FAQ</a>
          <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-4">
          <button className="text-sm font-bold text-text-main hover:text-primary transition-colors">
            Connexion
          </button>
          <button className="btn-primary py-2.5 px-6 text-sm">
            Essayer la Démo
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-text-main"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-xl p-6 flex flex-col gap-4 md:hidden border-t border-gray-100">
          <a href="#accueil" className="font-semibold" onClick={() => setIsOpen(false)}>Accueil</a>
          <a href="#features" className="font-semibold" onClick={() => setIsOpen(false)}>Fonctionnalités</a>
          <a href="#tarifs" className="font-semibold" onClick={() => setIsOpen(false)}>Tarifs</a>
          <a href="#faq" className="font-semibold" onClick={() => setIsOpen(false)}>FAQ</a>
          <a href="#contact" className="font-semibold" onClick={() => setIsOpen(false)}>Contact</a>
          <hr className="border-gray-100" />
          <button className="text-left py-2 font-bold text-text-main">Connexion</button>
          <button className="btn-primary w-full mt-2">Essayer la Démo</button>
        </div>
      )}
    </nav>
  );
}
