import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Youtube, Instagram, ArrowUp } from "lucide-react";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Dealer Certificates", href: "#certificates" },
  { label: "Services", href: "#services" },
  { label: "Contact Us", href: "#contact" },
];

const productLinks = [
  "Inverters",
  "Batteries",
  "UPS Systems",
  "Solar Panels",
  "Solar Inverters",
  "Lithium Battery",
];

const socials = [
  { icon: Facebook, href: "#" },
  { icon: Twitter, href: "#" },
  { icon: Linkedin, href: "#" },
  { icon: Youtube, href: "#" },
  { icon: Instagram, href: "#" },
];

const Footer = () => (
  <footer className="bg-foreground text-primary-foreground relative">
    {/* Back to top */}
    <div className="absolute -top-5 left-1/2 -translate-x-1/2">
      <a href="#home" className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center shadow-glow hover:scale-110 transition-transform duration-300">
        <ArrowUp className="h-4 w-4 text-primary-foreground" />
      </a>
    </div>

    <div className="container py-16">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3 mb-5">
            <div className="w-11 h-11 rounded-lg gradient-primary flex items-center justify-center font-heading font-bold text-lg shadow-glow">
              PSF
            </div>
            <div>
              <span className="font-heading font-bold text-lg leading-tight block">Power Solutions Factory</span>
              <span className="text-primary text-xs font-medium">Powering Tomorrow, Today</span>
            </div>
          </div>
          <p className="text-primary-foreground/70 text-sm leading-relaxed mb-6">
            India's trusted manufacturer of premium power equipment and energy solutions, serving homes and businesses nationwide.
          </p>
          <div className="flex items-center gap-3">
            {socials.map((s, i) => (
              <a
                key={i}
                href={s.href}
                className="w-10 h-10 rounded-full border border-primary-foreground/20 flex items-center justify-center hover:gradient-primary hover:border-primary hover:shadow-glow transition-all duration-300 hover:scale-110"
              >
                <s.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-heading font-bold text-lg mb-5 relative">
            Quick Links
            <span className="absolute -bottom-2 left-0 w-8 h-0.5 gradient-primary rounded-full" />
          </h4>
          <ul className="space-y-3 mt-4">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-sm text-primary-foreground/70 hover:text-primary hover:pl-2 transition-all duration-300">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Products */}
        <div>
          <h4 className="font-heading font-bold text-lg mb-5 relative">
            Our Products
            <span className="absolute -bottom-2 left-0 w-8 h-0.5 gradient-primary rounded-full" />
          </h4>
          <ul className="space-y-3 mt-4">
            {productLinks.map((p) => (
              <li key={p}>
                <a href="#products" className="text-sm text-primary-foreground/70 hover:text-primary hover:pl-2 transition-all duration-300">
                  {p}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-heading font-bold text-lg mb-5 relative">
            Contact Us
            <span className="absolute -bottom-2 left-0 w-8 h-0.5 gradient-primary rounded-full" />
          </h4>
          <div className="space-y-4 mt-4">
            {[
              { icon: MapPin, text: "Mundka, New Delhi, Delhi" },
              { icon: Phone, text: "+91-8045910957" },
              { icon: Mail, text: "info@powersolutionsfactory.in" },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 group">
                <div className="w-8 h-8 rounded-full bg-primary-foreground/10 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-primary group-hover:shadow-glow transition-all duration-300">
                  <item.icon className="h-3.5 w-3.5 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <span className="text-sm text-primary-foreground/70 group-hover:text-primary-foreground transition-colors">{item.text}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 border border-primary-foreground/20 rounded-lg p-4 hover:border-primary/50 transition-colors duration-300">
            <span className="text-xs text-primary-foreground/50 block mb-1">GST Number</span>
            <span className="font-bold text-sm">07GLDPS6541G2ZS</span>
          </div>
        </div>
      </div>
    </div>

    {/* Bottom bar */}
    <div className="border-t border-primary-foreground/10">
      <div className="container py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-primary-foreground/50">
        <span>© 2026 Power Solutions Factory. All rights reserved.</span>
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
