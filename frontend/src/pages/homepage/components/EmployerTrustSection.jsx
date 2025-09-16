import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const EmployerTrustSection = () => {
  const trustedCompanies = [
    {
      name: "Tata Consultancy Services",
      logo: "https://logos-world.net/wp-content/uploads/2020/09/TCS-Logo.png",
      hiredCount: 245,
      category: "IT Services"
    },
    {
      name: "Flipkart",
      logo: "https://logos-world.net/wp-content/uploads/2020/11/Flipkart-Logo.png",
      hiredCount: 189,
      category: "E-commerce"
    },
    {
      name: "Zomato",
      logo: "https://logos-world.net/wp-content/uploads/2021/03/Zomato-Logo.png",
      hiredCount: 156,
      category: "Food Tech"
    },
    {
      name: "Paytm",
      logo: "https://logos-world.net/wp-content/uploads/2021/03/Paytm-Logo.png",
      hiredCount: 134,
      category: "Fintech"
    },
    {
      name: "Swiggy",
      logo: "https://logos-world.net/wp-content/uploads/2021/03/Swiggy-Logo.png",
      hiredCount: 123,
      category: "Food Delivery"
    },
    {
      name: "BYJU\'S",
      logo: "https://logos-world.net/wp-content/uploads/2021/02/Byjus-Logo.png",
      hiredCount: 98,
      category: "EdTech"
    }
  ];

  const hiringStats = [
    {
      label: "Active Employers",
      value: "2,500+",
      icon: "Building",
      growth: "+45%"
    },
    {
      label: "Jobs Posted Monthly",
      value: "8,900+",
      icon: "Briefcase",
      growth: "+32%"
    },
    {
      label: "Successful Hires",
      value: "15,600+",
      icon: "UserCheck",
      growth: "+28%"
    },
    {
      label: "Employer Satisfaction",
      value: "96%",
      icon: "ThumbsUp",
      growth: "+5%"
    }
  ];

  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4">
            Trusted by Leading Employers
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            India's top companies choose FRSHURE for reliable, skilled student talent
          </p>
        </div>

        {/* Company Logos Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-16">
          {trustedCompanies?.map((company, index) => (
            <div
              key={index}
              className="group bg-card border border-border rounded-lg p-6 hover:shadow-brand-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="text-center">
                <div className="h-12 flex items-center justify-center mb-3">
                  <Image
                    src={company?.logo}
                    alt={company?.name}
                    className="max-h-8 max-w-full object-contain opacity-70 group-hover:opacity-100 transition-opacity"
                  />
                </div>
                <div className="space-y-1">
                  <div className="text-xs text-muted-foreground">{company?.category}</div>
                  <div className="flex items-center justify-center space-x-1">
                    <Icon name="Users" size={12} className="text-primary" />
                    <span className="text-xs font-medium text-foreground">{company?.hiredCount} hired</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Hiring Statistics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {hiringStats?.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name={stat?.icon} size={24} className="text-primary" />
              </div>
              <div className="font-heading font-bold text-2xl text-foreground mb-1">
                {stat?.value}
              </div>
              <div className="text-sm text-muted-foreground mb-2">
                {stat?.label}
              </div>
              <div className="inline-flex items-center space-x-1 text-xs text-success">
                <Icon name="TrendingUp" size={12} />
                <span>{stat?.growth} this quarter</span>
              </div>
            </div>
          ))}
        </div>

        {/* Employer Testimonial */}
        <div className="bg-card border border-border rounded-2xl p-8 max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-4 gap-6 items-center">
            <div className="text-center lg:text-left">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-trust rounded-full flex items-center justify-center mx-auto lg:mx-0 mb-4">
                <span className="text-white font-heading font-bold text-xl">T</span>
              </div>
              <div className="font-medium text-foreground">Rajesh Gupta</div>
              <div className="text-sm text-muted-foreground">HR Director, TCS</div>
            </div>
            
            <div className="lg:col-span-3">
              <div className="flex items-center space-x-1 mb-3">
                {[...Array(5)]?.map((_, i) => (
                  <Icon key={i} name="Star" size={16} className="text-yellow-400 fill-current" />
                ))}
              </div>
              <blockquote className="text-lg text-foreground italic">
                "FRSHURE has revolutionized our campus hiring. The skill verification system ensures we get quality candidates, and the platform's analytics help us make better hiring decisions. It's become our go-to source for student talent."
              </blockquote>
            </div>
          </div>
        </div>

        {/* CTA for Employers */}
        <div className="text-center mt-12">
          <div className="inline-flex items-center space-x-4 bg-card border border-border rounded-lg px-6 py-4 shadow-brand">
            <Icon name="Building" size={20} className="text-primary" />
            <div className="text-left">
              <div className="font-medium text-foreground">Are you an employer?</div>
              <div className="text-sm text-muted-foreground">Join 2,500+ companies hiring on FRSHURE</div>
            </div>
            <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors">
              Post Jobs
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EmployerTrustSection;