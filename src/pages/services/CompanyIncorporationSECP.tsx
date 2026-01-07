import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ArrowRight, Phone, Clock, Shield, Star, Briefcase } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { CTASection } from "@/components/home/CTASection";
import { StructuredData } from "@/components/StructuredData";

const CompanyIncorporationSECP = () => {
  return (
    <Layout>
      <Helmet>
        <title>Company Incorporation & SECP Compliance - TaxEase Pakistan</title>
        <meta 
          name="description" 
          content="Professional company incorporation services including private limited company registration, AOP formation, and complete SECP compliance documentation for Pakistani businesses."
        />
        <meta name="keywords" content="company incorporation Pakistan, SECP registration, private limited company, AOP registration, corporate compliance, business registration" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://taxease.pk/services/company-incorporation-secp" />
      </Helmet>
      <StructuredData 
        type="service"
        pageTitle="Company Incorporation & SECP Compliance - TaxEase Pakistan"
        pageDescription="Professional company incorporation, SECP registration, AOP formation, and complete corporate compliance services."
        pageUrl="https://taxease.pk/services/company-incorporation-secp"
        serviceName="Company Incorporation & SECP Compliance"
      />

      {/* Hero Section */}
      <section className="hero-gradient py-20">
        <div className="container">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-2 rounded-full bg-primary-foreground/10 text-primary-foreground text-sm font-medium mb-6">
              OUR SERVICES
            </span>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary-foreground mb-6">
              Company Incorporation & SECP Compliance
            </h1>
            <p className="text-xl text-primary-foreground/90 mb-4">
              Complete Business Registration, Company Formation & Corporate Compliance
            </p>
            <p className="text-lg text-primary-foreground/70 mb-8">
              Professional company incorporation services including private limited company registration, AOP formation, and complete SECP compliance documentation.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button variant="hero" size="lg" asChild>
                <Link to="/contact">Get Started</Link>
              </Button>
              <Button variant="heroOutline" size="lg" asChild>
                <a href="tel:+923001234567">
                  <Phone className="w-4 h-4" /> Call for Quote
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Service Details */}
      <section className="py-20">
        <div className="container">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-heading font-bold text-foreground mb-6">
                About Company Incorporation & SECP Compliance
              </h2>
              <p className="text-muted-foreground mb-8 leading-relaxed text-lg">
                Starting a formal business structure in Pakistan requires proper registration with SECP and other regulatory bodies. TaxEase provides end-to-end company incorporation services for private limited companies, associations of persons (AOPs), partnerships, and sole proprietorships. We handle all documentation, regulatory filings, and compliance requirements. Our team ensures your business is properly registered and compliant with all SECP requirements, enabling you to access formal banking, government contracts, and investment opportunities.
              </p>

              {/* What's Included */}
              <h3 className="text-xl font-heading font-bold text-foreground mb-6">
                What's Included
              </h3>
              <ul className="grid sm:grid-cols-2 gap-4 mb-12">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-foreground">Private limited company incorporation with SECP</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-foreground">AOP (Association of Persons) registration</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-foreground">Complete MOA and AOA preparation</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-foreground">CNIC verification and director documentation</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-foreground">SECP annual accounts filing support</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-foreground">Corporate governance and compliance documentation</span>
                </li>
              </ul>

              {/* Sub-Services */}
              <h3 className="text-xl font-heading font-bold text-foreground mb-6">
                Our Company Incorporation Services
              </h3>
              <div className="space-y-4 mb-12">
                <div className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors">
                  <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary"></span>
                    Company Incorporation (Private Ltd, AOP, etc.)
                  </h4>
                  <p className="text-muted-foreground text-sm">Complete registration of private limited companies and AOPs with SECP and all regulatory authorities.</p>
                </div>
                <div className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors">
                  <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary"></span>
                    AOP (Association of Persons) Registration
                  </h4>
                  <p className="text-muted-foreground text-sm">Professional AOP registration for partnerships and professional associations.</p>
                </div>
                <div className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors">
                  <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary"></span>
                    Filing of SECP Annual Accounts
                  </h4>
                  <p className="text-muted-foreground text-sm">Annual accounts preparation and filing with SECP for compliance and governance.</p>
                </div>
                <div className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors">
                  <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary"></span>
                    Corporate Compliance Documentation
                  </h4>
                  <p className="text-muted-foreground text-sm">Complete corporate governance documentation including MOA, AOA, board resolutions, and policies.</p>
                </div>
              </div>

              {/* Our Process */}
              <h3 className="text-xl font-heading font-bold text-foreground mb-6">
                Our Company Incorporation Process
              </h3>
              <div className="grid sm:grid-cols-2 gap-6 mb-12">
                <div className="bg-card rounded-xl p-6 shadow-soft border border-border">
                  <div className="w-10 h-10 rounded-full hero-gradient flex items-center justify-center mb-4">
                    <span className="text-primary-foreground font-bold">1</span>
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">Consultation & Planning</h4>
                  <p className="text-sm text-muted-foreground">Advise on best business structure for your needs and objectives.</p>
                </div>
                <div className="bg-card rounded-xl p-6 shadow-soft border border-border">
                  <div className="w-10 h-10 rounded-full hero-gradient flex items-center justify-center mb-4">
                    <span className="text-primary-foreground font-bold">2</span>
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">Name Reservation</h4>
                  <p className="text-sm text-muted-foreground">Check availability and reserve your company name with SECP.</p>
                </div>
                <div className="bg-card rounded-xl p-6 shadow-soft border border-border">
                  <div className="w-10 h-10 rounded-full hero-gradient flex items-center justify-center mb-4">
                    <span className="text-primary-foreground font-bold">3</span>
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">Document Preparation</h4>
                  <p className="text-sm text-muted-foreground">Prepare MOA, AOA, and all required regulatory documents.</p>
                </div>
                <div className="bg-card rounded-xl p-6 shadow-soft border border-border">
                  <div className="w-10 h-10 rounded-full hero-gradient flex items-center justify-center mb-4">
                    <span className="text-primary-foreground font-bold">4</span>
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">SECP Registration</h4>
                  <p className="text-sm text-muted-foreground">Complete SECP registration and obtain Certificate of Incorporation.</p>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div>
              <div className="bg-accent rounded-2xl p-8 sticky top-24">
                <h3 className="text-xl font-heading font-bold text-foreground mb-6">
                  Service Details
                </h3>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Star className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Starting Price</p>
                      <p className="font-semibold text-foreground">PKR 35,000</p>
                    </div>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Clock className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Turnaround Time</p>
                      <p className="font-semibold text-foreground">10-15 Business Days</p>
                    </div>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Shield className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Guarantee</p>
                      <p className="font-semibold text-foreground">100% Legal Compliance</p>
                    </div>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Briefcase className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Support</p>
                      <p className="font-semibold text-foreground">Post-Registration Guidance</p>
                    </div>
                  </li>
                </ul>
                <div className="space-y-4">
                  <Button variant="default" className="w-full" asChild>
                    <Link to="/contact">
                      Get Started <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                  <Button variant="outline" className="w-full" asChild>
                    <a href="https://wa.me/923001234567">WhatsApp Us</a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </Layout>
  );
};

export default CompanyIncorporationSECP;
