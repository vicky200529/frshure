import React from 'react';
import Icon from '../../../components/AppIcon';

const GrowthTimeline = ({ milestones }) => {
  const getIconForType = (type) => {
    const icons = {
      'job_completed': 'CheckCircle',
      'skill_earned': 'Award',
      'earnings_milestone': 'TrendingUp',
      'profile_update': 'User',
      'achievement': 'Star'
    };
    return icons?.[type] || 'Circle';
  };

  const getColorForType = (type) => {
    const colors = {
      'job_completed': 'text-green-600 bg-green-50',
      'skill_earned': 'text-blue-600 bg-blue-50',
      'earnings_milestone': 'text-orange-600 bg-orange-50',
      'profile_update': 'text-purple-600 bg-purple-50',
      'achievement': 'text-yellow-600 bg-yellow-50'
    };
    return colors?.[type] || 'text-gray-600 bg-gray-50';
  };

  return (
    <div className="bg-card rounded-xl border border-border shadow-brand">
      <div className="p-6 border-b border-border">
        <h2 className="text-xl font-heading font-bold text-foreground mb-1">Your Growth Story</h2>
        <p className="text-muted-foreground text-sm">Celebrating your professional journey</p>
      </div>
      <div className="p-6">
        <div className="space-y-4">
          {milestones?.map((milestone, index) => (
            <div key={milestone?.id} className="flex items-start space-x-4">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${getColorForType(milestone?.type)}`}>
                <Icon 
                  name={getIconForType(milestone?.type)} 
                  size={18} 
                />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-semibold text-foreground">{milestone?.title}</h3>
                  <span className="text-xs text-muted-foreground flex-shrink-0 ml-2">
                    {milestone?.date}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-2">{milestone?.description}</p>
                
                {milestone?.reward && (
                  <div className="flex items-center space-x-2">
                    <div className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-md font-medium">
                      +{milestone?.reward}
                    </div>
                    {milestone?.badge && (
                      <div className="flex items-center text-xs text-muted-foreground">
                        <Icon name="Award" size={12} className="mr-1" />
                        {milestone?.badge}
                      </div>
                    )}
                  </div>
                )}
              </div>
              
              {index < milestones?.length - 1 && (
                <div className="absolute left-[29px] mt-10 w-0.5 h-4 bg-border" />
              )}
            </div>
          ))}
        </div>
        
        <div className="pt-4 border-t border-border mt-6">
          <button className="w-full py-2 text-primary hover:text-primary/80 text-sm font-medium transition-brand">
            View Complete Timeline
          </button>
        </div>
      </div>
    </div>
  );
};

export default GrowthTimeline;