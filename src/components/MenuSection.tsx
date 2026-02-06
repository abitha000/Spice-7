import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface MenuItem {
  name: string;
  description: string;
  price: string;
  isVeg: boolean;
  isSignature?: boolean;
}

interface MenuCategory {
  id: string;
  name: string;
  items: MenuItem[];
}

const menuData: MenuCategory[] = [
  {
    id: "curries",
    name: "Curries",
    items: [
      { name: "Butter Chicken", description: "Tandoori chicken in rich tomato cream sauce", price: "₹395", isVeg: false, isSignature: true },
      { name: "Paneer Tikka Masala", description: "Grilled cottage cheese in spiced gravy", price: "₹345", isVeg: true, isSignature: true },
      { name: "Lamb Rogan Josh", description: "Slow-cooked lamb in Kashmiri spices", price: "₹445", isVeg: false },
      { name: "Dal Makhani", description: "Black lentils simmered overnight with cream", price: "₹295", isVeg: true },
      { name: "Chicken Chettinad", description: "South Indian spiced chicken curry", price: "₹375", isVeg: false },
      { name: "Palak Paneer", description: "Cottage cheese in creamy spinach gravy", price: "₹325", isVeg: true },
    ],
  },
  {
    id: "biryani",
    name: "Biryani & Rice",
    items: [
      { name: "Hyderabadi Dum Biryani", description: "Aromatic basmati with tender lamb, saffron & dum spices", price: "₹425", isVeg: false, isSignature: true },
      { name: "Chicken Biryani", description: "Fragrant rice layered with marinated chicken", price: "₹375", isVeg: false },
      { name: "Vegetable Biryani", description: "Garden vegetables with aromatic rice", price: "₹325", isVeg: true },
      { name: "Prawn Biryani", description: "Coastal style biryani with jumbo prawns", price: "₹495", isVeg: false },
      { name: "Jeera Rice", description: "Cumin-tempered basmati rice", price: "₹175", isVeg: true },
      { name: "Saffron Pulao", description: "Fragrant rice with nuts and saffron", price: "₹225", isVeg: true },
    ],
  },
  {
    id: "asian",
    name: "Asian House",
    items: [
      { name: "Hakka Noodles", description: "Wok-tossed noodles with vegetables", price: "₹275", isVeg: true, isSignature: true },
      { name: "Chicken Manchurian", description: "Indo-Chinese classic in spicy sauce", price: "₹325", isVeg: false },
      { name: "Chilli Paneer", description: "Crispy paneer in fiery Indo-Chinese sauce", price: "₹295", isVeg: true },
      { name: "Dragon Prawns", description: "Crispy prawns in spicy garlic sauce", price: "₹425", isVeg: false },
      { name: "Veg Fried Rice", description: "Wok-fried rice with mixed vegetables", price: "₹245", isVeg: true },
      { name: "Schezwan Chicken", description: "Fiery Schezwan style stir-fry", price: "₹345", isVeg: false },
    ],
  },
  {
    id: "starters",
    name: "Starters",
    items: [
      { name: "Tandoori Chicken", description: "Char-grilled half chicken with spices", price: "₹395", isVeg: false, isSignature: true },
      { name: "Paneer Tikka", description: "Grilled cottage cheese with peppers", price: "₹295", isVeg: true },
      { name: "Seekh Kebab", description: "Minced lamb skewers from the tandoor", price: "₹375", isVeg: false },
      { name: "Fish Amritsari", description: "Crispy fried fish with carom seeds", price: "₹345", isVeg: false },
      { name: "Hara Bhara Kebab", description: "Spinach and pea vegetarian patties", price: "₹245", isVeg: true },
      { name: "Chicken Malai Tikka", description: "Creamy yogurt marinated chicken", price: "₹345", isVeg: false },
    ],
  },
  {
    id: "breads",
    name: "Breads",
    items: [
      { name: "Butter Naan", description: "Soft leavened bread with butter", price: "₹75", isVeg: true },
      { name: "Garlic Naan", description: "Naan topped with garlic and coriander", price: "₹85", isVeg: true },
      { name: "Tandoori Roti", description: "Whole wheat clay oven bread", price: "₹55", isVeg: true },
      { name: "Cheese Naan", description: "Stuffed with melted cheese", price: "₹115", isVeg: true },
      { name: "Laccha Paratha", description: "Layered flaky flatbread", price: "₹75", isVeg: true },
      { name: "Keema Naan", description: "Stuffed with spiced minced meat", price: "₹145", isVeg: false },
    ],
  },
  {
    id: "drinks",
    name: "Drinks",
    items: [
      { name: "Mango Lassi", description: "Sweet yogurt smoothie with mango", price: "₹145", isVeg: true, isSignature: true },
      { name: "Rose Sherbet", description: "Traditional rose-infused cooler", price: "₹125", isVeg: true },
      { name: "Masala Chaas", description: "Spiced buttermilk with mint", price: "₹95", isVeg: true },
      { name: "Fresh Lime Soda", description: "Sweet or salted lime refresher", price: "₹85", isVeg: true },
      { name: "Virgin Mojito", description: "Mint and lime mocktail", price: "₹165", isVeg: true },
      { name: "Oreo Shake", description: "Creamy cookies and cream shake", price: "₹175", isVeg: true },
    ],
  },
];

