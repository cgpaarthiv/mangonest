import alphonsoImage from "@/assets/AI.jpeg";
import imamPasandImage from "@/assets/IM.jpeg";

const products = [
  {
    name: "Alphonso",
    aka: "Hapus — The King of Mangoes",
    image: alphonsoImage,
    description:
      "Renowned worldwide for its rich, creamy texture, saffron-colored flesh, and intensely sweet aroma. The Alphonso is the gold standard of premium mangoes.",
    season: "April – May",
    grade: "Export Grade A+",
    packaging: "Custom Packaging",
    uses: ["Limited Off-Season Supply"]
  },
  {
    name: "Imam Pasand",
    aka: "The Emperor's Choice",
    image: imamPasandImage,
    description:
      "A large, luscious mango with smooth, fibreless flesh and a distinctive sweet-tangy flavor profile. Prized in South Indian tradition and gaining global recognition.",
    season: "April – May",
    grade: "Export Grade A",
    packaging: "Custom Packaging",
    uses: ["Limited Off-Season Supply"]
  },
];

const ProductsSection = () => {
  return (
    <section id="products" className="py-24 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-gold uppercase tracking-[0.2em] text-sm font-semibold mb-3">Our Mangoes</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Premium Varieties for Global Markets
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Hand-selected, export-grade mangoes from India's finest orchards.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {products.map((product) => (
            <div
              key={product.name}
              className="bg-card rounded-2xl overflow-hidden shadow-warm hover:shadow-gold transition-shadow duration-500 group"
            >
              <div className="relative overflow-hidden">
                <img
                  src={product.image}
                  alt={`${product.name} mango`}
                  className="w-full h-80 md:h-96 object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                  width={800}
                  height={700}
                />
              </div>

              <div className="p-8">
                <h3 className="font-display text-2xl font-bold text-foreground mb-1">{product.name}</h3>
                <p className="text-gold text-sm font-medium italic mb-4">{product.aka}</p>
                <p className="text-muted-foreground mb-6 leading-relaxed">{product.description}</p>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="bg-muted rounded-lg p-3">
                    <span className="text-muted-foreground block text-xs uppercase tracking-wider mb-1">Season</span>
                    <span className="font-semibold text-foreground">{product.season}</span>
                  </div>

                  <div className="bg-muted rounded-lg p-3">
                    <span className="text-muted-foreground block text-xs uppercase tracking-wider mb-1">Packaging</span>
                    <span className="font-semibold text-foreground text-xs">{product.packaging}</span>
                  </div>


                </div>

                <div className="mt-4">
                  <span className="text-muted-foreground text-xs uppercase tracking-wider">Availability</span>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {product.uses.map((use) => (
                      <span key={use} className="bg-gold/10 text-accent-foreground text-xs px-3 py-1 rounded-full font-medium">
                        {use}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
