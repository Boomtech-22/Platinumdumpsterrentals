import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Service Areas', path: '/service-areas' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' }
  ];

  const serviceAreas = [
    'Denver', 'Aurora', 'Commerce City', 'Parker', 'Littleton', 
    'Highland Ranch', 'Englewood', 'Centennial', 'Thornton', 
    'Broomfield', 'Boulder', 'Westminster'
  ];

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-3">
              <img 
                src="/lovable-uploads/4205ee48-03ef-4fcc-9146-c5c8f052a58d.png" 
                alt="Platinum Dumpster Rentals Logo"
                className="h-10 w-auto"
              />
            </Link>
            <p className="text-secondary-foreground/80 text-sm leading-relaxed">
              Fast, reliable, and local dumpster rental services in Denver and surrounding areas. 
              Your trusted partner for residential and commercial waste management.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-secondary-foreground">Quick Links</h3>
            <div className="space-y-2">
              {quickLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="block text-secondary-foreground/80 hover:text-primary transition-colors text-sm"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Service Areas */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-secondary-foreground">Service Areas</h3>
            <div className="space-y-1">
              {serviceAreas.slice(0, 8).map((area) => (
                <div key={area} className="text-secondary-foreground/80 text-sm">
                  {area}
                </div>
              ))}
              <Link 
                to="/service-areas" 
                className="text-primary hover:text-primary/80 text-sm font-medium"
              >
                View All Areas →
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-secondary-foreground">Contact Info</h3>
            <div className="space-y-3">
              <a 
                href="tel:720-908-8002"
                className="flex items-center space-x-3 text-secondary-foreground/80 hover:text-primary transition-colors group"
              >
                <Phone className="w-5 h-5 group-hover:text-primary" />
                <span className="text-sm">720-908-8002</span>
              </a>
              
              <a 
                href="mailto:Platinumdumpsterrentals1@gmail.com"
                className="flex items-center space-x-3 text-secondary-foreground/80 hover:text-primary transition-colors group"
              >
                <Mail className="w-5 h-5 group-hover:text-primary" />
                <span className="text-sm">Platinumdumpsterrentals1@gmail.com</span>
              </a>
              
              <div className="flex items-start space-x-3 text-secondary-foreground/80">
                <MapPin className="w-5 h-5 mt-0.5" />
                <span className="text-sm">
                  12331 Randolph Pl<br />
                  Denver, CO 80239
                </span>
              </div>
            </div>

            {/* Social Media */}
            <div className="pt-4">
              <h4 className="text-sm font-semibold text-secondary-foreground mb-3">Follow Us</h4>
              <div className="flex space-x-3">
                <a 
                  href="#" 
                  className="w-8 h-8 bg-secondary-foreground/10 rounded-lg flex items-center justify-center hover:bg-primary transition-colors group"
                >
                  <Facebook className="w-4 h-4 text-secondary-foreground/80 group-hover:text-primary-foreground" />
                </a>
                <a 
                  href="#" 
                  className="w-8 h-8 bg-secondary-foreground/10 rounded-lg flex items-center justify-center hover:bg-primary transition-colors group"
                >
                  <Instagram className="w-4 h-4 text-secondary-foreground/80 group-hover:text-primary-foreground" />
                </a>
                <a 
                  href="#" 
                  className="w-8 h-8 bg-secondary-foreground/10 rounded-lg flex items-center justify-center hover:bg-primary transition-colors group"
                >
                  <Twitter className="w-4 h-4 text-secondary-foreground/80 group-hover:text-primary-foreground" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-secondary-foreground/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-secondary-foreground/60 text-sm">
            © 2025 Platinum Dumpster Rentals. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm">
            <a href="#" className="text-secondary-foreground/60 hover:text-primary transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-secondary-foreground/60 hover:text-primary transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;