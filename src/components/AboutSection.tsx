import { Award, Users, Zap, ShieldCheck } from "lucide-react";

const stats = [
  { value: "15+", label: "Years of Excellence", icon: Award },
  { value: "5000+", label: "Happy Customers", icon: Users },
  { value: "500+", label: "Dealer Network", icon: Zap },
  { value: "50+", label: "Product Range", icon: ShieldCheck },
];

const badges = [
  { icon: Award, text: "ISO 9001:2015 Certified Company" },
  { icon: Users, text: "500+ Authorized Dealers Pan-India" },
  { icon: Zap, text: "15+ Years Industry Experience" },
  { icon: ShieldCheck, text: "BIS Approved Products" },
];

const AboutSection = () => (
  <section id="about" className="py-24 bg-background pattern-dots relative">
    <div className="container relative z-10">
      <div className="grid lg:grid-cols-2 gap-16 items-start">
        <div>
          <span className="text-primary font-semibold text-sm tracking-wider uppercase">About Our Company</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-4 leading-tight">
            India's Trusted Manufacturer of Premium Power Equipment
          </h2>
          <div className="section-divider !mx-0 mb-6" />
          <p className="text-muted-foreground leading-relaxed mb-10 text-base">
            We are a leading manufacturer delivering cutting-edge inverters, batteries, UPS systems, and solar solutions to homes and businesses across India. Our commitment to quality and innovation makes us the preferred choice for reliable power solutions.
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            {badges.map((b) => (
              <div key={b.text} className="flex items-center gap-3 group p-3 rounded-xl hover:bg-secondary transition-colors duration-300">
                <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300 group-hover:shadow-glow">
                  <b.icon className="h-4 w-4 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                </div>
                <span className="text-sm font-medium">{b.text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-5">
          {stats.map((s, i) => (
            <div key={s.label} className="relative overflow-hidden rounded-2xl p-7 bg-gradient-to-br from-secondary to-secondary/30 border border-primary/10 hover:border-primary/30 hover:shadow-glow transition-all duration-500 group">
              <div className="absolute -top-6 -right-6 w-20 h-20 bg-primary/5 rounded-full group-hover:scale-[2] transition-transform duration-700" />
              <s.icon className="h-6 w-6 text-primary mb-3 group-hover:scale-110 transition-transform duration-300" />
              <div className="text-3xl md:text-4xl font-bold text-primary mb-1">{s.value}</div>
              <div className="text-sm text-muted-foreground">{s.label}</div>
            </div>
          ))}

          <div className="col-span-2 border rounded-2xl p-7 bg-card shadow-sm hover:shadow-md transition-shadow duration-300 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 gradient-primary" />
            <h3 className="font-bold mb-5 text-lg">Company Details</h3>
            <div className="grid grid-cols-2 gap-y-4 text-sm">
              <div><span className="text-muted-foreground">Nature of Business</span><br /><strong>Manufacturer</strong></div>
              <div><span className="text-muted-foreground">Employees</span><br /><strong>11 to 25 People</strong></div>
              <div><span className="text-muted-foreground">Legal Status</span><br /><strong>Proprietorship</strong></div>
              <div><span className="text-muted-foreground">Annual Turnover</span><br /><strong>40 L - 1.5 Cr</strong></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default AboutSection;
