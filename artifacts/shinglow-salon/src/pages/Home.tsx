import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MapPin, Phone, Star, Clock, ChevronRight, Scissors, Sparkles, Droplets, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

const PHONE_NUMBER = "03077755987";
const WHATSAPP_URL = "https://wa.me/923077755987?text=Hi%20Shinglow!%20I'd%20like%20to%20book%20an%20appointment.";
const ADDRESS = "49 D College Rd, near Ameer Chowk, Block D PCSIR Staff Colony, Lahore 54770, Pakistan";

const SERVICES = [
  { title: "Hair Cut & Styling", desc: "Precision cuts, blowouts, and expert styling for every occasion", icon: Scissors },
  { title: "Hair Color & Highlights", desc: "Balayage, ombre, global color, and bespoke highlight packages", icon: Sparkles },
  { title: "Bridal Hair & Makeup", desc: "Complete bridal transformation packages for your perfect day", icon: Heart },
  { title: "Skin & Facial Treatments", desc: "Deep cleanse, brightening, hydrating, and anti-aging facials", icon: Droplets },
  { title: "Threading & Waxing", desc: "Precise eyebrow shaping, full-face threading, and smooth waxing", icon: Scissors },
  { title: "Nail Art & Manicure/Pedicure", desc: "Gel, acrylic, and artistic nail designs", icon: Sparkles },
  { title: "Keratin & Hair Smoothening", desc: "Frizz-free, long-lasting smoothening treatments", icon: Droplets },
  { title: "Makeup & Party Look", desc: "Glamorous looks for weddings, parties, and events", icon: Heart },
];

