import { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, Clock, Send, Upload, CheckCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    projectType: '',
    dumpsterSize: '',
    message: '',
    files: [] as File[]
  });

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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setFormData(prev => ({
      ...prev,
      files: [...prev.files, ...files]
    }));
  };

  const removeFile = (index: number) => {
    setFormData(prev => ({
      ...prev,
      files: prev.files.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.phone || !formData.email) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    // Simulate form submission
    toast({
      title: "Quote Request Received!",
      description: "We'll contact you within 24 hours with your personalized quote.",
    });

    // Reset form
    setFormData({
      name: '',
      phone: '',
      email: '',
      projectType: '',
      dumpsterSize: '',
      message: '',
      files: []
    });
  };

  const projectTypes = [
    'Home Renovation',
    'Construction Project',
    'Landscaping',
    'Cleanout (Garage/Basement/Attic)',
    'Moving',
    'Commercial Project',
    'Other'
  ];

  const dumpsterSizes = [
    '10-Yard Dumpster',
    '15-Yard Dumpster',
    '20-Yard Dumpster',
    'Not Sure - Need Recommendation'
  ];

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      details: '720-908-8002',
      subtitle: 'Call or text for immediate assistance',
      action: 'tel:720-908-8002'
    },
    {
      icon: Mail,
      title: 'Email',
      details: 'Platinumdumpsterrentals1@gmail.com',
      subtitle: 'Email us your project details',
      action: 'mailto:Platinumdumpsterrentals1@gmail.com'
    },
    {
      icon: MapPin,
      title: 'Office',
      details: '12331 Randolph Pl, Denver, CO 80239',
      subtitle: 'Our local Denver office',
      action: null
    },
    {
      icon: Clock,
      title: 'Hours',
      details: 'Monday - Saturday: 7 AM - 6 PM',
      subtitle: 'Sunday: Emergency service available',
      action: null
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-platinum-gray to-white">
        <div className="container-custom">
          <div className="text-center mb-16 fade-in-up">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Get Your <span className="text-gradient">Free Quote</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Ready to start your project? Contact us today for a personalized quote and professional service.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-2 fade-in-up">
              <div className="card-hover">
                <h2 className="text-3xl font-bold mb-6">Request a Quote</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Personal Information */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
                        placeholder="Enter your full name"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
                        placeholder="(555) 123-4567"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  {/* Project Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="projectType" className="block text-sm font-medium mb-2">
                        Project Type
                      </label>
                      <select
                        id="projectType"
                        name="projectType"
                        value={formData.projectType}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
                      >
                        <option value="">Select project type</option>
                        {projectTypes.map((type) => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="dumpsterSize" className="block text-sm font-medium mb-2">
                        Dumpster Size Needed
                      </label>
                      <select
                        id="dumpsterSize"
                        name="dumpsterSize"
                        value={formData.dumpsterSize}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
                      >
                        <option value="">Select dumpster size</option>
                        {dumpsterSizes.map((size) => (
                          <option key={size} value={size}>{size}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">
                      Project Details
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={4}
                      className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-colors resize-vertical"
                      placeholder="Tell us about your project, timeline, location, and any special requirements..."
                    />
                  </div>

                  {/* File Upload */}
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Project Photos/Documents (Optional)
                    </label>
                    <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary transition-colors">
                      <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground mb-2">
                        Upload photos or documents to help us better understand your project
                      </p>
                      <input
                        type="file"
                        multiple
                        accept="image/*,.pdf,.doc,.docx"
                        onChange={handleFileChange}
                        className="hidden"
                        id="fileUpload"
                      />
                      <label
                        htmlFor="fileUpload"
                        className="btn-outline cursor-pointer inline-block"
                      >
                        Choose Files
                      </label>
                    </div>

                    {/* File List */}
                    {formData.files.length > 0 && (
                      <div className="mt-4 space-y-2">
                        {formData.files.map((file, index) => (
                          <div key={index} className="flex items-center justify-between bg-muted rounded-lg p-3">
                            <span className="text-sm">{file.name}</span>
                            <button
                              type="button"
                              onClick={() => removeFile(index)}
                              className="text-destructive hover:text-destructive/80 text-sm"
                            >
                              Remove
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <button type="submit" className="btn-cta w-full">
                    <Send className="mr-2 w-5 h-5" />
                    Send Quote Request
                  </button>
                </form>
              </div>
            </div>

            {/* Contact Information */}
            <div className="fade-in-up">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold mb-6">Contact Information</h2>
                
                {contactInfo.map((info, index) => (
                  <div key={index} className="card-hover">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <info.icon className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg mb-1">{info.title}</h3>
                        {info.action ? (
                          <a 
                            href={info.action}
                            className="text-primary hover:text-primary/80 transition-colors font-medium"
                          >
                            {info.details}
                          </a>
                        ) : (
                          <p className="text-foreground font-medium">{info.details}</p>
                        )}
                        <p className="text-sm text-muted-foreground mt-1">{info.subtitle}</p>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Quick Response Promise */}
                <div className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-xl p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <CheckCircle className="w-8 h-8 text-primary" />
                    <h3 className="text-xl font-bold">Our Promise</h3>
                  </div>
                  <div className="space-y-3 text-sm">
                    <p>✓ Response within 2 hours during business hours</p>
                    <p>✓ Free, no-obligation quotes</p>
                    <p>✓ Same-day or next-day delivery available</p>
                    <p>✓ Transparent pricing with no hidden fees</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="section-padding bg-platinum-gray">
        <div className="container-custom">
          <div className="text-center mb-16 fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Visit Our Office</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Located in Denver, we're centrally positioned to serve the entire metro area efficiently.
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
    </div>
  );
};

export default Contact;