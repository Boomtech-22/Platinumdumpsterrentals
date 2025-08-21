import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Clock, Shield, Truck, Star, Phone } from 'lucide-react';

const Home = () => {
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

  const services = [
    {
      title: '10-Yard Dumpster',
      description: 'Perfect for small residential cleanouts, bathroom renovations, and small landscaping projects.',
      price: '$75 per day',
      features: ['Residential projects', 'Small cleanouts', 'Bathroom renovations']
    },
    {
      title: '15-Yard Dumpster',
      description: 'Ideal for medium-sized home renovations, deck removals, and garage cleanouts.',
      price: '$75 per day',
      features: ['Medium renovations', 'Deck removals', 'Garage cleanouts']
    },
    {
      title: '20-Yard Dumpster',
      description: 'Great for large home renovations, construction projects, and major cleanouts.',
      price: '$75 per day',
      features: ['Large renovations', 'Construction debris', 'Major cleanouts']
    }
  ];

  const features = [
    {
      icon: Clock,
      title: 'Fast Delivery',
      description: 'Same-day or next-day delivery available throughout the Denver metro area.'
    },
    {
      icon: Shield,
      title: 'Reliable Service',
      description: 'Professional, dependable service you can count on for all your waste management needs.'
    },
    {
      icon: Truck,
      title: 'Local Company',
      description: 'Family-owned and operated, serving Denver and surrounding communities with pride.'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 bg-gradient-to-br from-platinum-black via-platinum-red/20 to-platinum-black">
          <div className="absolute inset-0 bg-black/60"></div>
          <div 
            className="w-full h-full bg-cover bg-center bg-no-repeat filter blur-sm scale-105"
            style={{
              backgroundImage: 'url(/lovable-uploads/truck-background.png)'
            }}
          ></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center text-white px-4">
          <div className="container-custom">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 fade-in-up">
              Fast. Reliable.
              <span className="block text-gradient">Local Dumpster Rentals.</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-3xl mx-auto fade-in-up">
              Denver's trusted partner for residential and commercial waste management. 
              Professional service, competitive pricing, and on-time delivery.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center fade-in-up">
              <Link to="/contact" className="btn-hero">
                Get a Free Quote
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <a href="tel:720-908-8002" className="btn-outline bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white hover:text-platinum-black">
                <Phone className="mr-2 w-5 h-5" />
                720-908-8002
              </a>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
          <div className="flex flex-col items-center">
            <span className="text-sm mb-2">Scroll to Services</span>
            <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
              <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-platinum-gray">
        <div className="container-custom">
          <div className="text-center mb-16 fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Why Choose Platinum?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Local expertise, professional service, and reliable solutions for all your waste management needs.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card-hover text-center fade-in-up">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-16 fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Dumpster Sizes</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Choose the perfect size for your project. All rentals include delivery, pickup, and disposal.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="card-hover fade-in-up">
                {/* Dumpster images */}
                <div className="w-full h-48 bg-gradient-to-br from-platinum-red/10 to-platinum-red/5 rounded-lg mb-6 overflow-hidden">
                  {service.title === '10-Yard Dumpster' ? (
                    <img 
                      src="/lovable-uploads/01c5669e-bd3c-47e0-bc8b-3ae1a7fa6ec6.png"
                      alt="15-Yard Dumpster"
                      className="w-full h-full object-cover"
                    />
                  ) : service.title === '15-Yard Dumpster' ? (
                    <img 
                      src="/lovable-uploads/01c5669e-bd3c-47e0-bc8b-3ae1a7fa6ec6.png"
                      alt="15-Yard Dumpster"
                      className="w-full h-full object-cover"
                    />
                  ) : service.title === '20-Yard Dumpster' ? (
                    <img 
                      src="/lovable-uploads/3955517b-c983-4e81-88ab-72f859b5d302.png"
                      alt="20-Yard Dumpster"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="text-center text-platinum-red/60">
                        <div className="w-16 h-16 bg-platinum-red/20 rounded-lg mx-auto mb-2 flex items-center justify-center">
                          <span className="font-bold text-lg">{service.title.split('-')[0]}</span>
                        </div>
                        <p className="text-sm">Image: {service.title.toLowerCase().replace(' ', '')}.jpg</p>
                      </div>
                    </div>
                  )}
                </div>
                
                <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">{service.description}</p>
                
                <div className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-primary" />
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <div className="border-t border-border pt-4">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-2xl font-bold text-primary">{service.price}</span>
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                  </div>
                  <Link to="/contact" className="btn-cta w-full text-center block">
                    Get Quote
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12 fade-in-up">
            <Link to="/services" className="btn-outline">
              View All Services
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary to-primary/90 text-primary-foreground">
        <div className="container-custom text-center">
          <div className="max-w-3xl mx-auto fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Get Started?</h2>
            <p className="text-xl mb-8 text-primary-foreground/90">
              Contact us today for a free quote and fast, reliable dumpster rental service in the Denver metro area.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-secondary bg-white text-primary hover:bg-white/90">
                Get Free Quote
              </Link>
              <a href="tel:720-908-8002" className="btn-outline border-white text-white hover:bg-white hover:text-primary">
                <Phone className="mr-2 w-5 h-5" />
                Call Now
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;