import React from 'react';
import { Link } from 'react-router-dom';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const HeroSection = () => {
  const platformStats = [
    { label: "Jobs Completed Today", value: "247", icon: "CheckCircle" },
    { label: "Students Hired This Week", value: "1,834", icon: "Users" },
    { label: "Skills Gained", value: "12,456", icon: "TrendingUp" }
  ];

  return (
    <section className="bg-gradient-to-br from-background via-slate-50 to-blue-50 pt-20 lg:pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Side - Hero Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl text-foreground leading-tight">
                Your potential meets{' '}
                <span className="text-transparent bg-gradient-to-r from-primary to-trust bg-clip-text">
                  opportunity
                </span>
              </h1>
              <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-lg">
                Join India's smartest career platform where students build professional futures through verified opportunities and data-driven growth.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/profile-builder">
                <Button variant="default" size="lg" className="w-full sm:w-auto">
                  Start Your Career Journey
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                See Success Stories
              </Button>
            </div>

            {/* Platform Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8">
              {platformStats?.map((stat, index) => (
                <div key={index} className="text-center sm:text-left">
                  <div className="flex items-center justify-center sm:justify-start space-x-2 mb-2">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                      <Icon name={stat?.icon} size={16} className="text-primary" />
                    </div>
                  </div>
                  <div className="font-heading font-bold text-2xl text-foreground">{stat?.value}</div>
                  <div className="text-sm text-muted-foreground">{stat?.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Hero Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl shadow-brand-lg">
              <Image
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=700&fit=crop&crop=face"
                alt="Confident Indian student in professional attire"
                className="w-full h-[500px] lg:h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              
              {/* Floating Achievement Card */}
              <div className="absolute bottom-6 left-6 right-6 bg-card/95 backdrop-blur-sm border border-border rounded-lg p-4 shadow-brand">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-success/10 rounded-full flex items-center justify-center">
                    <Icon name="Trophy" size={20} className="text-success" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">Rajesh Kumar</div>
                    <div className="text-sm text-muted-foreground">Earned ₹45,000 in first semester</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-secondary/20 rounded-full blur-xl"></div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-primary/20 rounded-full blur-xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;