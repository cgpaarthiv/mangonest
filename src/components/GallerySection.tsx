import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import img1 from "@/assets/gallery-1.jpg";
import img2 from "@/assets/gallery-2.jpg";
import img3 from "@/assets/gallery-3.jpg";
import img4 from "@/assets/gallery-4.jpg";
import img5 from "@/assets/gallery-5.jpg";
import img6 from "@/assets/gallery-6.jpg";
import img7 from "@/assets/gallery-7.jpg";
import img8 from "@/assets/gallery-8.jpg";
import img9 from "@/assets/gallery-9.jpg";
import img10 from "@/assets/gallery-10.jpg";
import img11 from "@/assets/gallery-11.jpg";

const images = [
  { src: img1, alt: "Mango tree with green mangoes", span: "md:col-span-2" },
  { src: img2, alt: "Large pile of green mangoes in storage", span: "" },
  { src: img3, alt: "Three mangoes on a surface", span: "" },
  { src: img4, alt: "Landscape view of mango orchard", span: "md:col-span-2" },
  { src: img5, alt: "Mango tree with bagged fruit", span: "md:col-span-2" },
  { src: img6, alt: "Mango orchard and landscape", span: "md:col-span-2" },
  { src: img7, alt: "Water pool with palm trees", span: "" },
  { src: img8, alt: "Mango tree flowers", span: "" },
  { src: img9, alt: "Fresh mango harvest", span: "md:col-span-2" },
  { src: img10, alt: "Mango processing and sorting", span: "" },
  { src: img11, alt: "Close-up of premium mango", span: "" },
];

const GallerySection = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => {
    setSelectedIndex(index);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setSelectedIndex(null);
    document.body.style.overflow = "auto";
  };

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex + 1) % images.length);
    }
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex - 1 + images.length) % images.length);
    }
  };

  return (
    <section id="gallery" className="py-24 bg-gradient-earth text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-gold uppercase tracking-[0.2em] text-sm font-semibold mb-3">Gallery</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            From Our Farms to Your Markets
          </h2>
          <p className="text-primary-foreground/70 max-w-2xl mx-auto text-lg">
            Real images from our orchards, sorting facilities, and packing operations.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((img, i) => (
            <div
              key={i}
              className={`${img.span} overflow-hidden rounded-xl group cursor-pointer relative shadow-sm`}
              onClick={() => openLightbox(i)}
            >
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity z-10 hidden md:flex items-center justify-center">
                <span className="text-white bg-black/60 px-5 py-2.5 rounded-full backdrop-blur-sm shadow-xl pointer-events-none font-medium tracking-wide">
                  View Full Image
                </span>
              </div>
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-64 md:h-80 object-cover group-hover:scale-110 group-hover:-rotate-1 transition-all duration-700"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedIndex !== null && (
        <div 
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center backdrop-blur-md transition-opacity"
          onClick={closeLightbox}
        >
          <button 
            onClick={closeLightbox}
            className="absolute top-6 right-6 md:top-8 md:right-8 text-white/70 hover:text-white transition-colors bg-black/50 p-2 md:p-3 rounded-full hover:bg-white/20 z-50"
            aria-label="Close"
          >
            <X size={32} />
          </button>
          
          <button 
            onClick={prevImage}
            className="absolute left-2 md:left-10 text-white/70 hover:text-white transition-colors bg-black/50 p-2 md:p-4 rounded-full hover:bg-white/20 z-50"
            aria-label="Previous image"
          >
            <ChevronLeft size={36} />
          </button>

          <div className="max-w-[95vw] max-h-[85vh] relative px-12 md:px-0" onClick={(e) => e.stopPropagation()}>
            <img 
              src={images[selectedIndex].src} 
              alt={images[selectedIndex].alt}
              className="max-h-[85vh] max-w-full object-contain rounded-lg shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-white/10"
            />
            <div className="absolute bottom-[-50px] left-0 right-0 text-center text-white/80 text-sm md:text-base font-medium tracking-wide">
              {selectedIndex + 1} / {images.length}
            </div>
          </div>

          <button 
            onClick={nextImage}
            className="absolute right-2 md:right-10 text-white/70 hover:text-white transition-colors bg-black/50 p-2 md:p-4 rounded-full hover:bg-white/20 z-50"
            aria-label="Next image"
          >
            <ChevronRight size={36} />
          </button>
        </div>
      )}
    </section>
  );
};

export default GallerySection;
