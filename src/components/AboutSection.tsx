import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import restaurantInterior from "@/assets/restaurant-interior.jpg";

export const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 md:py-32 overflow-hidden">
      <div className="container mx-auto px-6">
        <div ref={ref} className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative rounded-lg overflow-hidden">
              <img
                src={restaurantInterior}
                alt="Spice 7 Restaurant Interior"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
            </div>
            {/* Decorative Frame */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border border-gold/20 rounded-lg -z-10" />
            
            {/* Floating Stat */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="absolute -bottom-6 -right-6 md:right-10 glass-card rounded-lg p-6 text-center"
            >
              <span className="block font-serif text-4xl font-bold text-gradient-coral">7</span>
              <span className="text-cream/70 text-sm tracking-wide">Cuisines</span>
            </motion.div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          >
            <span className="text-gold text-sm tracking-[0.3em] uppercase mb-4 block">
              Our Story
            </span>
            
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-cream mb-6 leading-tight">
              A Palace of{" "}
              <span className="text-gradient italic">Flavours</span>
            </h2>

            <div className="space-y-5 text-cream-muted leading-relaxed">
              <p>
                Spice 7 is more than a restaurant—it's a culinary journey across seven 
                distinct worlds. Born from a passion for authentic flavours and modern 
                presentation, we bring together the warmth of South Indian kitchens, the 
                grandeur of Mughlai feasts, and the bold energy of Asian street food.
              </p>
              <p>
                Every dish is crafted with intention. Every spice, measured with care. 
                From the first aromatic whiff to the last satisfying bite, we invite you 
                to experience food that's rooted in tradition yet dressed for today.
              </p>
              <p className="text-cream font-medium">
                Welcome to the table. Welcome to Spice 7.
              </p>
            </div>

            {/* Divider Ornament */}
            <div className="divider-ornate my-8">
              <span className="px-4 text-gold">✦</span>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-6 text-center">
              {[
                { label: "Fresh Ingredients", icon: "🌿" },
                { label: "Expert Chefs", icon: "👨‍🍳" },
                { label: "Family Friendly", icon: "❤️" },
              ].map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                  className="text-center"
                >
                  <span className="text-2xl mb-2 block">{item.icon}</span>
                  <span className="text-cream/70 text-xs tracking-wide uppercase">
                    {item.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