const TESTIMONIALS = [
  { name: "Zara Ahmed", text: "Ayesha and her team are absolute magicians. I came in for a bridal consultation and left feeling like royalty. The rose gold ambiance is stunning, and the service is unmatched in Lahore.", rating: 5 },
  { name: "Hira Malik", text: "My go-to place for balayage! They actually listen to what you want and deliver better than the reference pictures. The scalp massage during the wash was divine.", rating: 5 },
  { name: "Sana Baig", text: "Stepping into Shinglow feels like entering a sanctuary. The facial treatments cleared my skin right before my sister's wedding. Professional, clean, and luxurious.", rating: 5 },
  { name: "Nadia Iqbal", text: "I've been to many 'luxury' salons in DHA and Gulberg, but Shinglow is different. There's a personal touch here. My keratin treatment lasted months longer than usual.", rating: 5 },
  { name: "Fatima Khan", text: "Got my party makeup done here and it stayed flawless for 12 hours. No cakiness, just a beautiful, luminous glow. 143/10 recommend!", rating: 5 },
];

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const y = useTransform(scrollY, [0, 300], [0, 100]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen w-full bg-background text-foreground overflow-x-hidden font-sans">
      {/* Sticky Navigation */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-500 border-b ${
          scrolled
            ? "bg-background/90 backdrop-blur-md border-primary/10 shadow-sm py-4"
            : "bg-transparent border-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <Sparkles className="h-6 w-6 text-primary" />
            <span className="font-serif text-2xl md:text-3xl font-bold tracking-tight text-foreground">
              Shinglow
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8 font-medium text-sm tracking-wide text-foreground/80">
            <button onClick={() => scrollTo("services")} className="hover:text-primary transition-colors">Services</button>
            <button onClick={() => scrollTo("about")} className="hover:text-primary transition-colors">About</button>
            <button onClick={() => scrollTo("testimonials")} className="hover:text-primary transition-colors">Reviews</button>
            <button onClick={() => scrollTo("contact")} className="hover:text-primary transition-colors">Contact</button>
          </div>
          <Button 
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-6 shadow-md hover:shadow-lg transition-all"
            onClick={() => window.open(WHATSAPP_URL, "_blank")}
            data-testid="button-nav-book"
          >
            Book Now
          </Button>
        </div>
      </nav>

      {/* Floating Action Button */}
      <motion.a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-8 right-8 z-50 bg-primary text-primary-foreground p-4 rounded-full shadow-xl hover:shadow-2xl transition-all hover:scale-105 flex items-center gap-2"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: scrolled ? 1 : 0, opacity: scrolled ? 1 : 0 }}
        data-testid="button-floating-book"
      >
        <Phone className="h-5 w-5" />
        <span className="hidden md:inline font-medium pr-2">Book Appointment</span>
      </motion.a>

      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background z-10" />
          <img 
            src="/hero.png" 
            alt="Cinematic luxury salon interior" 
            className="w-full h-full object-cover object-center"
          />
        </div>
        
        <div className="container mx-auto px-4 relative z-20 text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="mb-6 inline-flex items-center gap-2 bg-background/80 backdrop-blur-sm px-4 py-2 rounded-full border border-primary/20"
          >
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-secondary text-secondary" />)}
            </div>
            <span className="text-sm font-semibold">4.9 Rating (143+ Reviews)</span>
          </motion.div>
          
          <motion.h1 
            style={{ opacity, y }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-foreground mb-6 leading-tight max-w-4xl"
          >
            Where Every Woman <span className="text-primary italic">Shines</span>.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-lg md:text-xl text-foreground/80 max-w-2xl mb-10 font-light"
          >
            Lahore's most-loved luxury hair & beauty salon. Step into our candlelit dressing room and experience a ritual crafted for royalty.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-6 rounded-none font-serif tracking-widest shadow-xl"
              onClick={() => window.open(WHATSAPP_URL, "_blank")}
              data-testid="button-hero-book"
            >
              RESERVE YOUR TIME
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="bg-transparent border-foreground/20 text-foreground hover:bg-foreground/5 text-lg px-8 py-6 rounded-none font-serif tracking-widest"
              onClick={() => scrollTo("services")}
              data-testid="button-hero-explore"
            >
              EXPLORE SERVICES
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-background relative">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <span className="text-primary font-semibold tracking-widest text-sm uppercase mb-2 block">Our Expertise</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground">Rituals of Beauty</h2>
            <div className="h-1 w-20 bg-secondary mx-auto mt-6"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group p-8 border border-primary/10 bg-card hover:bg-primary/5 transition-all duration-500 cursor-pointer"
                data-testid={`card-service-${index}`}
              >
                <service.icon className="h-10 w-10 text-secondary mb-6 group-hover:scale-110 transition-transform duration-500" strokeWidth={1.5} />
                <h3 className="text-xl font-serif font-bold mb-3">{service.title}</h3>
                <p className="text-foreground/70 text-sm leading-relaxed mb-6">{service.desc}</p>
                <div className="flex items-center text-primary text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span>Discover More</span>
                  <ChevronRight className="h-4 w-4 ml-1" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-muted/30 relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative aspect-[3/4] w-full max-w-md mx-auto"
            >
              <div className="absolute inset-0 bg-secondary translate-x-4 translate-y-4"></div>
              <img 
                src="/about.png" 
                alt="Ayesha Qadeer - Salon Owner" 
                className="relative z-10 w-full h-full object-cover border border-primary/20"
              />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <span className="text-primary font-semibold tracking-widest text-sm uppercase mb-2 block">The Visionary</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">Ayesha Qadeer</h2>
              <div className="space-y-6 text-foreground/80 leading-relaxed font-light text-lg">
                <p>
                  Born out of a passion for transformative beauty, Shinglow by Ayesha Qadeer isn't just a salon — it's a sanctuary in the heart of Lahore. Ayesha envisioned a space where uncompromising quality meets intimate luxury.
                </p>
                <p>
                  With years of international expertise, she has curated a team of masterful stylists and estheticians who share her philosophy: every woman deserves to feel luminous, confident, and utterly pampered.
                </p>
                <p>
                  From our signature rose gold aesthetic to the meticulous precision of our services, every detail at Shinglow is designed to honor your individuality. This is where your true glow is revealed.
                </p>
              </div>
              <div className="mt-10 pt-10 border-t border-primary/20">
                <p className="font-serif italic text-2xl text-foreground">
                  "Beauty is a quiet confidence. We just help you bring it to the surface."
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24 bg-background relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-96 bg-primary/5 blur-[100px] rounded-full pointer-events-none" />
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="text-center mb-16">
            <span className="text-primary font-semibold tracking-widest text-sm uppercase mb-2 block">Words of Love</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">143+ Happy Clients</h2>
            <div className="flex justify-center gap-1">
              {[...Array(5)].map((_, i) => <Star key={i} className="h-6 w-6 fill-secondary text-secondary" />)}
            </div>
            <p className="mt-4 text-foreground/70">4.9/5 Average Rating on Google</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {TESTIMONIALS.slice(0, 3).map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.2 }}
                className="bg-card border border-primary/10 p-8 shadow-sm hover:shadow-md transition-shadow"
                data-testid={`card-testimonial-${i}`}
              >
                <div className="flex gap-1 mb-6">
                  {[...Array(t.rating)].map((_, j) => <Star key={j} className="h-4 w-4 fill-secondary text-secondary" />)}
                </div>
                <p className="text-foreground/80 leading-relaxed mb-8 italic">"{t.text}"</p>
                <div className="font-serif font-bold text-lg">{t.name}</div>
                <div className="text-xs text-primary tracking-widest uppercase mt-1">Verified Client</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-foreground text-background">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <span className="text-secondary font-semibold tracking-widest text-sm uppercase mb-2 block">Visit Us</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-10">Step into the Light</h2>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <MapPin className="h-6 w-6 text-secondary shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-lg mb-2">Location</h4>
                    <p className="text-background/70 leading-relaxed max-w-xs">{ADDRESS}</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <Phone className="h-6 w-6 text-secondary shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-lg mb-2">Call to Book</h4>
                    <a href={`tel:${PHONE_NUMBER}`} className="text-2xl font-serif text-secondary hover:text-white transition-colors">{PHONE_NUMBER}</a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <Clock className="h-6 w-6 text-secondary shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-lg mb-2">Hours</h4>
                    <p className="text-background/70">Mon - Sun: 10:00 AM - 8:00 PM</p>
                  </div>
                </div>
              </div>
              
              <Button 
                size="lg" 
                className="mt-12 bg-secondary hover:bg-secondary/90 text-foreground text-lg px-8 py-6 rounded-none font-serif tracking-widest w-full md:w-auto"
                onClick={() => window.open(WHATSAPP_URL, "_blank")}
                data-testid="button-contact-book"
              >
                BOOK YOUR APPOINTMENT
              </Button>
            </div>
            
            <div className="h-[400px] md:h-full min-h-[400px] border border-background/20 overflow-hidden relative">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3403.4542385150893!2d74.2817449!3d31.4566839!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3919016bbd8b5c97%3A0xcba7f8f9024ba1!2s49%20D%20College%20Rd%2C%20near%20Ameer%20Chowk%2C%20Block%20D%20PCSIR%20Staff%20Colony%2C%20Lahore%2054770%2C%20Pakistan!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus" 
                width="100%" 
                height="100%" 
                style={{ border: 0, filter: "grayscale(50%) contrast(1.2)" }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Maps Location"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground border-t border-background/10 py-12 text-background/60">
        <div className="container mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-secondary" />
            <span className="font-serif text-2xl font-bold tracking-tight text-background">
              Shinglow
            </span>
          </div>
          <div className="text-sm text-center md:text-left">
            &copy; {new Date().getFullYear()} Shinglow By Ayesha Qadeer. All rights reserved.
          </div>
          <div className="text-sm">
            Designed for elegance.
          </div>
        </div>
      </footer>
    </div>
  );
}
