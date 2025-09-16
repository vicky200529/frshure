import React, { useState, useEffect } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const TestimonialsCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Priya Sharma",
      university: "IIT Delhi",
      course: "Computer Science",
      achievement: "Earned ₹45,000 in first semester",
      testimonial: `FRSHURE transformed my college experience. Within a week of joining, I landed my first freelance project. The platform's skill verification gave employers confidence in my abilities, and now I'm financially independent while studying.`,
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      universityLogo: "https://upload.wikimedia.org/wikipedia/en/f/fd/Indian_Institute_of_Technology_Delhi_Logo.svg"
    },
    {
      id: 2,
      name: "Arjun Patel",
      university: "Delhi University",
      course: "Business Administration",
      achievement: "Landed full-time role at startup",
      testimonial: `The smart matching system is incredible. It connected me with opportunities I never would have found otherwise. The employer feedback system helped me improve continuously, leading to a full-time offer before graduation.`,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      universityLogo: "https://www.du.ac.in/du/uploads/old-du-logo.png"
    },
    {
      id: 3,
      name: "Sneha Reddy",
      university: "IIT Bombay",
      course: "Design",
      achievement: "Built portfolio worth ₹2.5L",
      testimonial: `FRSHURE's growth analytics showed me exactly which skills were in demand. I focused my learning accordingly and built a portfolio that landed me high-paying design projects. The platform is a game-changer for students.`,
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      universityLogo: "https://upload.wikimedia.org/wikipedia/en/1/1d/Indian_Institute_of_Technology_Bombay_Logo.svg"
    },
    {
      id: 4,
      name: "Rahul Kumar",
      university: "Jamia Millia Islamia",
      course: "Mass Communication",
      achievement: "Completed 50+ projects",
      testimonial: `The community aspect of FRSHURE is amazing. I've connected with peers, learned from their experiences, and even collaborated on projects. It's not just a job platform, it's a career development ecosystem.`,
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      universityLogo: "https://www.jmi.ac.in/upload/logo/jmi_logo.png"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === testimonials?.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(timer);
  }, [testimonials?.length]);

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  const goToPrevious = () => {
    setCurrentIndex(currentIndex === 0 ? testimonials?.length - 1 : currentIndex - 1);
  };

  const goToNext = () => {
    setCurrentIndex(currentIndex === testimonials?.length - 1 ? 0 : currentIndex + 1);
  };

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4">
            Student Success Stories
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real students, real achievements, real career transformations
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Main Testimonial */}
          <div className="bg-card border border-border rounded-2xl p-8 lg:p-12 shadow-brand-lg">
            <div className="grid lg:grid-cols-3 gap-8 items-center">
              {/* Student Info */}
              <div className="text-center lg:text-left">
                <div className="relative inline-block mb-4">
                  <Image
                    src={testimonials?.[currentIndex]?.avatar}
                    alt={testimonials?.[currentIndex]?.name}
                    className="w-24 h-24 rounded-full object-cover mx-auto lg:mx-0"
                  />
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-success rounded-full border-4 border-card flex items-center justify-center">
                    <Icon name="Check" size={12} className="text-white" />
                  </div>
                </div>
                
                <h3 className="font-heading font-semibold text-xl text-foreground mb-1">
                  {testimonials?.[currentIndex]?.name}
                </h3>
                <p className="text-muted-foreground mb-2">
                  {testimonials?.[currentIndex]?.course}
                </p>
                <div className="flex items-center justify-center lg:justify-start space-x-2 mb-3">
                  <Image
                    src={testimonials?.[currentIndex]?.universityLogo}
                    alt={testimonials?.[currentIndex]?.university}
                    className="w-6 h-6 object-contain"
                  />
                  <span className="text-sm text-muted-foreground">
                    {testimonials?.[currentIndex]?.university}
                  </span>
                </div>
                
                {/* Achievement Badge */}
                <div className="inline-flex items-center space-x-2 bg-success/10 text-success px-3 py-1 rounded-full text-sm font-medium">
                  <Icon name="Trophy" size={14} />
                  <span>{testimonials?.[currentIndex]?.achievement}</span>
                </div>
              </div>

              {/* Testimonial Content */}
              <div className="lg:col-span-2">
                {/* Rating */}
                <div className="flex items-center justify-center lg:justify-start space-x-1 mb-4">
                  {[...Array(testimonials?.[currentIndex]?.rating)]?.map((_, i) => (
                    <Icon key={i} name="Star" size={16} className="text-yellow-400 fill-current" />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-lg text-foreground leading-relaxed mb-6 italic">
                  "{testimonials?.[currentIndex]?.testimonial}"
                </blockquote>

                {/* Quote Icon */}
                <div className="flex justify-center lg:justify-start">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Icon name="Quote" size={20} className="text-primary" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={goToPrevious}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-card border border-border rounded-full flex items-center justify-center shadow-brand hover:shadow-brand-lg transition-all duration-300 hover:scale-110"
          >
            <Icon name="ChevronLeft" size={20} className="text-muted-foreground" />
          </button>
          
          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-card border border-border rounded-full flex items-center justify-center shadow-brand hover:shadow-brand-lg transition-all duration-300 hover:scale-110"
          >
            <Icon name="ChevronRight" size={20} className="text-muted-foreground" />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2 mt-8">
            {testimonials?.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex 
                    ? 'bg-primary scale-125' :'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-16 max-w-3xl mx-auto">
          <div className="text-center">
            <div className="font-heading font-bold text-2xl text-foreground">98%</div>
            <div className="text-sm text-muted-foreground">Success Rate</div>
          </div>
          <div className="text-center">
            <div className="font-heading font-bold text-2xl text-foreground">₹2.8L</div>
            <div className="text-sm text-muted-foreground">Avg. Annual Earnings</div>
          </div>
          <div className="text-center">
            <div className="font-heading font-bold text-2xl text-foreground">15K+</div>
            <div className="text-sm text-muted-foreground">Students Placed</div>
          </div>
          <div className="text-center">
            <div className="font-heading font-bold text-2xl text-foreground">4.9/5</div>
            <div className="text-sm text-muted-foreground">Platform Rating</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsCarousel;