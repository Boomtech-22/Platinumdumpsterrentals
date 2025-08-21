import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Phone } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const serviceAreas = [
    'Denver', 'Aurora', 'Commerce City', 'Parker', 'Littleton', 
    'Highland Ranch', 'Englewood', 'Centennial', 'Thornton', 
    'Broomfield', 'Boulder', 'Westminster', 'Northglenn', 
    'Watkins', 'Castle Rock', 'Castle Pines', 'Greenwood Village'
  ];

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'navbar-scroll' : 'bg-transparent'
    }`}>
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <img 
              src="/lovable-uploads/4205ee48-03ef-4fcc-9146-c5c8f052a58d.png" 
              alt="Platinum Dumpster Rentals Logo"
              className="h-12 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-foreground hover:text-primary transition-colors font-medium ${
                  location.pathname === link.path ? 'text-primary' : ''
                }`}
              >
                {link.name}
              </Link>
            ))}
            
            {/* Service Areas Dropdown */}
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center space-x-1 text-foreground hover:text-primary transition-colors font-medium"
              >
                <span>Service Areas</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              
              {dropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-64 bg-card rounded-lg shadow-lg border border-border py-2 grid grid-cols-2 gap-1 p-3">
                  {serviceAreas.map((area) => (
                    <Link
                      key={area}
                      to="/service-areas"
                      onClick={() => setDropdownOpen(false)}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors py-1"
                    >
                      {area}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Phone Number */}
          <div className="hidden lg:flex items-center space-x-4">
            <a 
              href="tel:720-908-8002"
              className="flex items-center space-x-2 text-primary hover:text-primary/80 transition-colors"
            >
              <Phone className="w-5 h-5" />
              <span className="font-semibold">720-908-8002</span>
            </a>
            <Link to="/contact" className="btn-cta">
              Get Quote
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-card border-t border-border shadow-lg">
            <div className="py-4 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-2 text-foreground hover:text-primary transition-colors ${
                    location.pathname === link.path ? 'text-primary bg-muted' : ''
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/service-areas"
                onClick={() => setIsOpen(false)}
                className="block px-4 py-2 text-foreground hover:text-primary transition-colors"
              >
                Service Areas
              </Link>
              <div className="px-4 py-2 border-t border-border">
                <a 
                  href="tel:720-908-8002"
                  className="flex items-center space-x-2 text-primary mb-3"
                >
                  <Phone className="w-5 h-5" />
                  <span className="font-semibold">720-908-8002</span>
                </a>
                <Link to="/contact" className="btn-cta block text-center" onClick={() => setIsOpen(false)}>
                  Get Quote
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;