import { Mail, Phone } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 bg-background">
      <div className="container mx-auto px-4">

        <div className="grid md:grid-cols-2 gap-10 items-start max-w-5xl mx-auto">

          {/* LEFT SIDE (UNCHANGED CONTENT) */}
          <div>
            <p className="text-gold uppercase tracking-[0.2em] text-sm font-semibold mb-3">
              Get In Touch
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6 leading-tight">
              Ready to Partner With Us?
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Whether you're a supermarket chain, wholesale importer, wholesale distributor, or food processing company —
              we're ready to discuss your mango supply requirements.
            </p>

            <div className="space-y-4">
              <a
                href="https://wa.me/919585340957?text=Hi%2C%20I%27m%20interested%20in%20bulk%20mango%20export"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 bg-[#25D366] text-white px-6 py-4 rounded-xl hover:bg-[#20BE5A] transition-colors shadow-lg"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                <div>
                  <span className="font-semibold block text-base md:text-lg">Chat on WhatsApp</span>
                  <span className="text-sm opacity-90 block tracking-wide">Fastest way to reach us</span>
                </div>
              </a>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a href="mailto:Mangonest01@gmail.com?subject=Bulk%20Mango%20Inquiry&body=Hi%2C%20I'm%20interested%20in%20a%20bulk%20mango%20inquiry..." className="bg-red-50/80 hover:bg-red-100 transition-colors border border-red-100 rounded-xl p-5 flex flex-col gap-2 group">
                  <div className="bg-red-100 text-red-600 w-10 h-10 rounded-full flex items-center justify-center group-hover:bg-red-200 transition-colors">
                    <Mail size={18} />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold text-red-600/80 uppercase tracking-widest block mb-1">Email Us</span>
                    <p className="font-semibold text-red-900 text-sm break-all">
                      Mangonest01@gmail.com
                    </p>
                  </div>
                </a>

                <a href="tel:+919585340957" className="bg-amber-50/80 hover:bg-amber-100 transition-colors border border-amber-100 rounded-xl p-5 flex flex-col gap-2 group">
                  <div className="bg-amber-100 text-amber-600 w-10 h-10 rounded-full flex items-center justify-center group-hover:bg-amber-200 transition-colors">
                    <Phone size={18} />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold text-amber-600/80 uppercase tracking-widest block mb-1">Call Us</span>
                    <p className="font-semibold text-amber-900 text-sm">
                      +91 95853 40957
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE (MAP + DIRECTIONS) */}
          <div className="w-full flex flex-col">
            <div className="w-full h-[400px] rounded-xl overflow-hidden shadow-warm">
              <iframe
                title="Google Maps Location"
                src="https://www.google.com/maps?q=10.183746319393228,77.62639490674732&t=k&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Get Directions Button */}
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=10.183746319393228,77.62639490674732"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 text-center bg-gold text-white font-semibold py-3 rounded-xl hover:opacity-90 transition-opacity shadow-warm"
            >
              Get Directions
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;