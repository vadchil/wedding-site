import { useState } from 'react';
import { Link as ScrollLink } from 'react-scroll';
import { FaBars, FaTimes } from 'react-icons/fa';

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: 'Beranda', to: 'hero' },
    { label: 'Tentang', to: 'couple' },
    { label: 'Acara', to: 'events' },
    { label: 'Galeri', to: 'gallery' },
    { label: 'RSVP', to: 'rsvp' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <span className="font-elegant text-2xl text-primary">Siti & Ahmad</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-8">
            {navItems.map((item) => (
              <ScrollLink
                key={item.to}
                to={item.to}
                smooth={true}
                duration={500}
                className="font-sans font-semibold text-accent hover:text-primary cursor-pointer transition-colors"
              >
                {item.label}
              </ScrollLink>
            ))}
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-accent hover:text-primary transition-colors"
          >
            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden mt-4 pb-4 space-y-3 border-t border-primary border-opacity-20 pt-4">
            {navItems.map((item) => (
              <ScrollLink
                key={item.to}
                to={item.to}
                smooth={true}
                duration={500}
                onClick={() => setIsOpen(false)}
                className="block font-sans font-semibold text-accent hover:text-primary cursor-pointer transition-colors"
              >
                {item.label}
              </ScrollLink>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
};
