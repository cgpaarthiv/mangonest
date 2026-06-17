import farmerImage from "@/assets/sorting.jpeg";

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <img
              src={farmerImage}
              alt="Farmer carefully sorting ripe mangoes"
              className="rounded-2xl shadow-warm w-full object-cover aspect-square"
              loading="lazy"
              width={1024}
              height={1024}
            />
          </div>

          <div>
            <p className="text-gold uppercase tracking-[0.2em] text-sm font-semibold mb-3">Our Story</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6 leading-tight">
              From Our Farm to Markets Across India
            </h2>
            <div className="space-y-4 text-muted-foreground font-body text-lg leading-relaxed">
              <p>
                For over four decades, our farm has been dedicated to growing high-quality mangoes with care and consistency. What began as a single farm has grown into a trusted source for bulk mango supply, serving pulping factories and wholesale buyers across multiple states.
              </p>
              <p>
                Today, we continue that legacy with the same commitment to reliability and quality. Every harvest reflects 40 years of experience, careful cultivation, and a deep understanding of what our buyers need — consistent supply, uniform quality, and timely delivery.
              </p>
              <p>
                We operate directly from our own farm, ensuring full control over quality, honest practices, and carefully selected fruits that meet the standards of industrial buyers and wholesale markets.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { icon: "🌱", text: "Direct Farmer Sourcing" },
                { icon: "📦", text: "Bulk Supply Ready" },
                /*{ icon: "✅", text: "Export Quality Certified" },*/
                /*{ icon: "🤝", text: "Trusted Partnerships" },*/
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-3 bg-muted rounded-lg px-4 py-3">
                  <span className="text-2xl">{item.icon}</span>
                  <span className="text-sm font-medium text-foreground">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
