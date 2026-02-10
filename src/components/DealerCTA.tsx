import { Handshake, Star } from "lucide-react";

const DealerCTA = () => (
  <section className="py-20">
    <div className="container">
      <div className="gradient-primary rounded-3xl py-16 px-10 text-center text-primary-foreground relative overflow-hidden shadow-glow-lg">
        <div className="absolute -top-16 -left-16 w-48 h-48 bg-primary-foreground/5 rounded-full animate-float" />
        <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-primary-foreground/5 rounded-full animate-float" style={{ animationDelay: "2s" }} />
        <div className="absolute top-1/2 left-1/4 w-32 h-32 bg-primary-foreground/3 rounded-full" />
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 bg-primary-foreground/15 backdrop-blur-sm text-primary-foreground text-sm font-medium px-4 py-2 rounded-full mb-6">
            <Star className="h-4 w-4" /> Trusted by 500+ Dealers
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Join Our Trusted Dealer Network</h2>
          <p className="opacity-90 max-w-xl mx-auto mb-10 text-lg">
            Become an authorized dealer and grow your business with India's leading power solutions manufacturer.
          </p>
          <a href="#contact" className="shine-effect inline-flex items-center gap-2 bg-primary-foreground text-foreground px-10 py-4 rounded-xl font-bold text-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
            Become a Dealer <Handshake className="h-5 w-5" />
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default DealerCTA;
