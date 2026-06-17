import heroImage from "@/assets/hero-mango-orchard.jpeg";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 md:pt-32">
      <img
        src={heroImage}
        alt="Lush mango orchard with ripe golden mangoes"
        className="absolute inset-0 w-full h-full object-cover"
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0 bg-gradient-hero" />

      <div className="relative z-10 container mx-auto px-4 text-center max-w-4xl">
        <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-cream leading-tight mb-6 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          40+ Years of Trusted Mango Supply
          <br />
          <span className="text-gradient-gold">Now Exporting Globally</span>
        </h1>
        <p className="text-cream/80 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-body animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
          Premium Alphonso & Imam Pasand mangoes, sourced directly from farmers.
          Export-quality fruit for global markets.
        </p>
        <div className="flex justify-center animate-fade-in-up" style={{ animationDelay: "0.6s" }}>
          <a
            href="#contact"
            className="bg-gold text-bark font-semibold px-8 py-4 rounded-lg text-lg hover:bg-secondary transition-colors shadow-gold"
          >
            Contact Us for Bulk Orders
          </a>
        </div>


      </div>
    </section>
  );
};

export default HeroSection;
