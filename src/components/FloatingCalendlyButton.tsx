import React, { useState, useEffect } from 'react';
import { Calendar, X } from 'lucide-react';
import { PopupButton } from 'react-calendly';

const FloatingCalendlyButton: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 3000); // Show after 3 seconds

    return () => clearTimeout(timer);
  }, []);

  const handleToggle = () => {
    setIsMinimized(!isMinimized);
  };

  const handleClose = () => {
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 sm:bottom-6 right-4 sm:right-6 z-50">
      {!isMinimized ? (
        // Expanded Card
        <div className="bg-card border border-border rounded-xl sm:rounded-2xl shadow-elegant p-4 sm:p-6 max-w-xs sm:max-w-sm animate-fade-in">
          <div className="flex items-center justify-between mb-3 sm:mb-4">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                <Calendar className="w-3 h-3 sm:w-4 sm:h-4 text-primary-foreground" />
              </div>
              <span className="font-semibold text-foreground text-xs sm:text-sm">Book a Meeting</span>
            </div>
            <div className="flex items-center space-x-1">
              <button
                onClick={handleToggle}
                className="p-1 sm:p-1.5 hover:bg-accent/10 rounded-lg transition-colors touch-manipulation"
                aria-label="Minimize"
              >
                <X className="w-3 h-3 sm:w-4 sm:h-4 text-muted-foreground" />
              </button>
              {/* <button
                onClick={handleClose}
                className="p-1 sm:p-1.5 hover:bg-accent/10 rounded-lg transition-colors touch-manipulation"
                aria-label="Close"
              >
                <X className="w-3 h-3 sm:w-4 sm:h-4 text-muted-foreground" />
              </button> */}
            </div>
          </div>
          
          <p className="text-muted-foreground text-xs sm:text-sm mb-3 sm:mb-4">
            Ready to start your project? Schedule a free 30-minute consultation.
          </p>
          
          <PopupButton
            url="https://calendly.com/nayrititechnologies/30min"
            rootElement={document.body}
            text="Schedule Now"
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-xs sm:text-sm font-medium ring-offset-background transition-all duration-300 ease-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-gradient-primary text-primary-foreground hover:opacity-90 shadow-elegant hover:shadow-glow hover:scale-105 h-9 px-4 w-full touch-manipulation py-2 sm:py-3"
          />
          
          <p className="text-xs text-muted-foreground mt-2 text-center">
            100% Free • No commitment required
          </p>
        </div>
      ) : (
        // Minimized Button
        <button
          onClick={handleToggle}
          className="bg-gradient-primary text-primary-foreground p-3 sm:p-4 rounded-full shadow-glow hover:shadow-elegant transition-all duration-300 hover:scale-110 group touch-manipulation"
          aria-label="Open booking widget"
        >
          <Calendar className="w-5 h-5 sm:w-6 sm:h-6 group-hover:animate-pulse" />
          <div className="absolute -top-0.5 sm:-top-1 -right-0.5 sm:-right-1 w-2.5 h-2.5 sm:w-3 sm:h-3 bg-accent rounded-full animate-pulse"></div>
        </button>
      )}
    </div>
  );
};

export default FloatingCalendlyButton;