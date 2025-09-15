import React from 'react';
import CalendlyWidget from './CalendlyWidget';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Calendar, 
  Clock, 
  Users, 
  CheckCircle, 
  ArrowRight,
  MessageSquare,
  Target,
  Lightbulb 
} from 'lucide-react';

const CalendlySection: React.FC = () => {
  const benefits = [
    {
      icon: Target,
      title: 'Project Strategy',
      description: 'Define clear objectives and technical requirements for your project'
    },
    {
      icon: Lightbulb,
      title: 'Solution Design',
      description: 'Get expert recommendations on technology stack and architecture'
    },
    {
      icon: MessageSquare,
      title: 'Q&A Session',
      description: 'Ask questions and get detailed answers about our services'
    }
  ];

  const timeSlots = [
    'Morning: 9:00 AM - 12:00 PM IST',
    'Afternoon: 1:00 PM - 5:00 PM IST', 
    'Evening: 5:00 PM - 7:00 PM IST'
  ];

  return (
    <section className="py-16 sm:py-20 bg-gradient-subtle relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 sm:top-20 left-10 sm:left-20 w-16 h-16 sm:w-32 sm:h-32 bg-accent/10 rounded-full blur-2xl sm:blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 sm:bottom-20 right-10 sm:right-20 w-20 h-20 sm:w-40 sm:h-40 bg-primary/10 rounded-full blur-2xl sm:blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8 relative">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12 sm:mb-16 space-y-3 sm:space-y-4">
            <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 bg-gradient-primary rounded-xl sm:rounded-2xl mb-3 sm:mb-4">
              <Calendar className="w-6 h-6 sm:w-8 sm:h-8 text-primary-foreground" />
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground">
              Ready to Start Your Project?
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Book a free 30-minute consultation with our experts. Let's discuss your requirements 
              and explore how we can bring your vision to life.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-start">
            {/* Left Column - Information */}
            <div className="space-y-6 sm:space-y-8">
              {/* What to Expect */}
              <Card className="border-border hover:border-accent/50 transition-colors duration-300 touch-manipulation">
                <CardContent className="p-4 sm:p-6">
                  <h3 className="text-lg sm:text-xl font-bold text-foreground mb-4 sm:mb-6 flex items-center">
                    <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-accent" />
                    What to Expect in Our Call
                  </h3>
                  <div className="space-y-3 sm:space-y-4">
                    {benefits.map((benefit, index) => (
                      <div key={index} className="flex items-start space-x-3 sm:space-x-4 group">
                        <div className="flex-shrink-0 mt-1">
                          <div className="w-7 h-7 sm:w-8 sm:h-8 bg-accent/10 rounded-lg flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                            <benefit.icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-accent" />
                          </div>
                        </div>
                        <div>
                          <h4 className="font-semibold text-foreground text-xs sm:text-sm mb-1">{benefit.title}</h4>
                          <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">{benefit.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Available Times */}
              <Card className="border-border hover:border-accent/50 transition-colors duration-300 touch-manipulation">
                <CardContent className="p-4 sm:p-6">
                  <h3 className="text-lg sm:text-xl font-bold text-foreground mb-4 sm:mb-6 flex items-center">
                    <Clock className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-accent" />
                    Available Time Slots
                  </h3>
                  <div className="space-y-2 sm:space-y-3">
                    {timeSlots.map((slot, index) => (
                      <div key={index} className="flex items-center space-x-2 sm:space-x-3 p-2 sm:p-3 bg-accent/5 rounded-lg border border-accent/10">
                        <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-accent flex-shrink-0" />
                        <span className="text-foreground text-xs sm:text-sm font-medium">{slot}</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground mt-3 sm:mt-4">
                    All times are in Indian Standard Time (IST). We're also flexible for different time zones.
                  </p>
                </CardContent>
              </Card>

              {/* Quick Contact Alternative */}
              <Card className="border-border bg-gradient-primary/5 hover:border-accent/50 transition-colors duration-300 touch-manipulation">
                <CardContent className="p-4 sm:p-6">
                  <h3 className="text-base sm:text-lg font-bold text-foreground mb-2 sm:mb-3">
                    Prefer to Talk Right Now?
                  </h3>
                  <p className="text-muted-foreground text-xs sm:text-sm mb-3 sm:mb-4">
                    Have an urgent requirement? Give us a call or send a message.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                    <Button variant="outline" size="sm" asChild className="flex-1 text-xs sm:text-sm touch-manipulation">
                      <a href="tel:+919407541622">
                        📞 Call: +91-9407541622
                      </a>
                    </Button>
                    <Button variant="outline" size="sm" asChild className="flex-1 text-xs sm:text-sm touch-manipulation">
                      <a href="mailto:contacts@nayriti.com">
                        ✉️ Email Us
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Calendly Widget */}
            <div className="lg:sticky lg:top-8 mt-8 lg:mt-0">
              <CalendlyWidget
                variant="card"
                title="Schedule Your Free Consultation"
                description="Choose a convenient time for a detailed discussion about your project requirements."
                buttonText="Book 30-Min Meeting"
                className="max-w-md mx-auto"
              />
              
              {/* Trust Indicators */}
              <div className="mt-4 sm:mt-6 text-center space-y-2">
                <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-3 lg:gap-4 text-xs sm:text-sm text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-accent" />
                    <span>No commitment required</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-accent" />
                    <span>100% Free consultation</span>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">
                  Join 100+ businesses who have transformed their digital presence with us
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CalendlySection;