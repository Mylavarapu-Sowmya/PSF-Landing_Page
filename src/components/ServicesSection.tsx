import { ShieldCheck, MapPin, GraduationCap, Wrench, Truck, HeadphonesIcon, ArrowRight } from "lucide-react";

const services = [
  { icon: ShieldCheck, title: "Warranty Services", desc: "Hassle-free warranty claims and replacements with genuine parts guarantee", color: "from-primary/10 to-primary/5" },
  { icon: MapPin, title: "Site Survey", desc: "Free site assessment and customized solutions based on your power requirements", color: "from-primary/10 to-primary/5" },
  { icon: GraduationCap, title: "Training Programs", desc: "Technical training for dealers and technicians on product handling and maintenance", color: "from-primary/10 to-primary/5" },
  { icon: Wrench, title: "Installation Support", desc: "Professional installation assistance for all power systems and solar setups", color: "from-primary/10 to-primary/5" },
  { icon: Truck, title: "Pan-India Delivery", desc: "Timely delivery across India with secure packaging and logistics support", color: "from-primary/10 to-primary/5" },
  { icon: HeadphonesIcon, title: "24/7 Support", desc: "Round-the-clock technical support for all your power solution queries", color: "from-primary/10 to-primary/5" },
];

const ServicesSection = () => (
  <section id="services" className="py-24 bg-muted/40 pattern-dots relative">
    <div className="container relative z-10">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-primary font-semibold text-sm tracking-wider uppercase">Our Services</span>
        <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-3">Comprehensive Power Solutions Services</h2>
        <div className="section-divider mb-4" />
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((s, i) => (
          <div key={s.title} className="group bg-card rounded-2xl border p-7 hover:shadow-glow hover:-translate-y-2 transition-all duration-500 relative overflow-hidden">
            <div className="absolute bottom-0 left-0 w-full h-1 gradient-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            <div className="absolute -top-10 -right-10 w-28 h-28 bg-primary/5 rounded-full group-hover:scale-[2] transition-transform duration-700" />
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-secondary to-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:shadow-glow transition-all duration-300 group-hover:scale-110">
              <s.icon className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
            </div>
            <h3 className="font-bold text-lg mb-2">{s.title}</h3>
            <p className="text-sm text-muted-foreground mb-5 leading-relaxed">{s.desc}</p>
            <a href="#contact" className="inline-flex items-center gap-1.5 text-primary text-sm font-semibold group-hover:gap-2.5 transition-all">
              Learn More <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
