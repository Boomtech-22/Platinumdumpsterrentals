import { useEffect } from 'react';
import { MapPin, Clock, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const ServiceAreas = () => {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        }
      });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.fade-in-up');
    animatedElements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const serviceAreas = [
    { name: 'Denver', type: 'city', population: '715,000+' },
    { name: 'Aurora', type: 'city', population: '380,000+' },
    { name: 'Commerce City', type: 'city', population: '60,000+' },
    { name: 'Parker', type: 'town', population: '58,000+' },
    { name: 'Littleton', type: 'city', population: '47,000+' },
    { name: 'Highland Ranch', type: 'community', population: '96,000+' },
    { name: 'Englewood', type: 'city', population: '35,000+' },
    { name: 'Centennial', type: 'city', population: '109,000+' },
    { name: 'Thornton', type: 'city', population: '140,000+' },
    { name: 'Broomfield', type: 'city', population: '74,000+' },
    { name: 'Boulder', type: 'city', population: '108,000+' },
    { name: 'Westminster', type: 'city', population: '114,000+' },
    { name: 'Northglenn', type: 'city', population: '38,000+' },
    { name: 'Watkins', type: 'town', population: '1,200+' },
    { name: 'Castle Rock', type: 'town', population: '73,000+' },
    { name: 'Castle Pines', type: 'city', population: '11,000+' },
    { name: 'Greenwood Village', type: 'city', population: '16,000+' },
    { name: 'Eagleswood', type: 'community', population: '5,000+' },
    { name: 'Continental', type: 'community', population: '2,000+' },
    { name: 'Parkers', type: 'area', population: 'Local area' },
    { name: 'Bernard Watkins', type: 'area', population: 'Local area' },
    { name: 'Boudas', type: 'area', population: 'Local area' },
    { name: 'Brookfield', type: 'area', population: 'Local area' },
    { name: 'Javier', type: 'area', population: 'Local area' },
    { name: 'Bennett', type: 'town', population: '2,300+' }
  ];

  const serviceFeatures = [
    'Same-day or next-day delivery available',
    'Flexible rental periods',
    'Professional, courteous service',
    'Competitive pricing across all areas',
    'Residential and commercial services',
    'Proper waste disposal and recycling'
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-platinum-gray to-white">
        <div className="container-custom">
          <div className="text-center mb-16 fade-in-up">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Service <span className="text-gradient">Areas</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Proudly serving Denver and the surrounding metro area with fast, reliable dumpster rental services. 
              Local expertise, competitive pricing, and professional service.
            </p>
          </div>

          {/* Office Location */}
          <div className="max-w-2xl mx-auto card-hover text-center fade-in-up">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <MapPin className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-2">Our Denver Office</h3>
            <p className="text-muted-foreground mb-4">
              12331 Randolph Pl, Denver, CO 80239
            </p>
            <div className="flex items-center justify-center space-x-4 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4" />
                <span>Fast Response Times</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-primary" />
                <span>Local Expertise</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-16 fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Areas We Serve</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We provide reliable dumpster rental services throughout the Denver metropolitan area and surrounding communities.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
            {serviceAreas.map((area, index) => (
              <div key={index} className="card-hover fade-in-up">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold">{area.name}</h3>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    area.type === 'city' ? 'bg-primary/10 text-primary' :
                    area.type === 'town' ? 'bg-secondary/10 text-secondary' :
                    'bg-muted text-muted-foreground'
                  }`}>
                    {area.type}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">{area.population}</p>
                <div className="mt-4 pt-4 border-t border-border">
                  <Link 
                    to="/contact" 
                    className="text-primary hover:text-primary/80 text-sm font-medium"
                  >
                    Get Quote for {area.name} →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="section-padding bg-platinum-gray">
        <div className="container-custom">
          <div className="text-center mb-16 fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Find Us on the Map</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Centrally located in Denver to serve the entire metro area efficiently.
            </p>
          </div>

          <div className="fade-in-up">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              {/* Google Maps Embed Placeholder */}
              <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <MapPin className="w-20 h-20 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Google Maps Integration</h3>
                  <p className="text-sm mb-4">Embed Google Map for:</p>
                  <p className="font-mono text-sm bg-gray-100 px-4 py-2 rounded">
                    12331 Randolph Pl, Denver, CO 80239
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Features */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="fade-in-up">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Why Choose Local?</h2>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                As a local Denver business, we understand the unique needs of our community. 
                We're committed to providing exceptional service to our neighbors throughout the metro area.
              </p>
              
              <div className="space-y-4">
                {serviceFeatures.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-6 h-6 text-primary flex-shrink-0" />
                    <span className="text-lg text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="fade-in-up">
              <div className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-2xl p-8">
                <h3 className="text-2xl font-bold mb-6">Service Area Coverage</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-2 border-b border-border">
                    <span className="font-medium">Primary Service Area</span>
                    <span className="text-primary font-semibold">25+ Cities</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border">
                    <span className="font-medium">Response Time</span>
                    <span className="text-primary font-semibold">Same/Next Day</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border">
                    <span className="font-medium">Coverage Radius</span>
                    <span className="text-primary font-semibold">50+ Miles</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="font-medium">Years Serving Denver</span>
                    <span className="text-primary font-semibold">Local Experts</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary to-primary/90 text-primary-foreground">
        <div className="container-custom text-center">
          <div className="max-w-3xl mx-auto fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Get Started?</h2>
            <p className="text-xl mb-8 text-primary-foreground/90">
              Don't see your area listed? Contact us anyway! We're always expanding our service area 
              and may be able to accommodate special requests.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-secondary bg-white text-primary hover:bg-white/90">
                Get Quote for Your Area
              </Link>
              <a href="tel:720-908-8002" className="btn-outline border-white text-white hover:bg-white hover:text-primary">
                Call: 720-908-8002
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServiceAreas;