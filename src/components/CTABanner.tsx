import { ArrowRight, Sparkles } from "lucide-react";

const CTABanner = () => (
  <section className="relative overflow-hidden">
    <div className="gradient-primary-dark py-16 md:py-20">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-72 h-72 bg-primary-foreground rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-foreground rounded-full translate-x-1/3 translate-y-1/3" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-foreground/5 rounded-full" />
      </div>
      <div className="container relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
        <div>
          <div className="inline-flex items-center gap-2 text-primary-foreground/70 text-sm mb-3">
            <Sparkles className="h-4 w-4" /> Don't miss out
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-3">
            Ready to Power Your Future?
          </h2>
          <p className="text-primary-foreground/85 text-lg max-w-lg">
            Get in touch with us today for the best deals on power equipment.
          </p>
        </div>
        <a
          href="#contact"
          className="shine-effect inline-flex items-center gap-2 bg-primary-foreground text-foreground px-8 py-4 rounded-xl font-bold text-lg hover:shadow-xl hover:scale-105 transition-all duration-300 shrink-0"
        >
          Get Best Price Now <ArrowRight className="h-5 w-5" />
        </a>
      </div>
    </div>
  </section>
);

export default CTABanner;
