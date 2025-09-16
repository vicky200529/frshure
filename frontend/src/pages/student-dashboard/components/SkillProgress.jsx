import React from 'react';
import Icon from '../../../components/AppIcon';

const SkillProgress = ({ skills }) => {
  const getProgressColor = (progress) => {
    if (progress >= 80) return 'bg-green-500';
    if (progress >= 60) return 'bg-orange-500';
    return 'bg-blue-500';
  };

  const getBadgeIcon = (category) => {
    const icons = {
      'Technical': 'Code',
      'Design': 'Palette',
      'Marketing': 'TrendingUp',
      'Communication': 'MessageCircle',
      'Leadership': 'Users'
    };
    return icons?.[category] || 'Award';
  };

  return (
    <div className="bg-card rounded-xl border border-border shadow-brand">
      <div className="p-6 border-b border-border">
        <h2 className="text-xl font-heading font-bold text-foreground mb-1">Skill Development</h2>
        <p className="text-muted-foreground text-sm">Track your progress and unlock new opportunities</p>
      </div>
      <div className="p-6 space-y-4">
        {skills?.map((skill) => (
          <div key={skill?.id} className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className={`w-10 h-10 rounded-lg bg-${skill?.color}-50 flex items-center justify-center`}>
                  <Icon 
                    name={getBadgeIcon(skill?.category)} 
                    size={18} 
                    className={`text-${skill?.color}-600`} 
                  />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{skill?.name}</h3>
                  <p className="text-sm text-muted-foreground">{skill?.category}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-foreground">{skill?.progress}%</p>
                <p className="text-xs text-muted-foreground">Level {skill?.level}</p>
              </div>
            </div>
            
            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className={`h-2 rounded-full transition-all duration-500 ${getProgressColor(skill?.progress)}`}
                style={{ width: `${skill?.progress}%` }}
              />
            </div>
            
            {skill?.nextMilestone && (
              <div className="flex items-center text-xs text-muted-foreground">
                <Icon name="Target" size={12} className="mr-1" />
                Next: {skill?.nextMilestone}
              </div>
            )}
          </div>
        ))}
        
        <div className="pt-4 border-t border-border">
          <button className="w-full py-2 text-primary hover:text-primary/80 text-sm font-medium transition-brand">
            Take Skill Assessment
          </button>
        </div>
      </div>
    </div>
  );
};

export default SkillProgress;