import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const RecommendedJobs = ({ jobs }) => {
  const getSkillMatchColor = (percentage) => {
    if (percentage >= 80) return 'text-green-600 bg-green-50';
    if (percentage >= 60) return 'text-orange-600 bg-orange-50';
    return 'text-red-600 bg-red-50';
  };

  return (
    <div className="bg-card rounded-xl border border-border shadow-brand">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-heading font-bold text-foreground">Recommended for You</h2>
          <Link 
            to="/job-discovery-engine"
            className="text-primary hover:text-primary/80 text-sm font-medium transition-brand"
          >
            View All
          </Link>
        </div>
        <p className="text-muted-foreground text-sm mt-1">AI-powered matches based on your skills and preferences</p>
      </div>
      <div className="p-6 space-y-4">
        {jobs?.map((job) => (
          <div key={job?.id} className="border border-border rounded-lg p-4 hover:shadow-brand transition-brand">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                <Image 
                  src={job?.companyLogo} 
                  alt={job?.company}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-semibold text-foreground truncate">{job?.title}</h3>
                    <p className="text-sm text-muted-foreground">{job?.company}</p>
                  </div>
                  <div className="text-right flex-shrink-0 ml-4">
                    <p className="font-bold text-foreground">₹{job?.hourlyRate}/hr</p>
                    <p className="text-xs text-muted-foreground">{job?.type}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4 mb-3">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Icon name="MapPin" size={14} className="mr-1" />
                    {job?.location} • {job?.distance}
                  </div>
                  <div className={`px-2 py-1 rounded-full text-xs font-medium ${getSkillMatchColor(job?.skillMatch)}`}>
                    {job?.skillMatch}% Match
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-3">
                  {job?.skills?.slice(0, 3)?.map((skill, index) => (
                    <span 
                      key={index}
                      className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-md"
                    >
                      {skill}
                    </span>
                  ))}
                  {job?.skills?.length > 3 && (
                    <span className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-md">
                      +{job?.skills?.length - 3} more
                    </span>
                  )}
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-xs text-muted-foreground">
                    <Icon name="Clock" size={12} className="mr-1" />
                    Posted {job?.postedTime}
                  </div>
                  <Button variant="default" size="sm">
                    Apply Now
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecommendedJobs;