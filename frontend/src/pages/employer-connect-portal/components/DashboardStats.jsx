import React from 'react';
import Icon from '../../../components/AppIcon';

const DashboardStats = () => {
  const stats = [
    {
      id: 1,
      title: "Active Job Postings",
      value: "12",
      change: "+3 this week",
      trend: "up",
      icon: "Briefcase",
      color: "text-primary"
    },
    {
      id: 2,
      title: "Total Applications",
      value: "247",
      change: "+18 today",
      trend: "up",
      icon: "Users",
      color: "text-accent"
    },
    {
      id: 3,
      title: "Interviews Scheduled",
      value: "8",
      change: "This week",
      trend: "neutral",
      icon: "Calendar",
      color: "text-secondary"
    },
    {
      id: 4,
      title: "Hired This Month",
      value: "15",
      change: "+5 from last month",
      trend: "up",
      icon: "UserCheck",
      color: "text-success"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats?.map((stat) => (
        <div key={stat?.id} className="bg-card border border-border rounded-lg p-6 shadow-brand hover:shadow-brand-lg transition-brand">
          <div className="flex items-center justify-between mb-4">
            <div className={`p-2 rounded-lg bg-muted ${stat?.color}`}>
              <Icon name={stat?.icon} size={20} />
            </div>
            {stat?.trend === 'up' && (
              <div className="flex items-center text-success text-sm">
                <Icon name="TrendingUp" size={16} />
              </div>
            )}
          </div>
          <div className="space-y-1">
            <h3 className="text-2xl font-heading font-bold text-foreground">{stat?.value}</h3>
            <p className="text-sm font-medium text-muted-foreground">{stat?.title}</p>
            <p className="text-xs text-text-secondary">{stat?.change}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DashboardStats;