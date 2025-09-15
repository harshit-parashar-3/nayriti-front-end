import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import CalendlyWidget from '@/components/CalendlyWidget';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock,
  Building,
  Users,
  Navigation,
  Calendar,
  ArrowRight,
  MessageSquare,
  Video,
  CheckCircle
} from 'lucide-react';

const Contact = () => {
  const contactInfo = [
    {
      icon: Calendar,
      title: 'Schedule Meeting',
      details: 'Book a 30-minute consultation',
      description: 'Free consultation with our experts',
      action: 'calendly'
    },
    {
      icon: Mail,
      title: 'Email',
      details: 'contacts@nayriti.com',
      description: 'Send us an email anytime',
      action: 'email'
    },
    {
      icon: Phone,
      title: 'Phone',
      details: '+91-9407541622',
      description: 'Mon-Fri from 9am to 6pm',
      action: 'phone'
    },
    {
      icon: MapPin,
      title: 'Office',
      details: '1286/v-2, Rajgarh, Jhansi – 284135, Uttar Pradesh, India',
      description: 'Visit our office',
      action: 'location'
    }
  ];

  const meetingOptions = [
    {
      icon: Video,
      title: 'Video Consultation',
      description: 'Face-to-face discussion via video call',
      duration: '30 minutes',
      availability: 'Mon-Fri, 9 AM - 6 PM IST'
    },
    {
      icon: Phone,
      title: 'Phone Consultation', 
      description: 'Direct phone call discussion',
      duration: '20-30 minutes',
      availability: 'Mon-Fri, 9 AM - 6 PM IST'
    },
    {
      icon: MessageSquare,
      title: 'Strategy Session',
      description: 'In-depth project planning discussion',
      duration: '45-60 minutes',
      availability: 'By appointment'
    }
  ];

  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-secondary/50 to-background">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMwMDAiIGZpbGwtb3BhY2l0eT0iMC4wMiI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-40"></div>
        
        <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-16 sm:py-20 lg:py-32 relative">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 sm:mb-6">
              Get In <span className="text-accent">Touch</span>
            </h1>
            <p className="text-responsive-lg text-muted-foreground text-readable leading-relaxed mb-6 sm:mb-8">
              Ready to transform your business? Schedule a free consultation, visit our office, or reach out through any of our contact channels.
            </p>
            <div className="button-group justify-center">
              <CalendlyWidget
                variant="button"
                buttonText="Schedule Free Consultation"
                className="px-6 sm:px-8 py-3 text-base sm:text-lg shadow-elegant hover:shadow-glow touch-manipulation w-full sm:w-auto"
              />
              <Button variant="outline" size="lg" asChild className="border-2 touch-manipulation w-full sm:w-auto">
                <a href="tel:+91-9407541622">
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                  Call Now
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Meeting Booking Section */}
      <section className="py-16 sm:py-20 bg-gradient-subtle">
        <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-responsive-2xl text-heading text-foreground mb-3 sm:mb-4">
              Schedule Your <span className="text-accent">Free Consultation</span>
            </h2>
            <p className="text-responsive-lg text-muted-foreground text-readable max-w-3xl mx-auto leading-relaxed">
              Choose the consultation format that works best for you. All our initial consultations are completely free with no commitment required.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-start">
            {/* Meeting Options */}
            <div className="space-y-4 sm:space-y-6">
              <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-4 sm:mb-6">Available Meeting Types</h3>
              {meetingOptions.map((option, index) => (
                <Card key={index} className="card-navbar touch-manipulation">
                  <CardContent className="p-4 sm:p-6">
                    <div className="flex items-start space-x-3 sm:space-x-4">
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-primary rounded-lg sm:rounded-xl flex items-center justify-center">
                          <option.icon className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <h4 className="text-base sm:text-lg font-semibold text-foreground mb-2">{option.title}</h4>
                        <p className="text-sm sm:text-base text-muted-foreground mb-3">{option.description}</p>
                        <div className="flex flex-col gap-2">
                          <div className="flex flex-wrap gap-3 sm:gap-4 text-xs sm:text-sm text-muted-foreground">
                            <div className="flex items-center space-x-1">
                              <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
                              <span>{option.duration}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-accent" />
                              <span className="text-xs sm:text-sm">{option.availability}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
              
              {/* Trust Indicators */}
              <Card className="bg-accent/5 border-accent/20">
                <CardContent className="p-4 sm:p-6">
                  <h4 className="font-semibold text-foreground mb-3 sm:mb-4 flex items-center text-sm sm:text-base">
                    <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-accent mr-2" />
                    Why Book a Consultation?
                  </h4>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-xs sm:text-sm">
                      <div className="w-1.5 h-1.5 bg-accent rounded-full flex-shrink-0"></div>
                      <span className="text-foreground">Get expert advice tailored to your project</span>
                    </div>
                    <div className="flex items-center space-x-2 text-xs sm:text-sm">
                      <div className="w-1.5 h-1.5 bg-accent rounded-full flex-shrink-0"></div>
                      <span className="text-foreground">Understand timeline and budget estimates</span>
                    </div>
                    <div className="flex items-center space-x-2 text-xs sm:text-sm">
                      <div className="w-1.5 h-1.5 bg-accent rounded-full flex-shrink-0"></div>
                      <span className="text-foreground">Discuss technology solutions and approaches</span>
                    </div>
                    <div className="flex items-center space-x-2 text-xs sm:text-sm">
                      <div className="w-1.5 h-1.5 bg-accent rounded-full flex-shrink-0"></div>
                      <span className="text-foreground">No sales pressure - just honest consultation</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Calendly Booking Widget */}
            <div className="lg:sticky lg:top-8 mt-8 lg:mt-0">
              <CalendlyWidget
                variant="card"
                title="Book Your Meeting Now"
                description="Select a convenient time that works for your schedule. We'll send you a calendar invite with meeting details."
                buttonText="Choose Your Time Slot"
                className="max-w-lg mx-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Map Section */}
      <section className="py-16 sm:py-20 bg-background">
        <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3 sm:mb-4">Find Us Here</h2>
            <p className="text-muted-foreground text-sm sm:text-base">
              Located in Rajgarh, Jhansi, Uttar Pradesh
            </p>
          </div>
          
          <Card className="overflow-hidden shadow-lg mb-6 sm:mb-8">
            <div className="h-64 sm:h-80 lg:h-96 bg-muted relative">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d57654.64891622773!2d78.5168445!3d25.4484257!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397776d458ba7703%3A0x96e9cda55c3481ca!2sRajgarh%2C%20Uttar%20Pradesh%20284135!5e0!3m2!1sen!2sin!4v1703123456789!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0"
              ></iframe>
            </div>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {/* Contact Information */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-base sm:text-lg">
                  <Building className="h-4 w-4 sm:h-5 sm:w-5 text-accent" />
                  <span>Contact Information</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 sm:space-y-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start space-x-3 sm:space-x-4 group">
                    <div className="p-1.5 sm:p-2 bg-accent/10 rounded-lg flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                      <info.icon className="h-4 w-4 sm:h-5 sm:w-5 text-accent" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground text-sm sm:text-base">{info.title}</h3>
                      <p className="text-foreground text-xs sm:text-sm font-medium mb-1">{info.details}</p>
                      <p className="text-muted-foreground text-xs mb-2">{info.description}</p>
                      
                      {/* Action Buttons */}
                      {info.action === 'calendly' && (
                        <CalendlyWidget
                          variant="button"
                          buttonText="Book Now"
                          className="text-xs px-2 sm:px-3 py-1.5 mt-2 touch-manipulation"
                        />
                      )}
                      {info.action === 'email' && (
                        <Button variant="outline" size="sm" asChild className="text-xs mt-2 touch-manipulation">
                          <a href="mailto:contacts@nayriti.com">
                            <Mail className="w-3 h-3 mr-1" />
                            Send Email
                          </a>
                        </Button>
                      )}
                      {info.action === 'phone' && (
                        <Button variant="outline" size="sm" asChild className="text-xs mt-2 touch-manipulation">
                          <a href="tel:+91-9407541622">
                            <Phone className="w-3 h-3 mr-1" />
                            Call Now
                          </a>
                        </Button>
                      )}
                      {info.action === 'location' && (
                        <Button variant="outline" size="sm" asChild className="text-xs mt-2 touch-manipulation">
                          <a href="https://maps.google.com/maps?q=Rajgarh,+Uttar+Pradesh+284135,+India" target="_blank" rel="noopener noreferrer">
                            <Navigation className="w-3 h-3 mr-1" />
                            Get Directions
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Why Choose Us & Directions */}
            <div className="space-y-4 sm:space-y-6">
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-base sm:text-lg">
                    <Users className="h-4 w-4 sm:h-5 sm:w-5 text-accent" />
                    <span>Why Choose Us?</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 sm:space-y-4">
                  <div className="space-y-2 sm:space-y-3">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-accent rounded-full flex-shrink-0"></div>
                      <span className="text-xs sm:text-sm text-foreground">Free consultation</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-accent rounded-full flex-shrink-0"></div>
                      <span className="text-xs sm:text-sm text-foreground">24/7 customer support</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-accent rounded-full flex-shrink-0"></div>
                      <span className="text-xs sm:text-sm text-foreground">Experienced team</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-accent rounded-full flex-shrink-0"></div>
                      <span className="text-xs sm:text-sm text-foreground">Quality guarantee</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-accent rounded-full flex-shrink-0"></div>
                      <span className="text-xs sm:text-sm text-foreground">Competitive pricing</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-base sm:text-lg">
                    <Navigation className="h-4 w-4 sm:h-5 sm:w-5 text-accent" />
                    <span>Get Directions</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 sm:space-y-4">
                    <div>
                      <h4 className="font-medium text-foreground mb-2 text-sm sm:text-base">Our Address:</h4>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                        1286/v-2, Rajgarh<br />
                        Jhansi – 284135<br />
                        Uttar Pradesh, India
                      </p>
                    </div>
   
                    <a
                      href="https://maps.google.com/maps?q=Rajgarh,+Uttar+Pradesh+284135,+India"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-2 text-accent hover:text-accent/80 transition-colors touch-manipulation"
                    >
                      <MapPin className="h-3 w-3 sm:h-4 sm:w-4" />
                      <span className="text-xs sm:text-sm font-medium">Open in Google Maps</span>
                    </a>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-accent/5 via-primary/5 to-background">
        <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-responsive-2xl text-heading text-foreground mb-3 sm:mb-4">
              Ready to Start Your Project?
            </h2>
            <p className="text-responsive-lg text-muted-foreground text-readable mb-6 sm:mb-8 leading-relaxed">
              Whether you're looking to develop a new application, modernize your existing systems, or need IT consultancy, our team is here to help you succeed.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
              {/* Quick Contact Options */}
              <Card className="hover:shadow-md transition-all duration-300 touch-manipulation">
                <CardContent className="p-4 sm:p-6 text-center">
                  <Calendar className="w-6 h-6 sm:w-8 sm:h-8 text-accent mx-auto mb-2 sm:mb-3" />
                  <h3 className="font-semibold text-foreground mb-2 text-sm sm:text-base">Schedule Meeting</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4">Book a free consultation</p>
                  <CalendlyWidget
                    variant="button"
                    buttonText="Book Now"
                    className="w-full text-xs sm:text-sm py-2 sm:py-3"
                  />
                </CardContent>
              </Card>
              
              <Card className="hover:shadow-md transition-all duration-300 touch-manipulation">
                <CardContent className="p-4 sm:p-6 text-center">
                  <Phone className="w-6 h-6 sm:w-8 sm:h-8 text-accent mx-auto mb-2 sm:mb-3" />
                  <h3 className="font-semibold text-foreground mb-2 text-sm sm:text-base">Call Directly</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4">Immediate assistance</p>
                  <Button variant="outline" className="w-full text-xs sm:text-sm py-2 sm:py-3 touch-manipulation" asChild>
                    <a href="tel:+91-9407541622">Call Now</a>
                  </Button>
                </CardContent>
              </Card>
              
              <Card className="hover:shadow-md transition-all duration-300 touch-manipulation sm:col-span-2 md:col-span-1">
                <CardContent className="p-4 sm:p-6 text-center">
                  <Mail className="w-6 h-6 sm:w-8 sm:h-8 text-accent mx-auto mb-2 sm:mb-3" />
                  <h3 className="font-semibold text-foreground mb-2 text-sm sm:text-base">Send Email</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4">Detailed inquiries</p>
                  <Button variant="outline" className="w-full text-xs sm:text-sm py-2 sm:py-3 touch-manipulation" asChild>
                    <a href="mailto:contacts@nayriti.com">Send Email</a>
                  </Button>
                </CardContent>
              </Card>
            </div>
            
            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center gap-3 sm:gap-4 lg:gap-6 text-xs sm:text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-accent" />
                <span>Free consultation</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-accent" />
                <span>No commitment required</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-accent" />
                <span>Expert guidance</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-accent" />
                <span>Quick response</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;