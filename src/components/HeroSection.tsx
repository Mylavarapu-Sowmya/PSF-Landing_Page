import heroImg from "@/assets/hero-inverters.jpg";
import { ArrowRight, Zap } from "lucide-react";

const HeroSection = () => (
  <section id="home" className="relative h-[560px] md:h-[700px] flex items-center overflow-hidden">
    <img src={heroImg} alt="Industrial solar inverter installation" className="absolute inset-0 w-full h-full object-cover scale-105" />
    <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/20" />
    <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 to-transparent" />
    
    {/* Decorative elements */}
    <div className="absolute top-20 right-20 w-72 h-72 rounded-full border border-primary/20 animate-float hidden lg:block" />
    <div className="absolute bottom-32 right-40 w-48 h-48 rounded-full border border-primary/10 animate-float" style={{ animationDelay: "1s" }} />
    
    <div className="container relative z-10 text-primary-foreground">
      <span className="inline-flex items-center gap-2 bg-primary/90 backdrop-blur-sm text-primary-foreground text-sm font-semibold px-5 py-2.5 rounded-full mb-6 animate-fade-in-up shadow-lg animate-pulse-ring">
        <Zap className="h-4 w-4" /> Premium Quality Products
      </span>
      <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold max-w-2xl leading-[1.05] mb-5 drop-shadow-lg">
        Industrial <span className="text-gradient-primary">Inverters</span>
      </h1>
      <p className="text-lg md:text-xl opacity-90 max-w-xl mb-10 leading-relaxed">
        Reliable power backup solutions for home and commercial use — trusted by thousands across India.
      </p>
      <div className="flex flex-wrap gap-4">
        <a href="#contact" className="shine-effect group inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-xl font-bold text-base shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 hover:scale-105 transition-all duration-300">
          Get Best Price Now <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
        </a>
        <a href="#products" className="inline-flex items-center gap-2 bg-primary-foreground/15 backdrop-blur-md text-primary-foreground px-8 py-4 rounded-xl font-bold text-base border border-primary-foreground/25 hover:bg-primary-foreground/25 hover:border-primary-foreground/40 transition-all duration-300">
          View Products
        </a>
      </div>
    </div>
    
    {/* Bottom wave */}
    <div className="absolute bottom-0 left-0 right-0">
      <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
        <path d="M0 60L60 50C120 40 240 20 360 15C480 10 600 20 720 25C840 30 960 30 1080 25C1200 20 1320 10 1380 5L1440 0V60H0Z" fill="hsl(0, 0%, 100%)" />
      </svg>
    </div>
  </section>
);

export default HeroSection;
