import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, ArrowRight, Package, Home, Building, Recycle } from 'lucide-react';

const Services = () => {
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

  const dumpsterSizes = [
    {
      size: '10-Yard',
      dimensions: '12\' L × 8\' W × 3.5\' H',
      capacity: '3-5 pickup truck loads',
      price: '$XX per day',
      image: '10yd.jpg',
      bestFor: [
        'Small bathroom renovations',
        'Garage or basement cleanouts',
        'Small landscaping projects',
        'Attic cleanouts',
        'Small deck removal'
      ],
      description: 'Our 10-yard dumpster is perfect for smaller residential projects. It fits easily in most driveways and is ideal for homeowners tackling weekend projects or small renovations.'
    },
    {
      size: '15-Yard',
      dimensions: '14\' L × 8\' W × 5\' H',
      capacity: '6-8 pickup truck loads',
      price: '$XX per day',
      image: '15yd.jpg',
      bestFor: [
        'Medium home renovations',
        'Kitchen remodels',
        'Flooring removal projects',
        'Large garage cleanouts',
        'Medium deck removal'
      ],
      description: 'The 15-yard dumpster strikes the perfect balance between size and capacity. It\'s our most popular choice for medium-sized residential and commercial projects.'
    },
    {
      size: '20-Yard',
      dimensions: '20\' L × 8\' W × 6\' H',
      capacity: '8-10 pickup truck loads',
      price: '$XX per day',
      image: '20yd.jpg',
      bestFor: [
        'Large home renovations',
        'Construction projects',
        'Roofing projects',
        'Large cleanouts',
        'Commercial projects'
      ],
      description: 'Our largest standard dumpster is built for major projects. Whether you\'re renovating your entire home or managing a commercial construction site, the 20-yard is up to the task.'
    }
  ];

  const additionalServices = [
    {
      icon: Home,
      title: 'Residential Services',
      description: 'Home cleanouts, renovations, landscaping projects, and more.',
      features: ['Same-day delivery available', 'Driveway-friendly placement', 'Flexible rental periods']
    },
    {
      icon: Building,
      title: 'Commercial Services',
      description: 'Construction debris, office cleanouts, retail renovations.',
      features: ['Bulk pricing available', 'Scheduled pickups', 'Job site delivery']
    },
    {
      icon: Recycle,
      title: 'Eco-Friendly Disposal',
      description: 'Responsible waste disposal and recycling when possible.',
      features: ['Proper waste sorting', 'Recycling partnerships', 'Environmental compliance']
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-platinum-gray to-white">
        <div className="container-custom">
          <div className="text-center mb-16 fade-in-up">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Dumpster Rental <span className="text-gradient">Services</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Choose from our range of dumpster sizes to find the perfect solution for your project. 
              All rentals include delivery, pickup, and responsible disposal.
            </p>
          </div>
        </div>
      </section>

      {/* Dumpster Sizes */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-16 fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Available Dumpster Sizes</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              From small residential cleanouts to large commercial projects, we have the right size for your needs.
            </p>
          </div>

          <div className="space-y-16">
            {dumpsterSizes.map((dumpster, index) => (
              <div key={index} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center fade-in-up ${
                index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
              }`}>
                {/* Image */}
                <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <div className="aspect-video rounded-xl overflow-hidden shadow-lg">
                    {dumpster.size === '10-Yard' ? (
                      <img 
                        src="/lovable-uploads/10-yard-dumpster.jpg"
                        alt="10-Yard Dumpster"
                        className="w-full h-full object-cover"
                      />
                    ) : dumpster.size === '15-Yard' ? (
                      <img 
                        src="/lovable-uploads/01c5669e-bd3c-47e0-bc8b-3ae1a7fa6ec6.png"
                        alt="15-Yard Dumpster"
                        className="w-full h-full object-cover"
                      />
                    ) : dumpster.size === '20-Yard' ? (
                      <img 
                        src="/lovable-uploads/3955517b-c983-4e81-88ab-72f859b5d302.png"
                        alt="20-Yard Dumpster"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-platinum-red/10 to-platinum-red/5 flex items-center justify-center">
                        <div className="text-center text-platinum-red/60">
                          <Package className="w-20 h-20 mx-auto mb-4" />
                          <p className="text-lg font-semibold">{dumpster.size} Dumpster</p>
                          <p className="text-sm mt-2">Image: {dumpster.image}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className={index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}>
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-4xl font-bold mb-2">{dumpster.size} Dumpster</h3>
                      <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-6 text-muted-foreground mb-4">
                        <span>Dimensions: {dumpster.dimensions}</span>
                        <span>Capacity: {dumpster.capacity}</span>
                      </div>
                      <div className="text-3xl font-bold text-primary mb-4">{dumpster.price}</div>
                    </div>

                    <p className="text-lg text-muted-foreground leading-relaxed">
                      {dumpster.description}
                    </p>

                    <div>
                      <h4 className="text-xl font-semibold mb-4">Perfect for:</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {dumpster.bestFor.map((use, useIndex) => (
                          <div key={useIndex} className="flex items-center space-x-2">
                            <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                            <span className="text-muted-foreground">{use}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4">
                      <Link to="/contact" className="btn-cta">
                        Get Quote for {dumpster.size}
                        <ArrowRight className="ml-2 w-5 h-5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="section-padding bg-platinum-gray">
        <div className="container-custom">
          <div className="text-center mb-16 fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Additional Services</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We provide comprehensive waste management solutions for residential and commercial customers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {additionalServices.map((service, index) => (
              <div key={index} className="card-hover text-center fade-in-up">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <service.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>
                
                <div className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                      <span className="text-muted-foreground text-left">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing CTA */}
      <section className="section-padding bg-gradient-to-r from-primary to-primary/90 text-primary-foreground">
        <div className="container-custom text-center">
          <div className="max-w-3xl mx-auto fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Transparent, Competitive Pricing</h2>
            <p className="text-xl mb-8 text-primary-foreground/90">
              No hidden fees, no surprises. Our pricing includes delivery, pickup, disposal, and up to 7 days rental. 
              Extended rentals available at competitive daily rates.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-secondary bg-white text-primary hover:bg-white/90">
                Get Custom Quote
              </Link>
              <a href="tel:720-908-8002" className="btn-outline border-white text-white hover:bg-white hover:text-primary">
                Call for Pricing: 720-908-8002
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;