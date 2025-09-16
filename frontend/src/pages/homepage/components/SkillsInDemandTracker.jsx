import React from 'react';
import Icon from '../../../components/AppIcon';

const SkillsInDemandTracker = () => {
  const trendingSkills = [
    {
      id: 1,
      skill: "React Development",
      category: "Frontend",
      growth: 45,
      jobs: 234,
      avgSalary: 850,
      icon: "Code",
      color: "from-blue-500 to-blue-600"
    },
    {
      id: 2,
      skill: "Content Writing",
      category: "Marketing",
      growth: 38,
      jobs: 456,
      avgSalary: 420,
      icon: "PenTool",
      color: "from-green-500 to-green-600"
    },
    {
      id: 3,
      skill: "Digital Marketing",
      category: "Marketing",
      growth: 35,
      jobs: 312,
      avgSalary: 520,
      icon: "Megaphone",
      color: "from-purple-500 to-purple-600"
    },
    {
      id: 4,
      skill: "UI/UX Design",
      category: "Design",
      growth: 32,
      jobs: 189,
      avgSalary: 680,
      icon: "Palette",
      color: "from-pink-500 to-pink-600"
    },
    {
      id: 5,
      skill: "Data Analysis",
      category: "Analytics",
      growth: 29,
      jobs: 167,
      avgSalary: 750,
      icon: "BarChart3",
      color: "from-orange-500 to-orange-600"
    },
    {
      id: 6,
      skill: "Social Media Management",
      category: "Marketing",
      growth: 26,
      jobs: 298,
      avgSalary: 380,
      icon: "Share2",
      color: "from-teal-500 to-teal-600"
    }
  ];

  const getGrowthColor = (growth) => {
    if (growth >= 40) return 'text-green-600';
    if (growth >= 30) return 'text-blue-600';
    if (growth >= 20) return 'text-orange-600';
    return 'text-gray-600';
  };

  const getGrowthBg = (growth) => {
    if (growth >= 40) return 'bg-green-100';
    if (growth >= 30) return 'bg-blue-100';
    if (growth >= 20) return 'bg-orange-100';
    return 'bg-gray-100';
  };

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4">
            Skills in High Demand
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Stay ahead of the curve with real-time skill demand tracking and growth insights
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {trendingSkills?.map((skill) => (
            <div
              key={skill?.id}
              className="bg-card border border-border rounded-xl p-6 hover:shadow-brand-lg transition-all duration-300 hover:-translate-y-1 group"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 bg-gradient-to-br ${skill?.color} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <Icon name={skill?.icon} size={20} className="text-white" />
                </div>
                <div className={`px-2 py-1 ${getGrowthBg(skill?.growth)} rounded-full`}>
                  <div className={`flex items-center space-x-1 ${getGrowthColor(skill?.growth)}`}>
                    <Icon name="TrendingUp" size={12} />
                    <span className="text-xs font-medium">+{skill?.growth}%</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="space-y-3">
                <div>
                  <h3 className="font-heading font-semibold text-lg text-foreground group-hover:text-primary transition-colors">
                    {skill?.skill}
                  </h3>
                  <p className="text-sm text-muted-foreground">{skill?.category}</p>
                </div>

                {/* Stats */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Available Jobs</span>
                    <span className="font-medium text-foreground">{skill?.jobs}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Avg. Rate/Hour</span>
                    <span className="font-medium text-foreground">₹{skill?.avgSalary}</span>
                  </div>
                </div>

                {/* Growth Bar */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Demand Growth</span>
                    <span className={`text-xs font-medium ${getGrowthColor(skill?.growth)}`}>
                      {skill?.growth}%
                    </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className={`h-2 rounded-full bg-gradient-to-r ${skill?.color} transition-all duration-1000 ease-out`}
                      style={{ width: `${skill?.growth}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Market Insights */}
        <div className="bg-gradient-to-r from-primary/5 to-trust/5 border border-primary/20 rounded-2xl p-8">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="font-heading font-bold text-2xl text-foreground mb-4">
                Market Insights & Predictions
              </h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center mt-0.5">
                    <Icon name="TrendingUp" size={12} className="text-primary" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">Tech Skills Leading Growth</div>
                    <div className="text-sm text-muted-foreground">Frontend development and data analysis showing 40%+ growth</div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-success/10 rounded-full flex items-center justify-center mt-0.5">
                    <Icon name="Target" size={12} className="text-success" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">High Demand Categories</div>
                    <div className="text-sm text-muted-foreground">Marketing and design skills remain consistently in demand</div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-warning/10 rounded-full flex items-center justify-center mt-0.5">
                    <Icon name="Clock" size={12} className="text-warning" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">Future Outlook</div>
                    <div className="text-sm text-muted-foreground">AI and automation skills expected to surge by 60% next quarter</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card border border-border rounded-lg p-4 text-center">
                <div className="font-heading font-bold text-2xl text-foreground">₹2.8L</div>
                <div className="text-sm text-muted-foreground">Avg. Annual Skill Premium</div>
              </div>
              <div className="bg-card border border-border rounded-lg p-4 text-center">
                <div className="font-heading font-bold text-2xl text-foreground">72%</div>
                <div className="text-sm text-muted-foreground">Skill Match Success Rate</div>
              </div>
              <div className="bg-card border border-border rounded-lg p-4 text-center">
                <div className="font-heading font-bold text-2xl text-foreground">15</div>
                <div className="text-sm text-muted-foreground">Days Avg. Skill Development</div>
              </div>
              <div className="bg-card border border-border rounded-lg p-4 text-center">
                <div className="font-heading font-bold text-2xl text-foreground">3.2x</div>
                <div className="text-sm text-muted-foreground">Earning Potential Increase</div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <div className="inline-flex items-center space-x-4 bg-card border border-border rounded-lg px-6 py-4 shadow-brand">
            <Icon name="BookOpen" size={20} className="text-primary" />
            <div className="text-left">
              <div className="font-medium text-foreground">Want to develop in-demand skills?</div>
              <div className="text-sm text-muted-foreground">Get personalized learning recommendations</div>
            </div>
            <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors">
              Explore Skills
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsInDemandTracker;