import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import dishBiryani from "@/assets/dish-biryani.jpg";
import dishKebab from "@/assets/dish-kebab.jpg";
import dishCurry from "@/assets/dish-curry.jpg";
import dishAsian from "@/assets/dish-asian.jpg";
import dishNoodles from "@/assets/dish-noodles.jpg";

interface SignatureDish {
  name: string;
  description: string;
  cuisine: string;
  image: string;
}

const signatureDishes: SignatureDish[] = [
  {
    name: "Hyderabadi Dum Biryani",
    description: "Slow-cooked aromatic rice layered with tender lamb, saffron threads, and secret spices sealed under dum.",
    cuisine: "Royal Kitchen",
    image: dishBiryani,
  },
  {
    name: "Tandoori Platter",
    description: "A sizzling ensemble of seekh kebabs, chicken tikka, and tandoori prawns fresh from our clay oven.",
    cuisine: "Grill Master",
    image: dishKebab,
  },
  {
    name: "Butter Chicken",
    description: "The iconic rich tomato cream curry with tender tandoori chicken—a timeless classic.",
    cuisine: "Mughlai Heritage",
    image: dishCurry,
  },
  {
    name: "Dragon Hakka Noodles",
    description: "Wok-tossed noodles with crispy vegetables in our signature Indo-Chinese dragon sauce.",
    cuisine: "Asian House",
    image: dishAsian,
  },
  {
    name: "Hakka Noodles",
    description: "Wok-tossed noodles with crispy vegetables in our signature Indo-Chinese style.",
    cuisine: "Asian House",
    image: dishNoodles,
  },
];

const SignatureCard = ({ dish, index }: { dish: SignatureDish; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative overflow-hidden rounded-xl hover-lift"
    >
      <div className="aspect-[4/5] overflow-hidden">
        <img
          src={dish.image}
          alt={dish.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
      </div>

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end p-6">
        <span className="text-gold text-xs tracking-[0.2em] uppercase mb-2">
          {dish.cuisine}
        </span>
        <h3 className="font-serif text-xl md:text-2xl font-bold text-cream mb-2 group-hover:text-coral transition-colors">
          {dish.name}
        </h3>
        <p className="text-cream/70 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
          {dish.description}
        </p>
      </div>

      {/* Corner Accent */}
      <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-gold/30 group-hover:border-gold/60 transition-colors" />
    </motion.div>
  );
};

export const SignaturesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="signatures" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm tracking-[0.3em] uppercase mb-4 block">
            Must Try
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-cream mb-4">
            Signature <span className="text-gradient-coral italic">Creations</span>
          </h2>
          <p className="text-cream-muted max-w-2xl mx-auto">
            Dishes that define us. Each one a masterpiece, crafted with passion 
            and perfected over years of culinary exploration.
          </p>
        </motion.div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* First large card */}
          <div className="md:col-span-2 lg:col-span-2 lg:row-span-1">
            <SignatureCard dish={signatureDishes[0]} index={0} />
          </div>
          
          {/* Second card */}
          <div className="md:col-span-1">
            <SignatureCard dish={signatureDishes[1]} index={1} />
          </div>
          
          {/* Third card */}
          <div className="md:col-span-1">
            <SignatureCard dish={signatureDishes[2]} index={2} />
          </div>
          
          {/* Fourth card */}
          <div className="md:col-span-1">
            <SignatureCard dish={signatureDishes[3]} index={3} />
          </div>
          
          {/* Fifth card */}
          <div className="md:col-span-1">
            <SignatureCard dish={signatureDishes[4]} index={4} />
          </div>
        </div>
      </div>
    </section>
  );
};
