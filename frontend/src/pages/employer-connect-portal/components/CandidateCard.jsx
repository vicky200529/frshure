import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const CandidateCard = ({ candidate }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const getCompatibilityColor = (score) => {
    if (score >= 90) return 'text-success';
    if (score >= 75) return 'text-accent';
    if (score >= 60) return 'text-warning';
    return 'text-destructive';
  };

  const getAvailabilityBadge = (availability) => {
    const colors = {
      'Immediate': 'bg-success text-success-foreground',
      'Within 2 weeks': 'bg-accent text-accent-foreground',
      'Within 1 month': 'bg-warning text-warning-foreground',
      'Flexible': 'bg-primary text-primary-foreground'
    };
    return colors?.[availability] || 'bg-muted text-muted-foreground';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-brand hover:shadow-brand-lg transition-brand">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-4">
          <Image
            src={candidate?.avatar}
            alt={candidate?.name}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div>
            <h3 className="font-heading font-semibold text-foreground">{candidate?.name}</h3>
            <p className="text-sm text-muted-foreground">{candidate?.title}</p>
            <div className="flex items-center space-x-2 mt-1">
              <Icon name="MapPin" size={14} className="text-muted-foreground" />
              <span className="text-sm text-muted-foreground">{candidate?.location}</span>
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className={`text-2xl font-bold ${getCompatibilityColor(candidate?.compatibility)}`}>
            {candidate?.compatibility}%
          </div>
          <p className="text-xs text-muted-foreground">Match Score</p>
        </div>
      </div>
      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
        <div className="text-center">
          <div className="flex items-center justify-center mb-1">
            <Icon name="Star" size={16} className="text-warning fill-current" />
            <span className="ml-1 font-semibold text-foreground">{candidate?.rating}</span>
          </div>
          <p className="text-xs text-muted-foreground">Rating</p>
        </div>
        <div className="text-center">
          <div className="font-semibold text-foreground">{candidate?.projectsCompleted}</div>
          <p className="text-xs text-muted-foreground">Projects</p>
        </div>
        <div className="text-center">
          <div className="font-semibold text-foreground">{candidate?.responseTime}</div>
          <p className="text-xs text-muted-foreground">Response</p>
        </div>
        <div className="text-center">
          <div className="font-semibold text-foreground">₹{candidate?.hourlyRate}</div>
          <p className="text-xs text-muted-foreground">Per Hour</p>
        </div>
      </div>
      {/* Skills */}
      <div className="mb-4">
        <div className="flex flex-wrap gap-2">
          {candidate?.skills?.slice(0, isExpanded ? candidate?.skills?.length : 4)?.map((skill, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full"
            >
              {skill}
            </span>
          ))}
          {candidate?.skills?.length > 4 && !isExpanded && (
            <button
              onClick={() => setIsExpanded(true)}
              className="px-2 py-1 text-xs text-primary hover:bg-primary/10 rounded-full transition-brand"
            >
              +{candidate?.skills?.length - 4} more
            </button>
          )}
        </div>
      </div>
      {/* Availability */}
      <div className="mb-4">
        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getAvailabilityBadge(candidate?.availability)}`}>
          <Icon name="Clock" size={12} className="mr-1" />
          {candidate?.availability}
        </span>
      </div>
      {/* Expanded Details */}
      {isExpanded && (
        <div className="border-t border-border pt-4 mb-4 space-y-3">
          <div>
            <h4 className="text-sm font-medium text-foreground mb-2">Recent Work</h4>
            <p className="text-sm text-muted-foreground">{candidate?.recentWork}</p>
          </div>
          <div>
            <h4 className="text-sm font-medium text-foreground mb-2">Education</h4>
            <p className="text-sm text-muted-foreground">{candidate?.education}</p>
          </div>
          <div>
            <h4 className="text-sm font-medium text-foreground mb-2">Languages</h4>
            <div className="flex flex-wrap gap-2">
              {candidate?.languages?.map((lang, index) => (
                <span key={index} className="text-sm text-muted-foreground bg-muted px-2 py-1 rounded">
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
      {/* Actions */}
      <div className="flex items-center justify-between pt-4 border-t border-border">
        <div className="flex space-x-2">
          <Button variant="outline" size="sm" onClick={() => setIsExpanded(!isExpanded)}>
            <Icon name={isExpanded ? "ChevronUp" : "ChevronDown"} size={16} />
            {isExpanded ? "Less" : "More"}
          </Button>
          <Button variant="ghost" size="sm">
            <Icon name="MessageCircle" size={16} />
            Message
          </Button>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" size="sm">
            <Icon name="Calendar" size={16} />
            Schedule
          </Button>
          <Button variant="default" size="sm">
            <Icon name="UserPlus" size={16} />
            Hire
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CandidateCard;