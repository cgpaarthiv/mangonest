import packingImage from "@/assets/green-mangoes-crates.jpg";
import { Globe, Package, Truck } from "lucide-react";

const ExportSection = () => {
  return (
    <section id="export" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-gold uppercase tracking-[0.2em] text-sm font-semibold mb-3">Export Capability</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6 leading-tight">
              Ready to Supply Global Markets
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              With decades of domestic distribution experience, we've built the infrastructure
              and expertise to serve international markets with the same reliability and quality
              our local partners have trusted for 40 years.
            </p>

            <div className="space-y-6">
              {[
                {
                  icon: <Package className="text-gold" size={28} />,
                  title: "Bulk Supply Capacity",
                  desc: "400+ tons per season, scalable to meet large-volume orders for supermarkets, distributors, and processing units.",
                },
                {
                  icon: <Globe className="text-gold" size={28} />,
                  title: "International Standards",
                  desc: "Packaging and handling compliant with import regulations for Singapore, UAE, Europe, and more.",
                },
                {
                  icon: <Truck className="text-gold" size={28} />,
                  title: "Logistics Ready",
                  desc: "Established relationships with freight and cold chain logistics partners for reliable global delivery.",
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="bg-muted rounded-xl p-3 h-fit">{item.icon}</div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-foreground mb-1">{item.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <img
              src={packingImage}
              alt="Freshly harvested green mangoes in crates"
              className="rounded-2xl shadow-warm w-full object-cover aspect-[4/3]"
              loading="lazy"
              width={1200}
              height={800}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExportSection;
