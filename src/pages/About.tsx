import { useEffect } from 'react';
import { Shield, Clock, Heart, Award, Users, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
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

  const values = [
    {
      icon: Shield,
      title: 'Reliability',
      description: 'We stand behind our word. When we say we\'ll be there, we\'ll be there. Our customers count on us for dependable service, and we deliver every time.'
    },
    {
      icon: Heart,
      title: 'Cleanliness',
      description: 'We take pride in maintaining clean, well-maintained dumpsters and professional service. Your property and our equipment reflect our commitment to quality.'
    },
    {
      icon: Clock,
      title: 'Timely Delivery',
      description: 'Time is valuable, and we respect yours. Our efficient logistics and local presence ensure prompt delivery and pickup when you need it.'
    }
  ];

  const stats = [
    { number: '1000+', label: 'Happy Customers' },
    { number: '25+', label: 'Service Areas' },
    { number: '24/7', label: 'Customer Support' },
    { number: '100%', label: 'Satisfaction Goal' }
  ];

  const teamFeatures = [
    'Local Denver expertise and knowledge',
    'Professional, courteous service',
    'Fully licensed and insured',
    'Environmental responsibility focus',
    'Competitive pricing with no hidden fees',
    'Flexible rental periods'
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-platinum-gray to-white">
        <div className="container-custom">
          <div className="text-center mb-16 fade-in-up">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              About <span className="text-gradient">Platinum Dumpster Rentals</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Your trusted local partner for professional waste management solutions in the Denver metro area.
            </p>
          </div>
        </div>
      </section>

      {/* Company Story Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="fade-in-up">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Story</h2>
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  <em className="text-primary font-medium">
                    [Placeholder for company story - Please provide the story about Platinum Dumpster Rentals 
                    and we'll update this section with your specific content]
                  </em>
                </p>
                <p>
                  Founded with the simple mission of providing reliable, professional dumpster rental services 
                  to the Denver community, Platinum Dumpster Rentals has grown to become a trusted name in 
                  waste management solutions.
                </p>
                <p>
                  We understand that every project is different, whether you're renovating your home, 
                  cleaning out your garage, or managing a commercial construction site. That's why we offer 
                  flexible solutions, competitive pricing, and the personal service that only a local 
                  business can provide.
                </p>
                <p>
                  Our commitment goes beyond just delivering dumpsters. We're part of this community, 
                  and we take pride in helping our neighbors complete their projects successfully and responsibly.
                </p>
              </div>
            </div>

            <div className="fade-in-up">
              <div className="aspect-square bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl flex items-center justify-center">
                <div className="text-center text-primary/60">
                  <Truck className="w-32 h-32 mx-auto mb-6" />
                  <p className="text-lg font-semibold">Company Photo</p>
                  <p className="text-sm mt-2">Upload: company-photo.jpg</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-platinum-gray">
        <div className="container-custom">
          <div className="text-center mb-16 fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Core Values</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              These principles guide everything we do and define who we are as a company.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="card-hover text-center fade-in-up">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <value.icon className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-16 fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">By the Numbers</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our track record speaks for itself. We're proud of the trust our community has placed in us.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center fade-in-up">
                <div className="text-5xl md:text-6xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-muted-foreground font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding bg-platinum-gray">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="fade-in-up">
              <div className="aspect-video bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl flex items-center justify-center">
                <div className="text-center text-primary/60">
                  <Users className="w-24 h-24 mx-auto mb-4" />
                  <p className="text-lg font-semibold">Team Photo</p>
                  <p className="text-sm mt-2">Upload: team-photo.jpg</p>
                </div>
              </div>
            </div>

            <div className="fade-in-up">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Team</h2>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Behind every successful delivery is our dedicated team of professionals who take pride 
                in providing exceptional service to every customer.
              </p>

              <div className="space-y-4">
                {teamFeatures.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <Award className="w-6 h-6 text-primary flex-shrink-0" />
                    <span className="text-lg text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">Our Mission</h2>
            <div className="text-xl text-muted-foreground leading-relaxed space-y-6">
              <p>
                To provide the Denver metro area with reliable, professional, and environmentally 
                responsible waste management solutions that exceed customer expectations while 
                supporting our local community.
              </p>
              <p>
                We believe that great service isn't just about delivering a dumpster—it's about 
                understanding your project needs, respecting your time and property, and providing 
                solutions that make your life easier.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary to-primary/90 text-primary-foreground">
        <div className="container-custom text-center">
          <div className="max-w-3xl mx-auto fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Experience the Difference</h2>
            <p className="text-xl mb-8 text-primary-foreground/90">
              Ready to work with a dumpster rental company that truly cares about your project? 
              Contact us today and experience the Platinum difference.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-secondary bg-white text-primary hover:bg-white/90">
                Get Started Today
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

export default About;