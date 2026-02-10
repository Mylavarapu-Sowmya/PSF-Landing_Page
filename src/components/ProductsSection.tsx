import { ArrowRight, Send } from "lucide-react";
import catInverters from "@/assets/cat-inverters.jpg";
import catBatteries from "@/assets/cat-batteries.jpg";
import catUps from "@/assets/cat-ups.jpg";
import catSolar from "@/assets/cat-solar.jpg";
import catSolarInverters from "@/assets/cat-solar-inverters.jpg";
import catLithium from "@/assets/cat-lithium.jpg";

interface Product { name: string; tag: string; }
interface Category { title: string; description: string; image: string; products: Product[]; }

const categories: Category[] = [
  { title: "Inverters", description: "Pure sine wave inverters for seamless power backup", image: catInverters, products: [
    { name: "Home Inverter 850VA", tag: "Pure Sine Wave" }, { name: "Home Inverter 1050VA", tag: "Digital Display" },
    { name: "Home Inverter 1500VA", tag: "Heavy Duty" }, { name: "Digital Sine Wave Inverter", tag: "Smart Technology" },
  ]},
  { title: "Batteries", description: "Long-lasting tubular batteries with superior performance", image: catBatteries, products: [
    { name: "Tubular Battery 150Ah", tag: "5 Year Warranty" }, { name: "Tubular Battery 180Ah", tag: "Extra Long Life" },
    { name: "Flat Plate Battery 100Ah", tag: "Maintenance Free" }, { name: "Tall Tubular Battery 200Ah", tag: "Premium Grade" },
  ]},
  { title: "UPS Systems", description: "Enterprise-grade uninterruptible power supply solutions", image: catUps, products: [
    { name: "Online UPS 1KVA", tag: "Zero Transfer Time" }, { name: "Online UPS 3KVA", tag: "LCD Display" },
    { name: "Line Interactive UPS", tag: "AVR Protection" }, { name: "Industrial UPS 10KVA", tag: "3 Phase" },
  ]},
  { title: "Solar Panels", description: "High-efficiency photovoltaic panels for maximum energy harvest", image: catSolar, products: [
    { name: "Mono PERC Panel 440W", tag: "22% Efficiency" }, { name: "Poly Solar Panel 330W", tag: "25 Year Warranty" },
    { name: "Bifacial Panel 545W", tag: "Dual Sided" }, { name: "Half Cut Panel 400W", tag: "Low Light Performance" },
  ]},
  { title: "Solar Inverters", description: "Smart inverters for optimal solar energy conversion", image: catSolarInverters, products: [
    { name: "On Grid Inverter 3KW", tag: "MPPT Technology" }, { name: "Off Grid Inverter 5KW", tag: "Battery Compatible" },
    { name: "Hybrid Inverter 10KW", tag: "Smart Monitoring" }, { name: "Micro Inverter 600W", tag: "Panel Level" },
  ]},
  { title: "Lithium Battery", description: "Next-generation lithium storage for modern energy needs", image: catLithium, products: [
    { name: "LiFePO4 48V 100Ah", tag: "6000+ Cycles" }, { name: "Lithium Pack 24V 200Ah", tag: "BMS Included" },
    { name: "Solar Lithium 48V 150Ah", tag: "Smart App" }, { name: "E-Rickshaw Battery", tag: "Fast Charging" },
  ]},
];

const ProductCard = ({ cat, index }: { cat: Category; index: number }) => (
  <div className="group bg-card rounded-2xl overflow-hidden border shadow-sm hover:shadow-glow-lg transition-all duration-500 hover:-translate-y-2">
    <div className="relative h-56 overflow-hidden">
      <img src={cat.image} alt={cat.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/40 to-transparent" />
      <div className="absolute top-4 right-4 bg-primary/90 backdrop-blur-sm text-primary-foreground text-xs font-bold px-3 py-1.5 rounded-full">
        {cat.products.length} Products
      </div>
      <div className="absolute bottom-4 left-5 text-primary-foreground">
        <h3 className="text-xl font-bold drop-shadow-md">{cat.title}</h3>
        <p className="text-sm opacity-90">{cat.description}</p>
      </div>
    </div>
    <div className="p-6 space-y-3">
      {cat.products.map((p) => (
        <div key={p.name} className="flex items-center justify-between text-sm py-2 border-b border-border/50 last:border-0 group/item hover:bg-muted/50 px-2 -mx-2 rounded-lg transition-colors">
          <span className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-primary shrink-0 group-hover/item:animate-pulse-ring" />
            <span className="font-medium">{p.name}</span>
          </span>
          <span className="text-xs gradient-primary text-primary-foreground px-3 py-1 rounded-full font-medium">{p.tag}</span>
        </div>
      ))}
    </div>
    <div className="px-6 pb-6">
      <a href="#contact" className="shine-effect group/btn flex items-center justify-center gap-2 w-full gradient-primary text-primary-foreground py-3.5 rounded-xl font-semibold shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30 transition-all duration-300">
        <Send className="h-4 w-4" /> Get Best Price Now
      </a>
    </div>
  </div>
);

const ProductsSection = () => (
  <section id="products" className="py-24 bg-muted/40 pattern-grid relative">
    <div className="container relative z-10">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-primary font-semibold text-sm tracking-wider uppercase">Our Product Range</span>
        <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-3">Premium Power Equipment & Energy Solutions</h2>
        <div className="section-divider mb-4" />
        <p className="text-muted-foreground text-base">
          Explore our comprehensive range of high-quality inverters, batteries, UPS systems, and solar products designed for reliability and performance.
        </p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {categories.map((cat, i) => (
          <ProductCard key={cat.title} cat={cat} index={i} />
        ))}
      </div>
    </div>
  </section>
);

export default ProductsSection;
