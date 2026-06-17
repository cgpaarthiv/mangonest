import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Process", href: "#process" },
  { label: "Our Mangoes", href: "#products" },
  { label: "Quality", href: "#quality" },
  { label: "Export", href: "#export" },
  { label: "Gallery", href: "#gallery" }
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-none backdrop-blur-md">
      <div className="container mx-auto flex items-center py-4 px-4 relative justify-between">
        <div className="flex-1 flex justify-start">
          <a href="#home" className="flex items-center gap-3 font-display text-2xl font-bold text-gold tracking-wide">
            <img src="/logo.png" alt="MangoNest Logo" className="h-20 w-20 md:h-22 md:w-22 object-contain rounded-full bg-none/10" />
            MangoNest
          </a>
        </div>

        {/* Desktop */}
        <div className="hidden md:flex absolute left-1/2 -translate-x-1/2">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-gold/80 hover:text-gold transition-colors text-sm font-medium tracking-wide uppercase whitespace-nowrap"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex-1 flex justify-end">
          <a
            href="#contact"
            className="hidden md:inline-flex bg-gold text-bark font-semibold px-5 py-2.5 rounded-lg hover:bg-secondary transition-colors text-sm whitespace-nowrap"
          >
            Contact Us
          </a>
          {/* Mobile toggle */}
          <button onClick={() => setOpen(!open)} className="md:hidden text-cream ml-auto">
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-bark border-t border-primary/20 px-4 pb-6">
          <ul className="flex flex-col gap-4 pt-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-gold/80 hover:text-gold transition-colors text-sm font-medium uppercase"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="inline-flex bg-gold text-bark font-semibold px-5 py-2.5 rounded-lg text-sm"
              >
                Get a Quote
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
