import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const ProfilePreview = ({ data, onUpdate, onComplete, onBack }) => {
  const [optimizationTips, setOptimizationTips] = useState([
    {
      id: 1,
      type: 'improvement',
      title: 'Add 2 more skills to reach 85% profile strength',
      description: 'Consider adding skills like "Communication" or "Time Management"',
      action: 'Add Skills'
    },
    {
      id: 2,
      type: 'success',
      title: 'Great! Your profile photo looks professional',
      description: 'Professional photos get 40% more employer views',
      action: null
    },
    {
      id: 3,
      type: 'warning',
      title: 'Consider taking skill assessments',
      description: 'Verified skills increase job match rate by 60%',
      action: 'Take Assessments'
    }
  ]);

  const [viewMode, setViewMode] = useState('employer'); // 'employer' or 'student'

  const calculateProfileStrength = () => {
    let strength = 0;
    const maxStrength = 100;
    
    // Personal Info (20 points)
    if (data?.firstName && data?.lastName && data?.email && data?.phone) strength += 10;
    if (data?.profilePhoto) strength += 5;
    if (data?.headline && data?.bio) strength += 5;
    
    // Education (15 points)
    if (data?.education && data?.education?.length > 0) strength += 15;
    
    // Skills (25 points)
    if (data?.skills && data?.skills?.length >= 3) strength += 10;
    if (data?.skills && data?.skills?.length >= 5) strength += 5;
    if (data?.assessmentResults && Object.keys(data?.assessmentResults)?.length > 0) strength += 10;
    
    // Experience (20 points)
    if (data?.experience && data?.experience?.length > 0) strength += 20;
    
    // Availability (10 points)
    if (data?.availability && data?.availability?.workType) strength += 10;
    
    // Career Goals (10 points)
    if (data?.aspirations && data?.aspirations?.longTermVision) strength += 10;
    
    return Math.min(strength, maxStrength);
  };

  const profileStrength = calculateProfileStrength();

  const getStrengthColor = (strength) => {
    if (strength >= 80) return 'text-green-600';
    if (strength >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getStrengthBg = (strength) => {
    if (strength >= 80) return 'bg-green-600';
    if (strength >= 60) return 'bg-yellow-600';
    return 'bg-red-600';
  };

  const formatSkills = (skills, skillLevels) => {
    if (!skills || skills?.length === 0) return [];
    return skills?.map(skill => ({
      ...skill,
      level: skillLevels?.[skill?.value] || 'beginner'
    }));
  };

  const formatExperience = (experience) => {
    if (!experience || experience?.length === 0) return [];
    return experience?.map(exp => ({
      ...exp,
      duration: calculateDuration(exp?.startDate, exp?.endDate, exp?.isCurrentRole)
    }));
  };

  const calculateDuration = (startDate, endDate, isCurrent) => {
    if (!startDate) return '';
    const start = new Date(startDate);
    const end = isCurrent ? new Date() : new Date(endDate);
    const months = (end?.getFullYear() - start?.getFullYear()) * 12 + (end?.getMonth() - start?.getMonth());
    
    if (months < 1) return '< 1 month';
    if (months < 12) return `${months} month${months > 1 ? 's' : ''}`;
    
    const years = Math.floor(months / 12);
    const remainingMonths = months % 12;
    
    if (remainingMonths === 0) return `${years} year${years > 1 ? 's' : ''}`;
    return `${years} year${years > 1 ? 's' : ''} ${remainingMonths} month${remainingMonths > 1 ? 's' : ''}`;
  };

  const formattedSkills = formatSkills(data?.skills, data?.skillLevels);
  const formattedExperience = formatExperience(data?.experience);

  return (
    <div className="space-y-6">
      {/* Profile Strength Card */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Icon name="Target" size={20} className="text-primary" />
            <h2 className="font-heading text-xl font-semibold">Profile Preview</h2>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-center">
              <div className={`text-2xl font-bold ${getStrengthColor(profileStrength)}`}>
                {profileStrength}%
              </div>
              <div className="text-xs text-muted-foreground">Complete</div>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant={viewMode === 'employer' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('employer')}
              >
                Employer View
              </Button>
              <Button
                variant={viewMode === 'student' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('student')}
              >
                Student View
              </Button>
            </div>
          </div>
        </div>
        
        <div className="w-full bg-muted rounded-full h-2 mb-4">
          <div 
            className={`${getStrengthBg(profileStrength)} rounded-full h-2 transition-all duration-300`}
            style={{ width: `${profileStrength}%` }}
          ></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {optimizationTips?.map((tip) => (
            <div key={tip?.id} className={`border rounded-lg p-3 ${
              tip?.type === 'success' ? 'border-green-200 bg-green-50' :
              tip?.type === 'warning'? 'border-yellow-200 bg-yellow-50' : 'border-blue-200 bg-blue-50'
            }`}>
              <div className="flex items-start space-x-2">
                <Icon 
                  name={tip?.type === 'success' ? 'CheckCircle' : tip?.type === 'warning' ? 'AlertTriangle' : 'Info'} 
                  size={16} 
                  className={
                    tip?.type === 'success' ? 'text-green-600' :
                    tip?.type === 'warning'? 'text-yellow-600' : 'text-blue-600'
                  }
                />
                <div className="flex-1">
                  <h3 className="text-sm font-medium">{tip?.title}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{tip?.description}</p>
                  {tip?.action && (
                    <Button variant="ghost" size="xs" className="mt-2 p-0 h-auto">
                      {tip?.action}
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Profile Preview */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-heading text-lg font-semibold">
            How Your Profile Appears to {viewMode === 'employer' ? 'Employers' : 'You'}
          </h3>
          <div className="flex items-center space-x-2">
            <Icon name="Eye" size={16} className="text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Live Preview</span>
          </div>
        </div>

        {/* Profile Header */}
        <div className="flex flex-col md:flex-row md:items-start space-y-4 md:space-y-0 md:space-x-6 mb-6">
          <div className="flex-shrink-0">
            <div className="w-24 h-24 rounded-full overflow-hidden bg-muted border-2 border-border">
              {data?.profilePhoto ? (
                <Image 
                  src={data?.profilePhoto} 
                  alt="Profile" 
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Icon name="User" size={32} className="text-muted-foreground" />
                </div>
              )}
            </div>
          </div>
          
          <div className="flex-1">
            <h1 className="font-heading text-2xl font-bold text-foreground mb-1">
              {data?.firstName} {data?.lastName}
            </h1>
            <p className="text-lg text-primary font-medium mb-2">{data?.headline}</p>
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-3">
              <div className="flex items-center space-x-1">
                <Icon name="MapPin" size={14} />
                <span>{data?.location}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Icon name="Mail" size={14} />
                <span>{data?.email}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Icon name="Phone" size={14} />
                <span>{data?.phone}</span>
              </div>
            </div>
            {data?.bio && (
              <p className="text-muted-foreground">{data?.bio}</p>
            )}
          </div>
          
          <div className="flex flex-col space-y-2">
            <div className="flex items-center space-x-2">
              <Icon name="Shield" size={16} className="text-green-600" />
              <span className="text-sm text-green-600 font-medium">Verified Profile</span>
            </div>
            <div className="text-right">
              <div className="text-sm text-muted-foreground">Profile Strength</div>
              <div className={`text-lg font-bold ${getStrengthColor(profileStrength)}`}>
                {profileStrength}%
              </div>
            </div>
          </div>
        </div>

        {/* Skills Section */}
        {formattedSkills?.length > 0 && (
          <div className="mb-6">
            <h3 className="font-medium text-foreground mb-3 flex items-center space-x-2">
              <Icon name="Zap" size={16} />
              <span>Skills</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {formattedSkills?.map((skill, index) => {
                const hasAssessment = data?.assessmentResults?.[skill?.value];
                return (
                  <div key={index} className="flex items-center space-x-2 bg-muted rounded-lg px-3 py-2">
                    <span className="text-sm font-medium">{skill?.label}</span>
                    <span className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded">
                      {skill?.level}
                    </span>
                    {hasAssessment && (
                      <div className="flex items-center space-x-1">
                        <Icon name="Shield" size={12} className="text-green-600" />
                        <span className="text-xs text-green-600">
                          {data?.assessmentResults?.[skill?.value]?.score}%
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Experience Section */}
        {formattedExperience?.length > 0 && (
          <div className="mb-6">
            <h3 className="font-medium text-foreground mb-3 flex items-center space-x-2">
              <Icon name="Briefcase" size={16} />
              <span>Experience</span>
            </h3>
            <div className="space-y-4">
              {formattedExperience?.map((exp, index) => (
                <div key={index} className="border-l-2 border-primary pl-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="font-medium text-foreground">{exp?.title}</h4>
                      <p className="text-muted-foreground">{exp?.company}</p>
                      <p className="text-sm text-muted-foreground">
                        {exp?.duration} • {exp?.location}
                      </p>
                      <p className="text-sm text-muted-foreground mt-2">{exp?.description}</p>
                    </div>
                    <span className="px-2 py-1 bg-accent text-accent-foreground text-xs rounded">
                      {exp?.type}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education Section */}
        {data?.education && data?.education?.length > 0 && (
          <div className="mb-6">
            <h3 className="font-medium text-foreground mb-3 flex items-center space-x-2">
              <Icon name="GraduationCap" size={16} />
              <span>Education</span>
            </h3>
            <div className="space-y-3">
              {data?.education?.map((edu, index) => (
                <div key={index} className="flex items-start justify-between">
                  <div>
                    <h4 className="font-medium text-foreground">{edu?.degree} in {edu?.field}</h4>
                    <p className="text-muted-foreground">{edu?.institution}</p>
                    <p className="text-sm text-muted-foreground">
                      {edu?.startYear} - {edu?.isCurrentlyStudying ? 'Present' : edu?.endYear}
                      {edu?.grade && ` • ${edu?.grade}`}
                    </p>
                  </div>
                  <Icon name="Shield" size={16} className="text-green-600" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Availability Section */}
        {data?.availability && (
          <div className="mb-6">
            <h3 className="font-medium text-foreground mb-3 flex items-center space-x-2">
              <Icon name="Calendar" size={16} />
              <span>Availability</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Work Type</p>
                <p className="font-medium">{data?.availability?.workType}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Hours per Week</p>
                <p className="font-medium">{data?.availability?.hoursPerWeek}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Preferred Shift</p>
                <p className="font-medium">{data?.availability?.preferredShift}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Remote Work</p>
                <p className="font-medium">{data?.availability?.remoteWork ? 'Yes' : 'No'}</p>
              </div>
            </div>
          </div>
        )}

        {/* Career Goals Section */}
        {data?.aspirations && data?.aspirations?.longTermVision && (
          <div>
            <h3 className="font-medium text-foreground mb-3 flex items-center space-x-2">
              <Icon name="Target" size={16} />
              <span>Career Goals</span>
            </h3>
            <p className="text-muted-foreground">{data?.aspirations?.longTermVision}</p>
          </div>
        )}
      </div>
      {/* Action Buttons */}
      <div className="flex justify-between">
        <Button variant="outline" onClick={onBack} iconName="ArrowLeft" iconPosition="left">
          Back to Edit
        </Button>
        <div className="flex space-x-3">
          <Button variant="outline" iconName="Download">
            Download PDF
          </Button>
          <Button onClick={onComplete} iconName="Check" iconPosition="right">
            Complete Profile
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProfilePreview;