import React from 'react';
import Icon from '../../../components/AppIcon';

const QuickStats = ({ stats }) => {
  const statItems = [
    {
      label: 'Active Applications',
      value: stats?.activeApplications,
      icon: 'FileText',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      label: 'Profile Views',
      value: stats?.profileViews,
      icon: 'Eye',
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      label: 'Skill Match Rate',
      value: `${stats?.skillMatchRate}%`,
      icon: 'Target',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    {
      label: 'Response Rate',
      value: `${stats?.responseRate}%`,
      icon: 'MessageSquare',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {statItems?.map((item, index) => (
        <div key={index} className="bg-card p-4 rounded-lg border border-border shadow-brand">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">{item?.label}</p>
              <p className="text-2xl font-bold text-foreground">{item?.value}</p>
            </div>
            <div className={`w-12 h-12 rounded-lg ${item?.bgColor} flex items-center justify-center`}>
              <Icon name={item?.icon} size={20} className={item?.color} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default QuickStats;