import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const JobCard = ({ job, onSave, onApply, isSaved }) => {
  const getSkillMatchColor = (score) => {
    if (score >= 80) return 'text-success bg-success/10';
    if (score >= 60) return 'text-warning bg-warning/10';
    return 'text-error bg-error/10';
  };

  const formatDeadline = (date) => {
    const now = new Date();
    const deadline = new Date(date);
    const diffTime = deadline - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays <= 0) return 'Deadline passed';
    if (diffDays === 1) return '1 day left';
    return `${diffDays} days left`;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 hover:shadow-brand-lg transition-brand">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-lg overflow-hidden bg-muted">
            <Image
              src={job?.company?.logo}
              alt={job?.company?.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h3 className="font-heading font-semibold text-lg text-foreground">{job?.title}</h3>
            <p className="text-muted-foreground">{job?.company?.name}</p>
          </div>
        </div>
        <button
          onClick={() => onSave(job?.id)}
          className={`p-2 rounded-md transition-brand ${
            isSaved 
              ? 'text-primary bg-primary/10' :'text-muted-foreground hover:text-primary hover:bg-primary/10'
          }`}
        >
          <Icon name={isSaved ? "Bookmark" : "BookmarkPlus"} size={20} />
        </button>
      </div>
      {/* Job Details */}
      <div className="space-y-3 mb-4">
        <p className="text-foreground text-sm leading-relaxed">{job?.description}</p>
        
        <div className="flex flex-wrap gap-2">
          <div className="flex items-center space-x-1 text-xs text-muted-foreground">
            <Icon name="MapPin" size={14} />
            <span>{job?.location}</span>
          </div>
          <div className="flex items-center space-x-1 text-xs text-muted-foreground">
            <Icon name="Clock" size={14} />
            <span>{job?.workType}</span>
          </div>
          <div className="flex items-center space-x-1 text-xs text-muted-foreground">
            <Icon name="Calendar" size={14} />
            <span>{job?.duration}</span>
          </div>
        </div>

        {/* Compensation */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-lg font-semibold text-foreground">₹{job?.hourlyRate}/hr</span>
            {job?.totalEarnings && (
              <span className="text-sm text-muted-foreground">
                (Est. ₹{job?.totalEarnings} total)
              </span>
            )}
          </div>
          <div className="text-xs text-muted-foreground">
            {formatDeadline(job?.deadline)}
          </div>
        </div>
      </div>
      {/* Skills */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-foreground">Required Skills</span>
          <div className={`px-2 py-1 rounded-full text-xs font-medium ${getSkillMatchColor(job?.skillMatchScore)}`}>
            {job?.skillMatchScore}% match
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {job?.requiredSkills?.map((skill, index) => (
            <div
              key={index}
              className={`px-2 py-1 rounded-md text-xs ${
                skill?.hasSkill
                  ? 'bg-success/10 text-success border border-success/20' :'bg-muted text-muted-foreground border border-border'
              }`}
            >
              <div className="flex items-center space-x-1">
                <span>{skill?.name}</span>
                {skill?.hasSkill && <Icon name="Check" size={12} />}
                {!skill?.hasSkill && skill?.canLearn && (
                  <Icon name="BookOpen" size={12} className="text-primary" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Missing Skills Alert */}
      {job?.missingSkills && job?.missingSkills?.length > 0 && (
        <div className="bg-warning/10 border border-warning/20 rounded-md p-3 mb-4">
          <div className="flex items-start space-x-2">
            <Icon name="AlertTriangle" size={16} className="text-warning mt-0.5" />
            <div>
              <p className="text-sm font-medium text-warning">Missing Skills</p>
              <p className="text-xs text-muted-foreground mt-1">
                Consider learning: {job?.missingSkills?.join(', ')}
              </p>
              <button className="text-xs text-primary hover:underline mt-1">
                View learning resources →
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Learning Opportunity Badge */}
      {job?.hasLearningOpportunity && (
        <div className="bg-accent/10 border border-accent/20 rounded-md p-3 mb-4">
          <div className="flex items-center space-x-2">
            <Icon name="GraduationCap" size={16} className="text-accent" />
            <div>
              <p className="text-sm font-medium text-accent">Learning Opportunity</p>
              <p className="text-xs text-muted-foreground">
                This role offers mentorship and skill development
              </p>
            </div>
          </div>
        </div>
      )}
      {/* Actions */}
      <div className="flex space-x-3">
        <Button
          variant="outline"
          size="sm"
          fullWidth
          iconName="Eye"
          iconPosition="left"
        >
          View Details
        </Button>
        <Button
          variant="default"
          size="sm"
          fullWidth
          iconName="Send"
          iconPosition="left"
          onClick={() => onApply(job?.id)}
        >
          {job?.canQuickApply ? 'Quick Apply' : 'Apply Now'}
        </Button>
      </div>
    </div>
  );
};

export default JobCard;