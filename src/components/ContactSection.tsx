import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from "lucide-react";

const ContactSection = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClass = "w-full border border-border rounded-xl px-4 py-3.5 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all duration-200 hover:border-primary/30";

  return (
    <section id="contact" className="py-24 bg-background pattern-grid relative">
      <div className="container relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm tracking-wider uppercase">Get In Touch</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-3">Request a Quote Today</h2>
          <div className="section-divider mb-4" />
          <p className="text-muted-foreground">
            Share your requirements and our team will get back to you with the best pricing and solutions.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {submitted ? (
              <div className="bg-secondary rounded-2xl p-14 text-center border border-primary/20">
                <div className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center mx-auto mb-4 shadow-glow">
                  <CheckCircle className="h-7 w-7 text-primary-foreground" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Thank You!</h3>
                <p className="text-muted-foreground">We've received your request and will get back to you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-8 md:p-10 space-y-6 shadow-sm hover:shadow-md transition-shadow duration-300">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Full Name *</label>
                    <input required type="text" placeholder="Enter your name" className={inputClass} />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Email Address *</label>
                    <input required type="email" placeholder="Enter your email" className={inputClass} />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Phone Number *</label>
                    <input required type="tel" placeholder="Enter phone number" className={inputClass} />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Product Interest</label>
                    <select className={inputClass}>
                      <option>Select a product</option>
                      <option>Inverters</option>
                      <option>Batteries</option>
                      <option>UPS Systems</option>
                      <option>Solar Panels</option>
                      <option>Solar Inverters</option>
                      <option>Lithium Battery</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Your Requirements *</label>
                  <textarea required rows={4} placeholder="Describe your requirements in detail..." className={`${inputClass} resize-none`} />
                </div>
                <button type="submit" className="shine-effect group w-full gradient-primary text-primary-foreground py-4 rounded-xl font-bold text-base shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 flex items-center justify-center gap-2">
                  <Send className="h-4 w-4" /> Submit Request
                </button>
              </form>
            )}
          </div>

          <div className="gradient-primary rounded-2xl p-8 text-primary-foreground space-y-8 relative overflow-hidden shadow-glow-lg">
            <div className="absolute -top-12 -right-12 w-36 h-36 bg-primary-foreground/5 rounded-full" />
            <div className="absolute -bottom-8 -left-8 w-28 h-28 bg-primary-foreground/5 rounded-full" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary-foreground/3 rounded-full" />
            <h3 className="text-xl font-bold relative z-10">Contact Information</h3>
            {[
              { icon: MapPin, title: "Our Address", text: "Mundka, New Delhi, Delhi" },
              { icon: Phone, title: "Phone Number", text: "+91-8045910957" },
              { icon: Mail, title: "Email Address", text: "info@powersolutionsfactory.in" },
              { icon: Clock, title: "Business Hours", text: "Mon – Sat: 9:00 AM – 7:00 PM" },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-4 relative z-10 group">
                <div className="w-11 h-11 rounded-xl bg-primary-foreground/15 flex items-center justify-center shrink-0 group-hover:bg-primary-foreground/25 transition-colors duration-300">
                  <item.icon className="h-4 w-4" />
                </div>
                <div>
                  <div className="font-semibold text-sm mb-0.5">{item.title}</div>
                  <div className="text-sm opacity-85">{item.text}</div>
                </div>
              </div>
            ))}

            <div className="relative z-10 bg-primary-foreground/10 rounded-xl p-5 mt-4 backdrop-blur-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium">Response Rate</span>
                <span className="text-2xl font-bold">94%</span>
              </div>
              <div className="w-full h-2.5 bg-primary-foreground/20 rounded-full overflow-hidden">
                <div className="h-full bg-primary-foreground rounded-full transition-all duration-1000" style={{ width: "94%" }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
