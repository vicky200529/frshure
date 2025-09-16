import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const SavedJobsPanel = ({ savedJobs, onRemoveSaved, onApply, isOpen, onToggle }) => {
  const [activeTab, setActiveTab] = useState('saved');

  const applicationHistory = [
    {
      id: 1,
      title: "Content Writer",
      company: { name: "Digital Agency", logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=64&h=64&fit=crop&crop=center" },
      appliedDate: "2025-01-10",
      status: "pending",
      hourlyRate: 150
    },
    {
      id: 2,
      title: "Social Media Assistant",
      company: { name: "StartupCo", logo: "https://images.unsplash.com/photo-1572021335469-31706a17aaef?w=64&h=64&fit=crop&crop=center" },
      appliedDate: "2025-01-08",
      status: "interview",
      hourlyRate: 120
    },
    {
      id: 3,
      title: "Data Entry Clerk",
      company: { name: "TechCorp", logo: "https://images.unsplash.com/photo-1560472355-536de3962603?w=64&h=64&fit=crop&crop=center" },
      appliedDate: "2025-01-05",
      status: "rejected",
      hourlyRate: 80
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'text-warning bg-warning/10';
      case 'interview': return 'text-primary bg-primary/10';
      case 'accepted': return 'text-success bg-success/10';
      case 'rejected': return 'text-error bg-error/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending': return 'Clock';
      case 'interview': return 'Calendar';
      case 'accepted': return 'CheckCircle';
      case 'rejected': return 'XCircle';
      default: return 'Circle';
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-y-0 right-0 w-96 bg-card border-l border-border shadow-brand-lg z-50 overflow-hidden">
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h3 className="font-heading font-semibold text-lg text-foreground">My Jobs</h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggle}
            iconName="X"
          />
        </div>

        {/* Tabs */}
        <div className="flex border-b border-border">
          <button
            onClick={() => setActiveTab('saved')}
            className={`flex-1 px-4 py-3 text-sm font-medium transition-brand ${
              activeTab === 'saved' ?'text-primary border-b-2 border-primary bg-primary/5' :'text-muted-foreground hover:text-foreground'
            }`}
          >
            <div className="flex items-center justify-center space-x-2">
              <Icon name="Bookmark" size={16} />
              <span>Saved ({savedJobs?.length})</span>
            </div>
          </button>
          <button
            onClick={() => setActiveTab('applications')}
            className={`flex-1 px-4 py-3 text-sm font-medium transition-brand ${
              activeTab === 'applications' ?'text-primary border-b-2 border-primary bg-primary/5' :'text-muted-foreground hover:text-foreground'
            }`}
          >
            <div className="flex items-center justify-center space-x-2">
              <Icon name="Send" size={16} />
              <span>Applied ({applicationHistory?.length})</span>
            </div>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {activeTab === 'saved' && (
            <div className="p-4 space-y-4">
              {savedJobs?.length === 0 ? (
                <div className="text-center py-12">
                  <Icon name="Bookmark" size={48} className="text-muted-foreground mx-auto mb-4" />
                  <h4 className="font-medium text-foreground mb-2">No saved jobs yet</h4>
                  <p className="text-sm text-muted-foreground">
                    Save interesting jobs to apply later
                  </p>
                </div>
              ) : (
                savedJobs?.map((job) => (
                  <div key={job?.id} className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-brand">
                    <div className="flex items-start space-x-3">
                      <div className="w-10 h-10 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                        <Image
                          src={job?.company?.logo}
                          alt={job?.company?.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-foreground truncate">{job?.title}</h4>
                        <p className="text-sm text-muted-foreground">{job?.company?.name}</p>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-sm font-semibold text-primary">₹{job?.hourlyRate}/hr</span>
                          <button
                            onClick={() => onRemoveSaved(job?.id)}
                            className="text-muted-foreground hover:text-error transition-brand"
                          >
                            <Icon name="Trash2" size={16} />
                          </button>
                        </div>
                        <div className="flex space-x-2 mt-3">
                          <Button
                            variant="outline"
                            size="xs"
                            fullWidth
                          >
                            View
                          </Button>
                          <Button
                            variant="default"
                            size="xs"
                            fullWidth
                            onClick={() => onApply(job?.id)}
                          >
                            Apply
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'applications' && (
            <div className="p-4 space-y-4">
              {applicationHistory?.map((application) => (
                <div key={application?.id} className="border border-border rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                      <Image
                        src={application?.company?.logo}
                        alt={application?.company?.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-foreground truncate">{application?.title}</h4>
                      <p className="text-sm text-muted-foreground">{application?.company?.name}</p>
                      
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-sm text-muted-foreground">
                          Applied {new Date(application.appliedDate)?.toLocaleDateString()}
                        </span>
                        <div className={`px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1 ${getStatusColor(application?.status)}`}>
                          <Icon name={getStatusIcon(application?.status)} size={12} />
                          <span className="capitalize">{application?.status}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <span className="text-sm font-semibold text-primary">₹{application?.hourlyRate}/hr</span>
                        <Button variant="link" size="xs">
                          View Details →
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-border bg-muted/50">
          <div className="text-center">
            <p className="text-xs text-muted-foreground mb-2">
              Need help with applications?
            </p>
            <Button variant="link" size="sm">
              Contact Support
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SavedJobsPanel;