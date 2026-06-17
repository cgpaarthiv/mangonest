import { CheckCircle } from "lucide-react";

const steps = [
  {
    step: "01",
    title: "Single Farm Source",
    description: "We are a dedicated mango farm with over 40 years of cultivation experience, ensuring complete control from tree to table. Every mango is grown, monitored, and harvested by us, guaranteeing consistency, quality.",
  },
  {
    step: "02",
    title: "Hand Selection & Grading",
    description: "Every mango is hand-picked at optimal ripeness and graded by size, color, and quality to meet international export standards.",
  },
  {
    step: "03",
    title: "Quality Control & Treatment",
    description: "Hot water treatment, vapor heat treatment, and careful inspection ensure pest-free, export-compliant fruit.",
  },
  {
    step: "04",
    title: "Export-Grade Packaging",
    description: "Individual tissue wrapping, cushioned corrugated boxes, and cold chain logistics protect every mango during transit.",
  },
];

const QualitySection = () => {
  return (
    <section id="quality" className="py-24 bg-gradient-earth text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-gold uppercase tracking-[0.2em] text-sm font-semibold mb-3">Sourcing & Quality</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Quality You Can Trust
          </h2>
          <p className="text-primary-foreground/70 max-w-2xl mx-auto text-lg">
            Our rigorous process ensures every mango meets the highest international standards.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((item) => (
            <div
              key={item.step}
              className="bg-primary-foreground/5 backdrop-blur-sm border border-primary-foreground/10 rounded-2xl p-6 hover:bg-primary-foreground/10 transition-colors"
            >
              <span className="text-gold font-display text-4xl font-bold opacity-40">{item.step}</span>
              <h3 className="font-display text-xl font-semibold mt-4 mb-3">{item.title}</h3>
              <p className="text-primary-foreground/70 text-sm leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-primary-foreground/5 backdrop-blur-sm border border-primary-foreground/10 rounded-2xl p-8 md:p-12">
          <h3 className="font-display text-2xl font-bold mb-5 text-center">Our Quality Promise</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              "Carefully selected and graded mangoes from our own farm",
              "Harvested at the right maturity for best taste and shelf life",
              "Standard farm practices followed for consistent quality",
              "Sorted and packed with care to avoid damage",
              "Bulk supply capability for wholesalers and factories",
              "Reliable seasonal production with stable supply",
            ].map((item) => (
              <div key={item} className="flex items-start gap-3">
                <CheckCircle className="text-gold shrink-0 mt-0.5" size={18} />
                <span className="text-sm text-primary-foreground/80">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default QualitySection;
