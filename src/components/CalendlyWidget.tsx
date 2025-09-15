import React from 'react';
import { PopupButton } from 'react-calendly';
import { Card, CardContent } from '@/components/ui/card';
import { Calendar, Clock, Users, CheckCircle } from 'lucide-react';

interface CalendlyWidgetProps {
  url?: string;
  className?: string;
  variant?: 'button' | 'inline' | 'popup' | 'card';
  buttonText?: string;
  title?: string;
  description?: string;
}

const CalendlyWidget: React.FC<CalendlyWidgetProps> = ({
  url = 'https://calendly.com/nayrititechnologies/30min',
  className = '',
  variant = 'button',
  buttonText = 'Schedule a Meeting',
  title = 'Book a Free Consultation',
  description = 'Let\'s discuss your project requirements and how we can help bring your ideas to life.'
}) => {

  const features = [
    {
      icon: Clock,
      title: '30-Minute Session',
      description: 'Focused discussion on your project needs'
    },
    {
      icon: Users,
      title: 'Expert Consultation',
      description: 'Direct access to our technical experts'
    },
    {
      icon: CheckCircle,
      title: 'Free of Charge',
      description: 'No cost initial consultation'
    }
  ];

  if (variant === 'button') {
    return (
      <PopupButton
        url={url}
        rootElement={document.body}
        text={buttonText}
        className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-all duration-300 ease-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-gradient-primary text-primary-foreground hover:opacity-90 shadow-elegant hover:shadow-glow hover:scale-105 h-10 px-4 py-2 group touch-manipulation ${className}`}
      >
        <Calendar className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
        <span className="text-xs sm:text-sm">{buttonText}</span>
      </PopupButton>
    );
  }

  if (variant === 'inline') {
    return (
      <div className={`calendly-inline-widget ${className}`}>
        <div 
          className="calendly-inline-widget" 
          data-url={url}
          style={{ 
            minWidth: '100%', 
            width: '100%',
            height: 'clamp(500px, 70vh, 700px)' 
          }}
        ></div>
      </div>
    );
  }

  if (variant === 'card') {
    return (
      <Card className={`group hover:shadow-elegant transition-all duration-500 border-border hover:border-accent/50 bg-gradient-subtle ${className}`}>
        <CardContent className="p-4 sm:p-6 lg:p-8">
          <div className="text-center space-y-4 sm:space-y-6">
            {/* Header */}
            <div className="space-y-2 sm:space-y-3">
              <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 bg-gradient-primary rounded-xl sm:rounded-2xl mb-3 sm:mb-4">
                <Calendar className="w-6 h-6 sm:w-8 sm:h-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-foreground">{title}</h3>
              <p className="text-muted-foreground text-base sm:text-lg leading-relaxed max-w-sm sm:max-w-md mx-auto">
                {description}
              </p>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 gap-3 sm:gap-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3 sm:space-x-4 p-3 sm:p-4 bg-card/50 rounded-lg border border-border/50 hover:border-accent/30 transition-colors touch-manipulation">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                      <feature.icon className="w-4 h-4 sm:w-5 sm:h-5 text-accent" />
                    </div>
                  </div>
                  <div className="flex-1 text-left">
                    <h4 className="font-semibold text-foreground text-sm sm:text-base">{feature.title}</h4>
                    <p className="text-muted-foreground text-xs sm:text-sm leading-snug">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="pt-3 sm:pt-4">
              <PopupButton
                url={url}
                rootElement={document.body}
                text={buttonText}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm sm:text-base font-medium ring-offset-background transition-all duration-300 ease-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-gradient-primary text-primary-foreground hover:opacity-90 shadow-elegant hover:shadow-glow hover:scale-105 h-11 rounded-md px-8 w-full group touch-manipulation py-3 sm:py-4"
              >
                <Calendar className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                {buttonText}
              </PopupButton>
              <p className="text-xs sm:text-sm text-muted-foreground mt-2 text-center">
                Available Monday - Friday, 9 AM - 6 PM IST
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Default popup variant
  return (
    <div className={`space-y-3 sm:space-y-4 ${className}`}>
      <div className="text-center space-y-2">
        <h3 className="text-lg sm:text-xl font-bold text-foreground">{title}</h3>
        <p className="text-muted-foreground text-sm sm:text-base">{description}</p>
      </div>
      <PopupButton
        url={url}
        rootElement={document.body}
        text={buttonText}
        className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm sm:text-base font-medium ring-offset-background transition-all duration-300 ease-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-gradient-primary text-primary-foreground hover:opacity-90 shadow-elegant hover:shadow-glow hover:scale-105 h-11 rounded-md px-8 w-full group touch-manipulation py-3 sm:py-4"
      >
        <Calendar className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
        {buttonText}
      </PopupButton>
    </div>
  );
};

export default CalendlyWidget;