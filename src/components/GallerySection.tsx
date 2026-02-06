import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import restaurantInterior from "@/assets/restaurant-interior.jpg";
import dishBiryani from "@/assets/dish-biryani.jpg";
import dishCurry from "@/assets/dish-curry.jpg";
import dishKebab from "@/assets/dish-kebab.jpg";
import dishAsian from "@/assets/dish-asian.jpg";
import dishNoodles from "@/assets/dish-noodles.jpg";

const galleryImages = [
  { src: restaurantInterior, alt: "Restaurant ambience" },
  { src: dishBiryani, alt: "Biryani" },
  { src: dishCurry, alt: "Curry" },
  { src: dishKebab, alt: "Kebabs" },
  { src: dishAsian, alt: "Asian cuisine" },
  { src: dishNoodles, alt: "Hakka Noodles" },
];

export const GallerySection = () => {
  const containerRef = useRef(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 50]);

  return (
    <section id="gallery" className="py-24 md:py-32 bg-secondary/20 overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm tracking-[0.3em] uppercase mb-4 block">
            Experience
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-cream mb-4">
            The <span className="text-gradient-coral italic">Atmosphere</span>
          </h2>
          <p className="text-cream-muted max-w-2xl mx-auto">
            Step into a world where warmth meets elegance. Every corner, every dish, 
            every moment crafted for an unforgettable dining experience.
          </p>
        </motion.div>

        {/* Gallery Grid with Parallax */}
        <div ref={containerRef} className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {/* First Column */}
          <motion.div style={{ y: y1 }} className="space-y-4 md:space-y-6">
            {galleryImages.slice(0, 2).map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative overflow-hidden rounded-lg group"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-64 md:h-80 object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-background/20 group-hover:bg-transparent transition-colors duration-300" />
              </motion.div>
            ))}
          </motion.div>

          {/* Middle Column */}
          <motion.div style={{ y: y2 }} className="space-y-4 md:space-y-6 mt-12">
            {galleryImages.slice(2, 4).map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
                className="relative overflow-hidden rounded-lg group"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-64 md:h-80 object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-background/20 group-hover:bg-transparent transition-colors duration-300" />
              </motion.div>
            ))}
          </motion.div>

          {/* Third Column */}
          <motion.div style={{ y: y1 }} className="space-y-4 md:space-y-6 hidden md:block">
            {galleryImages.slice(4, 6).map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 + 0.4 }}
                className="relative overflow-hidden rounded-lg group"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-64 md:h-80 object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-background/20 group-hover:bg-transparent transition-colors duration-300" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
