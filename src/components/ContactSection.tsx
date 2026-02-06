import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Phone, Clock, Mail } from "lucide-react";
import { Button } from "./ui/button";

const contactInfo = [
  {
    icon: MapPin,
    label: "Location",
    value: "Spice 7 Restaurant",
    subValue: "View on Google Maps",
    link: "https://maps.app.goo.gl/sUM9qz8EdxttptoP6",
  },
  {
    icon: Phone,
    label: "WhatsApp",
    value: "+91 70101 46754",
    subValue: "Message us for bookings",
    link: "https://wa.me/917010146754",
  },
  {
    icon: Clock,
    label: "Hours",
    value: "12:00 PM - 11:00 PM",
    subValue: "Open all days",
  },
  {
    icon: Mail,
    label: "Instagram",
    value: "@spice7restaurant",
    subValue: "Follow us for updates",
    link: "https://www.instagram.com/spice7restaurant?igsh=MXV2Z29yeXE2ZjJjdQ==",
  },
];

export const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-coral blur-[100px]" />
        <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-gold blur-[120px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm tracking-[0.3em] uppercase mb-4 block">
            Find Us
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-cream mb-4">
            Visit <span className="text-gradient-coral italic">Spice 7</span>
          </h2>
          <p className="text-cream-muted max-w-2xl mx-auto">
            Your table awaits. Experience the warmth of our hospitality and 
            the richness of our flavours in person.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid sm:grid-cols-2 gap-6"
          >
            {contactInfo.map((item, index) => {
              const CardWrapper = item.link ? 'a' : 'div';
              const cardProps = item.link ? { href: item.link, target: "_blank", rel: "noopener noreferrer" } : {};
              
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                >
                  <CardWrapper
                    {...cardProps}
                    className={`glass-card rounded-xl p-6 hover-lift group block ${item.link ? 'cursor-pointer' : ''}`}
                  >
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-colors">
                      <item.icon className="w-5 h-5 text-coral" />
                    </div>
                    <span className="text-gold/80 text-xs tracking-wider uppercase block mb-2">
                      {item.label}
                    </span>
                    <p className="text-cream font-medium mb-1">{item.value}</p>
                    <p className="text-cream-muted text-sm">{item.subValue}</p>
                  </CardWrapper>
                </motion.div>
              );
            })}
          </motion.div>

          {/* CTA Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="glass-card rounded-2xl p-8 md:p-10 text-center botanical-border">
              {/* Decorative */}
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br from-coral/20 to-gold/20 flex items-center justify-center">
                <span className="text-3xl">🍽️</span>
              </div>

              <h3 className="font-serif text-2xl md:text-3xl font-bold text-cream mb-4">
                Reserve Your Table
              </h3>
              <p className="text-cream-muted mb-8 leading-relaxed">
                Whether it's a family celebration, a business dinner, or a romantic 
                evening—we're ready to make it memorable. Book ahead to secure your 
                spot in our cozy haven of flavours.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="hero" size="xl" asChild>
                  <a href="https://wa.me/917010146754" target="_blank" rel="noopener noreferrer">WhatsApp Now</a>
                </Button>
                <Button variant="heroOutline" size="xl" asChild>
                  <a href="https://maps.app.goo.gl/sUM9qz8EdxttptoP6" target="_blank" rel="noopener noreferrer">Get Directions</a>
                </Button>
              </div>

              {/* Decorative corners */}
              <div className="absolute top-4 left-4 w-8 h-8 border-t border-l border-gold/30" />
              <div className="absolute top-4 right-4 w-8 h-8 border-t border-r border-gold/30" />
              <div className="absolute bottom-4 left-4 w-8 h-8 border-b border-l border-gold/30" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-b border-r border-gold/30" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
