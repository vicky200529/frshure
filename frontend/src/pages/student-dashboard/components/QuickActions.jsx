import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuickActions = ({ availabilityStatus, onUpdateAvailability }) => {
  const actions = [
    {
      title: 'Find New Jobs',
      description: 'Discover opportunities that match your skills',
      icon: 'Search',
      color: 'text-blue-600 bg-blue-50',
      link: '/job-discovery-engine',
      primary: true
    },
    {
      title: 'Update Profile',
      description: 'Keep your information current',
      icon: 'User',
      color: 'text-green-600 bg-green-50',
      link: '/profile-builder'
    },
    {
      title: 'Skill Assessment',
      description: 'Test and improve your abilities',
      icon: 'Target',
      color: 'text-orange-600 bg-orange-50',
      action: 'assessment'
    },
    {
      title: 'View Analytics',
      description: 'Track your career progress',
      icon: 'TrendingUp',
      color: 'text-purple-600 bg-purple-50',
      link: '/growth-analytics-hub'
    }
  ];

  return (
    <div className="bg-card rounded-xl border border-border shadow-brand">
      <div className="p-6 border-b border-border">
        <h2 className="text-xl font-heading font-bold text-foreground mb-1">Quick Actions</h2>
        <p className="text-muted-foreground text-sm">Fast track your career growth</p>
      </div>
      <div className="p-6 space-y-4">
        {/* Availability Status */}
        <div className="p-4 bg-muted rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${availabilityStatus === 'available' ? 'bg-green-500' : 'bg-orange-500'}`} />
              <span className="font-medium text-foreground">
                {availabilityStatus === 'available' ? 'Available for Work' : 'Limited Availability'}
              </span>
            </div>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={onUpdateAvailability}
            >
              Update
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">
            {availabilityStatus === 'available' ?'You\'re visible to employers and receiving job matches' :'Update your availability to receive more opportunities'
            }
          </p>
        </div>
        
        {/* Action Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {actions?.map((action, index) => (
            <div key={index}>
              {action?.link ? (
                <Link 
                  to={action?.link}
                  className="block p-4 border border-border rounded-lg hover:shadow-brand transition-brand group"
                >
                  <div className="flex items-start space-x-3">
                    <div className={`w-10 h-10 rounded-lg ${action?.color} flex items-center justify-center flex-shrink-0`}>
                      <Icon name={action?.icon} size={18} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-foreground group-hover:text-primary transition-brand">
                        {action?.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {action?.description}
                      </p>
                    </div>
                  </div>
                </Link>
              ) : (
                <button 
                  className="w-full p-4 border border-border rounded-lg hover:shadow-brand transition-brand group text-left"
                  onClick={() => console.log(`Action: ${action?.action}`)}
                >
                  <div className="flex items-start space-x-3">
                    <div className={`w-10 h-10 rounded-lg ${action?.color} flex items-center justify-center flex-shrink-0`}>
                      <Icon name={action?.icon} size={18} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-foreground group-hover:text-primary transition-brand">
                        {action?.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {action?.description}
                      </p>
                    </div>
                  </div>
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuickActions;