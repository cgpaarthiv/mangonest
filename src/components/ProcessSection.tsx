import { useEffect, useRef, useState } from "react";

const steps = [
  {
    num: "01",
    title: "Orchard Care & Pruning",
    description: "After each harvest, our orchards are carefully maintained through systematic pruning and cleaning. This improves sunlight exposure and airflow, helping trees stay healthy and productive."
  },
  {
    num: "02",
    title: "Soil Health & Nourishment",
    description: "We focus on maintaining rich and balanced soil conditions that support strong root systems and long-term tree vitality. Proper soil care ensures consistent growth and quality yield."
  },
  {
    num: "03",
    title: "Growth Management",
    description: "During the growth phase, trees are supported with proper irrigation, field management, and care practices that encourage strong foliage and overall plant health."
  },
  {
    num: "04",
    title: "Flowering Preparation",
    description: "We prepare the trees for uniform flowering by carefully managing field conditions. This stage is crucial for ensuring a high and consistent yield across the farm."
  },
  {
    num: "05",
    title: "Fruit Setting & Retention",
    description: "As fruits begin to form, we ensure proper care to minimize drop and support steady development, maintaining a balanced fruit load on each tree."
  },
  {
    num: "06",
    title: "Fruit Development & Protection",
    description: "Fruits are nurtured with consistent care and protection. We focus on achieving optimal size, color, and quality while safeguarding them from external factors."
  },
  {
    num: "07",
    title: "Harvesting & Selection",
    description: "Mangoes are harvested at the right stage of maturity using careful techniques. Each fruit is then sorted and graded to meet specific quality standards."
  }
];

const ProcessSection = () => {
  return (
    <section id="process" className="py-24 bg-gradient-earth text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-gold uppercase tracking-[0.2em] text-sm font-semibold mb-3">Our Process</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground leading-tight">
            How We Grow the Best Mangoes
          </h2>
        </div>
        
        <div className="relative max-w-4xl mx-auto py-8">
          {/* Vertical Line */}
          <div className="absolute left-[23px] md:left-1/2 top-0 bottom-0 w-px bg-gold/30 md:-translate-x-1/2"></div>
          
          <div className="space-y-16">
            {steps.map((step, index) => (
              <TimelineItem key={step.title} step={step} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const TimelineItem = ({ step, index }: { step: typeof steps[0], index: number }) => {
  const [isVisible, setIsVisible] = useState(false);
  const itemRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.2,
      }
    );
    
    if (itemRef.current) {
      observer.observe(itemRef.current);
    }
    
    return () => {
      observer.disconnect();
    };
  }, []);

  const isEven = index % 2 === 0;

  return (
    <div 
      ref={itemRef}
      className={`relative flex flex-col md:flex-row items-start md:items-center justify-between transition-all duration-1000 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
    >
      {/* Center Dot */}
      <div className="absolute left-[24px] md:left-1/2 w-4 h-4 rounded-full bg-gold border-4 border-[#FDF8F3] md:-translate-x-1/2 z-10 mt-1 md:mt-0 shadow-sm"></div>
      
      {/* Left Content Component (Even rows Desktop) */}
      <div className={`w-full pl-16 md:pl-0 md:w-[45%] md:pr-12 md:text-right ${isEven ? 'order-2 md:order-1' : 'hidden md:block md:invisible'}`}>
         {isEven && (
            <div className="text-left md:text-right">
              <div className="text-gold font-bold text-lg mb-1">{step.num}</div>
              <h3 className="text-xl font-bold text-primary-foreground mb-3 font-display">{step.title}</h3>
              <p className="text-primary-foreground/70 leading-relaxed text-sm md:text-base">{step.description}</p>
            </div>
         )}
      </div>

      {/* Right Content Component (Odd rows Desktop, Mobile fallback) */}
      <div className={`w-full pl-16 md:pl-0 md:w-[45%] md:pl-12 ${!isEven ? 'order-2' : 'hidden md:block md:invisible md:order-3'}`}>
         {!isEven && (
            <div className="text-left">
              <div className="text-gold font-bold text-lg mb-1">{step.num}</div>
              <h3 className="text-xl font-bold text-primary-foreground mb-3 font-display">{step.title}</h3>
              <p className="text-primary-foreground/70 leading-relaxed text-sm md:text-base">{step.description}</p>
            </div>
         )}
      </div>
    </div>
  );
};

export default ProcessSection;
