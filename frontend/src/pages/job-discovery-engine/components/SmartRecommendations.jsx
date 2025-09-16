import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SmartRecommendations = ({ recommendations, onApplyRecommendation }) => {
  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-brand">
      <div className="flex items-center space-x-2 mb-4">
        <Icon name="Sparkles" size={20} className="text-primary" />
        <h3 className="font-heading font-semibold text-lg text-foreground">Smart Recommendations</h3>
      </div>
      <div className="space-y-4">
        {recommendations?.map((rec, index) => (
          <div key={index} className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-brand">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h4 className="font-medium text-foreground">{rec?.title}</h4>
                <p className="text-sm text-muted-foreground">{rec?.company}</p>
              </div>
              <div className="text-xs text-primary font-medium">
                {rec?.matchScore}% match
              </div>
            </div>

            <div className="flex items-center space-x-4 text-xs text-muted-foreground mb-3">
              <div className="flex items-center space-x-1">
                <Icon name="MapPin" size={12} />
                <span>{rec?.location}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Icon name="IndianRupee" size={12} />
                <span>₹{rec?.hourlyRate}/hr</span>
              </div>
            </div>

            <div className="mb-3">
              <p className="text-xs text-muted-foreground mb-2">Why recommended:</p>
              <div className="flex flex-wrap gap-1">
                {rec?.reasons?.map((reason, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full"
                  >
                    {reason}
                  </span>
                ))}
              </div>
            </div>

            <Button
              variant="outline"
              size="xs"
              fullWidth
              onClick={() => onApplyRecommendation(rec?.id)}
            >
              View Job
            </Button>
          </div>
        ))}
      </div>
      <div className="mt-6 pt-4 border-t border-border">
        <div className="bg-muted/50 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <Icon name="Lightbulb" size={16} className="text-warning mt-0.5" />
            <div>
              <p className="text-sm font-medium text-foreground">Improve Your Matches</p>
              <p className="text-xs text-muted-foreground mt-1">
                Complete your profile and add more skills to get better recommendations
              </p>
              <Button variant="link" size="xs" className="p-0 h-auto mt-2">
                Update Profile →
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SmartRecommendations;