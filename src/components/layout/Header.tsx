import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown, Phone, Mail, ChevronRight } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const services = [
  { name: "Income Tax Solutions", href: "/services/income-tax-solutions" },
  { name: "Income Tax Return Filing (Individual & Corporate)", href: "/services/income-tax-solutions" },
  { name: "NTN Registration", href: "/services/ntn-registration" },
  { name: "Handling Tax Notices & Assessments", href: "/services/tax-notices" },
  { name: "Tax Planning & Advisory", href: "/services/tax-planning" },

  { name: "Bookkeeping & Financial Reporting", href: "/services/bookkeeping-financial-reporting" },
  { name: "Day-to-Day Bookkeeping", href: "/services/bookkeeping" },
  { name: "Preparation of Financial Accounts", href: "/services/financial-accounts" },
  { name: "Ledger Maintenance and Reconciliation", href: "/services/ledger-maintenance" },
  { name: "Trial Balance and Financial Statements", href: "/services/financial-statements" },

  { name: "Company Incorporation & SECP", href: "/services/company-incorporation-secp" },
  { name: "Company Incorporation (Private Ltd, AOP, etc.)", href: "/services/company-incorporation" },
  { name: "AOP (Association of Persons) Registration", href: "/services/aop-registration" },
  { name: "Filing of SECP Annual Accounts", href: "/services/secp-annual-accounts" },
  { name: "Corporate Compliance Documentation", href: "/services/corporate-compliance" },

  { name: "Sales Tax & Provincial Services", href: "/services/sales-tax-provincial-services" },
  { name: "Sales Tax Registration (FBR)", href: "/services/sales-tax-registration" },
  { name: "SRB Registration (Sindh Revenue Board)", href: "/services/srb-registration" },
  { name: "Monthly Sales/Services Tax Return Filing", href: "/services/monthly-gst-filing" },
  { name: "Withholding and Input Adjustments", href: "/services/withholding-tax" },
];

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  // Close mobile menu when location changes
  useEffect(() => {
    setIsOpen(false);
    setExpandedSection(null);
  }, [location]);

  // Handle responsive breakpoint
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
      if (window.innerWidth >= 1024) {
        setIsOpen(false);
        setExpandedSection(null);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      {/* Top Bar - Hidden on very small screens */}
      <div className="hidden xs:block hero-gradient text-primary-foreground py-2">
        <div className="container px-4 flex justify-between items-center text-xs sm:text-sm gap-2 sm:gap-4">
          <div className="flex items-center gap-2 sm:gap-6">
            <a href="tel:+923001234567" className="flex items-center gap-1 sm:gap-2 hover:text-secondary transition-colors truncate">
              <Phone className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
              <span className="hidden sm:inline text-xs sm:text-sm">+92 300 1234567</span>
              <span className="sm:hidden text-xs">+92 300</span>
            </a>
            <a href="mailto:info@taxease.pk" className="flex items-center gap-1 sm:gap-2 hover:text-secondary transition-colors truncate">
              <Mail className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
              <span className="hidden sm:inline text-xs sm:text-sm">info@taxease.pk</span>
              <span className="sm:hidden text-xs">Email</span>
            </a>
          </div>
          <p className="hidden md:block text-xs sm:text-sm whitespace-nowrap">Trusted by 50,000+ Pakistanis</p>
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-md shadow-soft">
        <div className="container px-4">
          <div className="flex items-center justify-between h-16 sm:h-18 lg:h-20">
            {/* Logo - Responsive sizing */}
            <Link to="/" className="flex items-center gap-3 sm:gap-4 shrink-0">
              <img src="/logo filtered.png" alt="TaxEase" className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-lg object-cover" />
              {/* <span className="font-heading font-bold text-lg sm:text-2xl lg:text-3xl text-primary whitespace-nowrap">TaxEase</span> */}
            </Link>

            {/* Desktop Nav - Hidden on tablet and below */}
            <nav className="hidden lg:flex items-center gap-6 xl:gap-8 flex-1 mx-8 xl:mx-12">
              <Link
                to="/"
                className={`font-medium text-sm xl:text-base transition-colors hover:text-primary whitespace-nowrap ${
                  isActive("/") ? "text-primary" : "text-foreground"
                }`}
              >
                Home
              </Link>

              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-1 font-medium text-sm xl:text-base transition-colors hover:text-primary whitespace-nowrap">
                  Services <ChevronDown className="w-3 h-3 xl:w-4 xl:h-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56 xl:w-64">
                  {services.map((service) => (
                    <DropdownMenuItem key={service.href} asChild>
                      <Link to={service.href} className="text-sm cursor-pointer">
                        {service.name}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              <Link
                to="/tax-calculator"
                className={`font-medium text-sm xl:text-base transition-colors hover:text-primary whitespace-nowrap ${
                  isActive("/tax-calculator") ? "text-primary" : "text-foreground"
                }`}
              >
                Tax Calculator
              </Link>

              <Link
                to="/ntn-verification"
                className={`font-medium text-sm xl:text-base transition-colors hover:text-primary whitespace-nowrap ${
                  isActive("/ntn-verification") ? "text-primary" : "text-foreground"
                }`}
              >
                NTN
              </Link>

              <Link
                to="/about"
                className={`font-medium text-sm xl:text-base transition-colors hover:text-primary whitespace-nowrap ${
                  isActive("/about") ? "text-primary" : "text-foreground"
                }`}
              >
                About
              </Link>

              <Link
                to="/contact"
                className={`font-medium text-sm xl:text-base transition-colors hover:text-primary whitespace-nowrap ${
                  isActive("/contact") ? "text-primary" : "text-foreground"
                }`}
              >
                Contact
              </Link>
            </nav>

            {/* Desktop CTA Buttons */}
            <div className="hidden lg:flex items-center gap-2 xl:gap-4 shrink-0">
              <Button variant="outline" size="sm" asChild className="text-xs xl:text-sm">
                <Link to="/contact">Free Consultation</Link>
              </Button>
              <Button variant="hero" size="sm" asChild className="text-xs xl:text-sm">
                <Link to="/services/income-tax-solutions">File Taxes</Link>
              </Button>
            </div>

            {/* Mobile/Tablet Menu Button */}
            <button
              onClick={() => {
                setIsOpen(!isOpen);
                setExpandedSection(null);
              }}
              className="lg:hidden p-2 text-foreground hover:bg-accent rounded-lg transition-colors"
              aria-label="Toggle menu"
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile/Tablet Menu - Fully Responsive */}
        {isOpen && (
          <div className="lg:hidden border-t border-border bg-card">
            <nav className="container px-4 py-4 space-y-2 max-h-[70vh] overflow-y-auto">
              {/* Home Link */}
              <Link 
                to="/" 
                className="block px-4 py-3 rounded-lg font-medium text-sm hover:bg-accent transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Home
              </Link>

              {/* Services Section */}
              <div className="border-t border-border pt-2 mt-2">
                <button
                  onClick={() => setExpandedSection(expandedSection === "services" ? null : "services")}
                  className="w-full px-4 py-3 rounded-lg font-semibold text-sm text-primary flex items-center justify-between hover:bg-accent transition-colors"
                >
                  Services
                  <ChevronRight className={`w-4 h-4 transition-transform ${expandedSection === "services" ? "rotate-90" : ""}`} />
                </button>
                {expandedSection === "services" && (
                  <div className="pl-4 space-y-1">
                    {services.map((service) => (
                      <Link
                        key={service.href}
                        to={service.href}
                        className="block px-4 py-2.5 rounded-lg text-xs sm:text-sm text-muted-foreground hover:text-primary hover:bg-accent/50 transition-colors"
                        onClick={() => setIsOpen(false)}
                      >
                        {service.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Other Links */}
              <div className="border-t border-border pt-2 space-y-1">
                <Link 
                  to="/tax-calculator" 
                  className="block px-4 py-3 rounded-lg font-medium text-sm text-foreground hover:bg-accent transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  Tax Calculator
                </Link>
                <Link 
                  to="/ntn-verification" 
                  className="block px-4 py-3 rounded-lg font-medium text-sm text-foreground hover:bg-accent transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  NTN Verification
                </Link>
                <Link 
                  to="/about" 
                  className="block px-4 py-3 rounded-lg font-medium text-sm text-foreground hover:bg-accent transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  About Us
                </Link>
                <Link 
                  to="/contact" 
                  className="block px-4 py-3 rounded-lg font-medium text-sm text-foreground hover:bg-accent transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  Contact
                </Link>
              </div>

              {/* Mobile CTA Buttons */}
              <div className="border-t border-border pt-4 mt-2 space-y-2">
                <Button variant="outline" className="w-full text-xs sm:text-sm" asChild>
                  <Link to="/contact">Get Free Consultation</Link>
                </Button>
                <Button variant="hero" className="w-full text-xs sm:text-sm" asChild>
                  <Link to="/services/income-tax-solutions">File Taxes Now</Link>
                </Button>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
};
