import { Phone, Mail } from "lucide-react";

const TopBar = () => (
  <div className="gradient-primary-dark text-primary-foreground py-2.5 text-sm">
    <div className="container flex flex-wrap items-center justify-between gap-2">
      <div className="flex items-center gap-4">
        <a href="tel:+918045910957" className="flex items-center gap-1.5 hover:opacity-80 transition-opacity">
          <Phone className="h-3.5 w-3.5" /> +91-8045910957
        </a>
        <a href="mailto:info@powersolutionsfactory.in" className="hidden sm:flex items-center gap-1.5 hover:opacity-80 transition-opacity">
          <Mail className="h-3.5 w-3.5" /> info@powersolutionsfactory.in
        </a>
      </div>
      <div className="flex items-center gap-4">
        <span className="hidden md:inline opacity-80">GST: 07GLDPS6541G2ZS</span>
        <span className="bg-primary-foreground text-foreground text-xs font-bold px-3 py-1 rounded-full shadow-sm">
          94% Response Rate
        </span>
      </div>
    </div>
  </div>
);

export default TopBar;
