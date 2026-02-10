import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Dealer Certificates", href: "#certificates" },
  { label: "Services", href: "#services" },
  { label: "Contact Us", href: "#contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`bg-background/95 backdrop-blur-md sticky top-0 z-50 transition-all duration-300 ${scrolled ? "shadow-md border-b border-border/50" : "shadow-sm border-b border-border/30"}`}>
      <div className="container flex items-center justify-between py-4">
        <a href="#home" className="flex items-center gap-3 group">
          <div className="w-11 h-11 rounded-xl gradient-primary flex items-center justify-center text-primary-foreground font-heading font-bold text-lg shadow-md shadow-primary/20 group-hover:shadow-glow transition-shadow duration-300">
            PSF
          </div>
          <div>
            <span className="font-heading font-bold text-lg leading-tight block">Power Solutions Factory</span>
            <span className="text-primary text-xs font-medium">Powering Tomorrow, Today</span>
          </div>
        </a>

        {/* Desktop */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-foreground hover:text-primary transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all after:duration-300 hover:after:w-full">
              {l.label}
            </a>
          ))}
          <a href="#contact" className="shine-effect gradient-primary text-primary-foreground px-6 py-2.5 rounded-xl text-sm font-bold shadow-md shadow-primary/20 hover:shadow-glow hover:scale-105 transition-all duration-300">
            Get Best Price Now
          </a>
        </div>

        {/* Mobile toggle */}
        <button className="lg:hidden p-2 rounded-lg hover:bg-muted transition-colors" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-background border-t px-6 pb-6 space-y-1 animate-fade-in-up">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block text-sm font-medium py-3 px-3 rounded-lg text-foreground hover:text-primary hover:bg-muted transition-all">
              {l.label}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="block text-center gradient-primary text-primary-foreground px-5 py-3 rounded-xl text-sm font-bold mt-3">
            Get Best Price Now
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
