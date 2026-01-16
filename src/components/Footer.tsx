import { motion } from "framer-motion";
import { Instagram, Facebook, Twitter, Youtube, Mail, MapPin, Phone } from "lucide-react";

const footerLinks = {
  destinations: ["Europe", "Asia", "Africa", "Americas", "Oceania"],
  experiences: ["Adventure", "Wellness", "Culinary", "Cultural", "Luxury"],
  company: ["About Us", "Careers", "Press", "Partners", "Contact"],
  support: ["FAQ", "Travel Insurance", "Cancellation Policy", "Privacy Policy", "Terms"],
};

const socialLinks = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Youtube, href: "#", label: "Youtube" },
];

const Footer = () => {
  return (
    <footer className="bg-midnight text-primary-foreground">
      {/* Newsletter Section */}
      <div className="border-b border-primary-foreground/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div>
              <h3 className="font-serif text-3xl md:text-4xl mb-3">
                Join Our <span className="text-gradient-gold">Journey</span>
              </h3>
              <p className="font-sans text-primary-foreground/70 max-w-md">
                Subscribe to receive exclusive travel inspiration, special offers, and insider tips.
              </p>
            </div>

            <form 
              className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto"
              onSubmit={(e) => {
                e.preventDefault();
                const input = e.currentTarget.querySelector('input');
                if (input && input.value) {
                  alert(`Thank you for subscribing with: ${input.value}`);
                  input.value = '';
                }
              }}
            >
              <input
                type="email"
                placeholder="Enter your email"
                required
                className="px-6 py-4 bg-primary-foreground/10 border border-primary-foreground/20 rounded-full font-sans text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:border-accent w-full sm:w-80"
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="px-8 py-4 bg-accent text-accent-foreground rounded-full font-sans font-medium hover:bg-accent/90 transition-colors"
              >
                Subscribe
              </motion.button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <a href="#" className="font-serif text-2xl font-semibold tracking-wide">
              Wanderlust
            </a>
            <p className="font-sans text-sm text-primary-foreground/70 mt-4 max-w-xs leading-relaxed">
              Crafting extraordinary journeys to the world's most breathtaking destinations since 2010.
            </p>

            <div className="flex gap-4 mt-6">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="p-2.5 bg-primary-foreground/10 rounded-full hover:bg-accent hover:text-accent-foreground transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-sans font-semibold text-sm uppercase tracking-wider mb-4">
              Destinations
            </h4>
            <ul className="space-y-3">
              {footerLinks.destinations.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="font-sans text-sm text-primary-foreground/70 hover:text-accent transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-sans font-semibold text-sm uppercase tracking-wider mb-4">
              Experiences
            </h4>
            <ul className="space-y-3">
              {footerLinks.experiences.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="font-sans text-sm text-primary-foreground/70 hover:text-accent transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-sans font-semibold text-sm uppercase tracking-wider mb-4">
              Company
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="font-sans text-sm text-primary-foreground/70 hover:text-accent transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-sans font-semibold text-sm uppercase tracking-wider mb-4">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 text-accent shrink-0" />
                <span className="font-sans text-sm text-primary-foreground/70">
                  123 Travel Lane, New York, NY 10001
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-accent shrink-0" />
                <a
                  href="tel:+1234567890"
                  className="font-sans text-sm text-primary-foreground/70 hover:text-accent transition-colors"
                >
                  +1 (234) 567-890
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-accent shrink-0" />
                <a
                  href="mailto:hello@wanderlust.com"
                  className="font-sans text-sm text-primary-foreground/70 hover:text-accent transition-colors"
                >
                  hello@wanderlust.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-center md:text-left">
            <p className="font-sans text-sm text-primary-foreground/50">
              © 2026 Wanderlust. All rights reserved.
            </p>
            <div className="flex justify-center md:justify-end gap-6">
              <a
                href="#"
                className="font-sans text-sm text-primary-foreground/50 hover:text-accent transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="font-sans text-sm text-primary-foreground/50 hover:text-accent transition-colors"
              >
                Terms of Service
              </a>
              <a
                href="#"
                className="font-sans text-sm text-primary-foreground/50 hover:text-accent transition-colors"
              >
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
