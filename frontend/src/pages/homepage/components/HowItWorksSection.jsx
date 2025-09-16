import React from 'react';
import Icon from '../../../components/AppIcon';

const HowItWorksSection = () => {
  const steps = [
    {
      id: 1,
      title: "Profile Creation",
      description: "Build your professional profile with skill assessments, portfolio uploads, and career goal mapping",
      icon: "UserPlus",
      color: "from-blue-500 to-blue-600",
      features: ["Skill Verification", "Portfolio Integration", "Goal Setting"]
    },
    {
      id: 2,
      title: "Smart Matching",
      description: "Our AI-powered system matches you with opportunities that align with your skills and career aspirations",
      icon: "Zap",
      color: "from-purple-500 to-purple-600",
      features: ["AI-Powered", "Real-time Matching", "Preference Learning"]
    },
    {
      id: 3,
      title: "Career Growth",
      description: "Track your progress, earn digital badges, and build a strong professional network for future success",
      icon: "TrendingUp",
      color: "from-green-500 to-green-600",
      features: ["Progress Tracking", "Digital Badges", "Network Building"]
    }
  ];

  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4">
            How FRSHURE Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Your journey from student to professional in three simple steps
          </p>
        </div>

        <div className="relative">
          {/* Connection Lines - Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-200 via-purple-200 to-green-200 transform -translate-y-1/2 z-0"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 relative z-10">
            {steps?.map((step, index) => (
              <div key={step?.id} className="text-center group">
                {/* Step Number */}
                <div className="relative mb-6">
                  <div className={`w-20 h-20 mx-auto bg-gradient-to-br ${step?.color} rounded-full flex items-center justify-center shadow-brand-lg group-hover:scale-110 transition-transform duration-300`}>
                    <Icon name={step?.icon} size={32} className="text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-card border-2 border-background rounded-full flex items-center justify-center shadow-brand">
                    <span className="font-heading font-bold text-sm text-foreground">{step?.id}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <h3 className="font-heading font-semibold text-xl text-foreground">
                    {step?.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {step?.description}
                  </p>

                  {/* Features */}
                  <div className="space-y-2">
                    {step?.features?.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center justify-center space-x-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Arrow - Desktop */}
                {index < steps?.length - 1 && (
                  <div className="hidden lg:block absolute top-10 -right-6 text-muted-foreground/30">
                    <Icon name="ArrowRight" size={24} />
                  </div>
                )}

                {/* Arrow - Mobile */}
                {index < steps?.length - 1 && (
                  <div className="lg:hidden flex justify-center mt-8 text-muted-foreground/30">
                    <Icon name="ArrowDown" size={24} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <div className="inline-flex items-center space-x-2 bg-card border border-border rounded-lg px-6 py-3 shadow-brand">
            <Icon name="Clock" size={16} className="text-primary" />
            <span className="text-sm text-muted-foreground">
              Average time to first job: <span className="font-medium text-foreground">3 days</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;