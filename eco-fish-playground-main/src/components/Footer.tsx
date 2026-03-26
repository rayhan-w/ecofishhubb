import { Mail, MapPin, Phone } from "lucide-react";

const Footer = () => (
  <footer className="bg-foreground py-12">
    <div className="container grid md:grid-cols-3 gap-8 text-primary-foreground/80 text-sm">
      <div>
        <h3 className="font-display font-bold text-primary-foreground text-lg mb-3">
          Laboratory of Fish Ecophysiology
        </h3>
        <p className="leading-relaxed">
          Pioneering research in fish ecophysiology since 2017. Understanding the impacts of
          environmental change on aquatic life.
        </p>
      </div>
      <div>
        <h4 className="font-semibold text-primary-foreground mb-3">Quick Links</h4>
        <ul className="space-y-2">
          {["Home", "Team", "Publications", "Research Projects", "Alumni"].map((l) => (
            <li key={l}>
              <a href="#" className="hover:text-primary-foreground transition-colors">{l}</a>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h4 className="font-semibold text-primary-foreground mb-3">Contact</h4>
        <div className="space-y-3">
          <p className="flex items-start gap-2">
            <MapPin size={16} className="mt-0.5 shrink-0" />
            Department of Fisheries Management, BAU, Mymensingh-2202, Bangladesh
          </p>
          <p className="flex items-center gap-2">
            <Mail size={16} className="shrink-0" />
            shahjahan@bau.edu.bd
          </p>
          <p className="flex items-center gap-2">
            <Phone size={16} className="shrink-0" />
            +880-91-67401-6/ext-2430
          </p>
        </div>
      </div>
    </div>
    <div className="container mt-8 pt-6 border-t border-primary-foreground/10 text-center text-primary-foreground/50 text-xs">
      © 2025 Laboratory of Fish Ecophysiology. All rights reserved.
    </div>
  </footer>
);

export default Footer;
