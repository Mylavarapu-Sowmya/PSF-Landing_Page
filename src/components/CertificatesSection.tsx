import { Award, CheckCircle, Shield } from "lucide-react";

const certs = [
  { title: "ISO 9001:2015 Certified", desc: "Quality Management System Certification ensuring highest standards in manufacturing", year: "2024", icon: Shield },
  { title: "Excellence Award 2024", desc: "Recognized for outstanding contribution to the power solutions industry", year: "2024", icon: Award },
  { title: "Authorized Dealer Network", desc: "Pan-India certified dealer network with 500+ authorized partners", year: "2024", icon: Award },
  { title: "BIS Certification", desc: "Bureau of Indian Standards certified products meeting national quality benchmarks", year: "2024", icon: Shield },
  { title: "Top Manufacturer Award", desc: "Awarded as one of the top power equipment manufacturers in North India", year: "2023", icon: Award },
  { title: "15 Years of Excellence", desc: "Celebrating 15 years of delivering premium power solutions across India", year: "2024", icon: Award },
];

const CertificatesSection = () => (
  <section id="certificates" className="py-24 bg-background relative overflow-hidden">
    {/* Background decoration */}
    <div className="absolute top-0 right-0 w-96 h-96 bg-primary/3 rounded-full -translate-y-1/2 translate-x-1/2" />
    <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/3 rounded-full translate-y-1/2 -translate-x-1/2" />
    
    <div className="container relative z-10">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-primary font-semibold text-sm tracking-wider uppercase">Trust & Quality</span>
        <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-3">Dealer Certificates & Accreditations</h2>
        <div className="section-divider mb-4" />
        <p className="text-muted-foreground">
          Our certifications and awards reflect our commitment to quality, reliability, and customer satisfaction.
        </p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {certs.map((c) => (
          <div key={c.title} className="group bg-card rounded-2xl border p-7 hover:shadow-glow hover:-translate-y-2 transition-all duration-500 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 gradient-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-primary/5 rounded-full group-hover:scale-[2] transition-transform duration-700" />
            <div className="flex items-start justify-between mb-5">
              <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 group-hover:shadow-glow group-hover:scale-110">
                <c.icon className="h-5 w-5 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
              </div>
              <span className="text-xs gradient-primary text-primary-foreground px-3 py-1.5 rounded-full font-medium">{c.year}</span>
            </div>
            <h3 className="font-bold text-lg mb-2">{c.title}</h3>
            <p className="text-sm text-muted-foreground mb-5 leading-relaxed">{c.desc}</p>
            <span className="inline-flex items-center gap-1.5 text-primary text-sm font-medium">
              <CheckCircle className="h-4 w-4" /> Verified Certificate
            </span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default CertificatesSection;
