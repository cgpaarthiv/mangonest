const Footer = () => {
  return (
    <footer className="bg-bark text-cream/60 py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <img src="/logo.png" alt="MangoNest Logo" className="h-20 w-20 md:h-22 md:w-22 object-contain rounded-full bg-none/10" />
              <span className="font-display text-2xl font-bold text-gold tracking-wide">MangoNest</span>
            </div>
            <p className="text-sm">Premium Indian Mangoes — Exporting Worldwide</p>
          </div>
          <div className="flex gap-6 text-sm">
            <a href="#home" className="hover:text-gold transition-colors">Home</a>
            <a href="#about" className="hover:text-gold transition-colors">About</a>
            <a href="#process" className="hover:text-gold transition-colors">Process</a>
            <a href="#products" className="hover:text-gold transition-colors">Mangoes</a>
            <a href="#contact" className="hover:text-gold transition-colors">Contact</a>
          </div>
        </div>
        <div className="border-t border-cream/10 mt-8 pt-8 text-center text-xs">
          © {new Date().getFullYear()} MangoNest. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
