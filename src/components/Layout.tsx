import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import CalendlyWidget from "@/components/CalendlyWidget";
import FloatingCalendlyButton from "@/components/FloatingCalendlyButton";
import {
  Menu,
  X,
  Phone,
  Mail,
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
} from "lucide-react";

const Layout = ({ children }: { children: React.ReactNode }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Careers", href: "/careers" },
    { name: "Contact", href: "/contact" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/95 backdrop-blur-md supports-[backdrop-filter]:bg-background/60 shadow-sm">
        <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="flex h-16 sm:h-18 md:h-20 items-center justify-between">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center space-x-2 sm:space-x-3 group"
            >
              <img
                src="/uploads/NAYRITI LOGO 1.png"
                alt="Nayriti Technologies"
                className="h-8 sm:h-10 md:h-12 w-auto transition-transform duration-300 group-hover:scale-105"
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`px-3 lg:px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 hover:bg-accent/10 hover:text-accent ${
                    isActive(item.href)
                      ? "text-accent bg-accent/10 shadow-sm border border-accent/20"
                      : "text-foreground hover:scale-105"
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* Contact Info & CTA */}
            <div className="hidden xl:flex items-center space-x-3">
              <ThemeToggle />
              <CalendlyWidget
                variant="button"
                buttonText="Book Meeting"
                className="text-sm px-3 py-2"
              />
            </div>

            {/* Medium Screen CTA */}
            <div className="hidden lg:flex xl:hidden items-center space-x-2">
              <ThemeToggle />
              <CalendlyWidget
                variant="button"
                buttonText="Book"
                className="text-sm px-3 py-2"
              />
            </div>

            {/* Mobile and Tablet menu button */}
            <div className="lg:hidden flex items-center space-x-2">
              <div className="hidden md:block lg:hidden">
                <ThemeToggle />
              </div>
              <div className="md:hidden">
                <ThemeToggle />
              </div>
              <button
                className="p-2 rounded-lg hover:bg-accent/10 transition-colors duration-300 touch-manipulation"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              >
                {isMenuOpen ? (
                  <X className="h-5 w-5 sm:h-6 sm:w-6 text-foreground" />
                ) : (
                  <Menu className="h-5 w-5 sm:h-6 sm:w-6 text-foreground" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile and Tablet Navigation */}
          {isMenuOpen && (
            <div className="lg:hidden">
              <div className="px-3 sm:px-4 pt-3 pb-4 space-y-2 border-t border-border/50 bg-gradient-subtle">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`block px-4 py-3 rounded-lg text-base sm:text-lg font-medium transition-all duration-300 touch-manipulation ${
                      isActive(item.href)
                        ? "text-accent bg-accent/10 shadow-sm border border-accent/20"
                        : "text-foreground hover:text-accent hover:bg-accent/5"
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
                <div className="px-4 py-4 mt-4 border-t border-border/50 space-y-4">
                  <div className="flex items-center space-x-3 text-sm sm:text-base">
                    <div className="p-2 bg-accent/10 rounded-full">
                      <Phone className="h-4 w-4 text-accent" />
                    </div>
                    <span className="font-medium text-foreground">
                      +91-9407541622
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <CalendlyWidget
                      variant="button"
                      buttonText="Book Meeting"
                      className="w-full touch-manipulation"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main>{children}</main>

      {/* Footer */}
      <footer className="bg-background/95 border-t border-border/50 relative overflow-hidden">
        <div className="absolute inset-0 bg-accent/5"></div>
        <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-12 sm:py-16 relative">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {/* Company Info */}
            <div className="col-span-1 sm:col-span-2 lg:col-span-2">
              <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-3 mb-6">
                <img
                  src="/uploads/NAYRITI LOGO 1.png"
                  alt="Nayriti Technologies"
                  className="h-12 sm:h-14 w-auto"
                />
              </div>
              <p className="text-muted-foreground mb-6 leading-relaxed text-base sm:text-lg">
                Leading Software and IT Development consultancy dedicated to
                empowering businesses with robust digital solutions and
                cutting-edge technology.
              </p>
              <div className="space-y-3">
                <div className="flex items-center space-x-3 group hover:scale-105 transition-transform duration-300">
                  <div className="p-2 bg-accent/10 rounded-lg">
                    <Mail className="h-4 w-4" />
                  </div>
                  <a
                    href="mailto:contacts@nayriti.com"
                    className="font-medium text-sm sm:text-base text-foreground hover:text-accent transition-colors"
                  >
                    contacts@nayriti.com
                  </a>
                </div>
                <div className="flex items-center space-x-3 group hover:scale-105 transition-transform duration-300">
                  <div className="p-2 bg-accent/10 rounded-lg">
                    <Phone className="h-4 w-4" />
                  </div>
                  <a
                    href="tel:+919407541622"
                    className="font-medium text-sm sm:text-base text-foreground hover:text-accent transition-colors"
                  >
                    +91-9407541622
                  </a>
                </div>

                {/* Social Media Links */}
                <div className="pt-4">
                  <h4 className="text-sm font-semibold text-foreground mb-3">
                    Follow Us
                  </h4>
                  <div className="flex space-x-3">
                    <a
                      href="https://www.facebook.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-accent/10 rounded-lg hover:bg-accent/20 transition-all duration-300 hover:scale-110"
                    >
                      <Facebook className="h-4 w-4" />
                    </a>
                    <a
                      href="https://www.instagram.com/invites/contact/?igsh=q7s94wcoq4re&utm_content=z59rb40"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-accent/10 rounded-lg hover:bg-accent/20 transition-all duration-300 hover:scale-110"
                    >
                      <Instagram className="h-4 w-4" />
                    </a>
                    <a
                      href="https://www.linkedin.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-accent/10 rounded-lg hover:bg-accent/20 transition-all duration-300 hover:scale-110"
                    >
                      <Linkedin className="h-4 w-4" />
                    </a>
                    <a
                      href="https://x.com/nayriti?s=11"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-accent/10 rounded-lg hover:bg-accent/20 transition-all duration-300 hover:scale-110"
                    >
                      <Twitter className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="mt-8 sm:mt-0">
              <h3 className="font-semibold mb-4 sm:mb-6 text-lg sm:text-xl text-foreground">
                Quick Links
              </h3>
              <ul className="space-y-2 sm:space-y-3">
                {navigation.map((item) => (
                  <li key={item.name}>
                    <Link
                      to={item.href}
                      className="text-muted-foreground hover:text-foreground transition-all duration-300 hover:translate-x-1 inline-block text-sm sm:text-base"
                    >
                      → {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="mt-8 sm:mt-0">
              <h3 className="font-semibold mb-4 sm:mb-6 text-lg sm:text-xl text-foreground">
                Our Services
              </h3>
              <ul className="space-y-2 sm:space-y-3 text-muted-foreground">
                <li className="hover:text-foreground transition-colors duration-300 cursor-pointer text-sm sm:text-base">
                  → Website Development
                </li>
                <li className="hover:text-foreground transition-colors duration-300 cursor-pointer text-sm sm:text-base">
                  → Software Development
                </li>
                <li className="hover:text-foreground transition-colors duration-300 cursor-pointer text-sm sm:text-base">
                  → ERP Solutions
                </li>
                <li className="hover:text-foreground transition-colors duration-300 cursor-pointer text-sm sm:text-base">
                  → Database Management
                </li>
                <li className="hover:text-foreground transition-colors duration-300 cursor-pointer text-sm sm:text-base">
                  → Business Intelligence
                </li>
                <li className="hover:text-foreground transition-colors duration-300 cursor-pointer text-sm sm:text-base">
                  → IT Consultancy
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border/20 mt-8 sm:mt-12 pt-6 sm:pt-8 text-center">
            <p className="text-muted-foreground text-base sm:text-lg">
              © {new Date().getFullYear()} Nayriti Technologies Private Limited.
              All rights reserved.
            </p>
            {/* <p className="text-muted-foreground/70 text-xs sm:text-sm mt-2">
              Crafted with ❤️ in India | Building the Future, One Solution at a Time
            </p> */}
          </div>
        </div>
      </footer>

      {/* Floating Calendly Button */}
      <FloatingCalendlyButton />
    </div>
  );
};

export default Layout;
