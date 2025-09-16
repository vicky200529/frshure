import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const JobCategoriesGrid = () => {
  const jobCategories = [
    {
      id: 1,
      title: "Content Writing",
      icon: "PenTool",
      jobCount: 342,
      avgRate: 450,
      growth: "+23%",
      color: "from-blue-500 to-blue-600"
    },
    {
      id: 2,
      title: "Web Development",
      icon: "Code",
      jobCount: 189,
      avgRate: 850,
      growth: "+31%",
      color: "from-green-500 to-green-600"
    },
    {
      id: 3,
      title: "Digital Marketing",
      icon: "Megaphone",
      jobCount: 267,
      avgRate: 520,
      growth: "+18%",
      color: "from-purple-500 to-purple-600"
    },
    {
      id: 4,
      title: "Graphic Design",
      icon: "Palette",
      jobCount: 156,
      avgRate: 380,
      growth: "+15%",
      color: "from-pink-500 to-pink-600"
    },
    {
      id: 5,
      title: "Data Entry",
      icon: "Database",
      jobCount: 423,
      avgRate: 280,
      growth: "+12%",
      color: "from-orange-500 to-orange-600"
    },
    {
      id: 6,
      title: "Virtual Assistant",
      icon: "Headphones",
      jobCount: 198,
      avgRate: 320,
      growth: "+27%",
      color: "from-teal-500 to-teal-600"
    }
  ];

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4">
            Trending Job Categories
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover opportunities across diverse fields with real-time job counts and competitive rates
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {jobCategories?.map((category) => (
            <Link
              key={category?.id}
              to="/job-discovery-engine"
              className="group relative overflow-hidden bg-card border border-border rounded-xl p-6 hover:shadow-brand-lg transition-all duration-300 hover:-translate-y-1"
            >
              {/* Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${category?.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
              
              {/* Icon */}
              <div className={`w-12 h-12 bg-gradient-to-br ${category?.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <Icon name={category?.icon} size={24} className="text-white" />
              </div>

              {/* Content */}
              <div className="relative z-10">
                <h3 className="font-heading font-semibold text-xl text-foreground mb-2 group-hover:text-primary transition-colors">
                  {category?.title}
                </h3>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Available Jobs</span>
                    <span className="font-medium text-foreground">{category?.jobCount}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Avg. Rate/Hour</span>
                    <span className="font-medium text-foreground">₹{category?.avgRate}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Growth</span>
                    <span className="font-medium text-success">{category?.growth}</span>
                  </div>
                </div>

                {/* Arrow Icon */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Icon name="ArrowUpRight" size={16} className="text-muted-foreground" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link to="/job-discovery-engine">
            <button className="inline-flex items-center space-x-2 text-primary hover:text-primary/80 font-medium transition-colors">
              <span>View All Categories</span>
              <Icon name="ArrowRight" size={16} />
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default JobCategoriesGrid;