const MenuItemCard = ({ item, index }: { item: MenuItem; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group flex justify-between items-start gap-4 py-5 border-b border-border/30 last:border-0 hover:bg-secondary/20 px-4 -mx-4 rounded-lg transition-colors"
    >
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1">
          {/* Veg/Non-veg Indicator */}
          <span
            className={`w-4 h-4 border-2 flex items-center justify-center ${
              item.isVeg ? "border-green-500" : "border-red-500"
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                item.isVeg ? "bg-green-500" : "bg-red-500"
              }`}
            />
          </span>
          <h4 className="font-serif text-lg text-cream group-hover:text-coral transition-colors">
            {item.name}
          </h4>
          {item.isSignature && (
            <span className="text-[10px] tracking-wider uppercase bg-gold/20 text-gold px-2 py-0.5 rounded">
              Chef's Pick
            </span>
          )}
        </div>
        <p className="text-cream-muted text-sm">{item.description}</p>
      </div>
      <span className="font-medium text-cream whitespace-nowrap">{item.price}</span>
    </motion.div>
  );
};

export const MenuSection = () => {
  const [activeTab, setActiveTab] = useState("curries");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="menu" className="py-24 md:py-32 bg-secondary/20">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm tracking-[0.3em] uppercase mb-4 block">
            Culinary Journey
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-cream mb-4">
            Our <span className="text-gradient-coral italic">Menu</span>
          </h2>
          <p className="text-cream-muted max-w-2xl mx-auto">
            Seven cuisines, countless memories. Explore our carefully curated selection 
            of dishes from South India, Mughal traditions, and Asian flavours.
          </p>
        </motion.div>

        <Tabs defaultValue="curries" className="w-full" onValueChange={setActiveTab}>
          <TabsList className="w-full flex flex-wrap justify-center gap-2 bg-transparent mb-10 h-auto p-0">
            {menuData.map((category) => (
              <TabsTrigger
                key={category.id}
                value={category.id}
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground bg-secondary/50 text-cream/70 border border-border/30 px-5 py-2.5 rounded-full text-sm font-medium transition-all hover:bg-secondary hover:text-cream"
              >
                {category.name}
              </TabsTrigger>
            ))}
          </TabsList>

          <div className="max-w-3xl mx-auto">
            {menuData.map((category) => (
              <TabsContent key={category.id} value={category.id} className="mt-0">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="glass-card rounded-xl p-6 md:p-8"
                >
                  {category.items.map((item, index) => (
                    <MenuItemCard key={item.name} item={item} index={index} />
                  ))}
                </motion.div>
              </TabsContent>
            ))}
          </div>
        </Tabs>
      </div>
    </section>
  );
};
