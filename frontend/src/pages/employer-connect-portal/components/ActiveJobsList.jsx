import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ActiveJobsList = () => {
  const [selectedJob, setSelectedJob] = useState(null);

  const activeJobs = [
    {
      id: 1,
      title: "Frontend Developer",
      company: "TechStart Solutions",
      location: "Mumbai, Maharashtra",
      type: "Full-time",
      salary: "₹25,000 - ₹40,000",
      applications: 23,
      views: 156,
      postedDate: "2025-01-10",
      status: "Active",
      urgency: "High",
      description: "We\'re looking for a passionate Frontend Developer to join our growing team and help build amazing user experiences."
    },
    {
      id: 2,
      title: "Digital Marketing Intern",
      company: "Creative Agency Pro",
      location: "Bangalore, Karnataka",
      type: "Internship",
      salary: "₹15,000 - ₹20,000",
      applications: 45,
      views: 289,
      postedDate: "2025-01-08",
      status: "Active",
      urgency: "Medium",
      description: "Join our marketing team to learn and contribute to exciting digital campaigns for diverse clients."
    },
    {
      id: 3,
      title: "Data Analyst",
      company: "Analytics Hub",
      location: "Pune, Maharashtra",
      type: "Part-time",
      salary: "₹30,000 - ₹45,000",
      applications: 18,
      views: 134,
      postedDate: "2025-01-12",
      status: "Active",
      urgency: "Low",
      description: "Analyze complex datasets and provide actionable insights to drive business decisions."
    },
    {
      id: 4,
      title: "UI/UX Designer",
      company: "Design Studio",
      location: "Delhi, NCR",
      type: "Contract",
      salary: "₹35,000 - ₹50,000",
      applications: 31,
      views: 201,
      postedDate: "2025-01-09",
      status: "Paused",
      urgency: "High",
      description: "Create beautiful and intuitive user interfaces for web and mobile applications."
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active': return 'text-success bg-success/10';
      case 'Paused': return 'text-warning bg-warning/10';
      case 'Closed': return 'text-muted-foreground bg-muted';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case 'High': return 'text-destructive';
      case 'Medium': return 'text-warning';
      case 'Low': return 'text-success';
      default: return 'text-muted-foreground';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-IN', { 
      day: 'numeric', 
      month: 'short', 
      year: 'numeric' 
    });
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-brand">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-heading font-bold text-foreground">Active Job Postings</h2>
          <Button variant="outline" size="sm">
            <Icon name="Filter" size={16} />
            Filter
          </Button>
        </div>
      </div>
      <div className="divide-y divide-border">
        {activeJobs?.map((job) => (
          <div key={job?.id} className="p-6 hover:bg-muted/30 transition-brand">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="font-heading font-semibold text-foreground">{job?.title}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(job?.status)}`}>
                    {job?.status}
                  </span>
                  <span className={`text-xs font-medium ${getUrgencyColor(job?.urgency)}`}>
                    {job?.urgency} Priority
                  </span>
                </div>
                <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-2">
                  <span className="flex items-center">
                    <Icon name="Building" size={14} className="mr-1" />
                    {job?.company}
                  </span>
                  <span className="flex items-center">
                    <Icon name="MapPin" size={14} className="mr-1" />
                    {job?.location}
                  </span>
                  <span className="flex items-center">
                    <Icon name="Clock" size={14} className="mr-1" />
                    {job?.type}
                  </span>
                  <span className="flex items-center">
                    <Icon name="IndianRupee" size={14} className="mr-1" />
                    {job?.salary}
                  </span>
                </div>
                <p className="text-sm text-text-secondary mb-3">{job?.description}</p>
                <div className="flex items-center space-x-4 text-sm">
                  <span className="flex items-center text-primary">
                    <Icon name="Users" size={14} className="mr-1" />
                    {job?.applications} applications
                  </span>
                  <span className="flex items-center text-muted-foreground">
                    <Icon name="Eye" size={14} className="mr-1" />
                    {job?.views} views
                  </span>
                  <span className="text-muted-foreground">
                    Posted {formatDate(job?.postedDate)}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex space-x-2">
                <Button variant="outline" size="sm">
                  <Icon name="Edit" size={16} />
                  Edit
                </Button>
                <Button variant="ghost" size="sm">
                  <Icon name="BarChart3" size={16} />
                  Analytics
                </Button>
                <Button variant="ghost" size="sm">
                  <Icon name="Share" size={16} />
                  Share
                </Button>
              </div>
              <div className="flex space-x-2">
                {job?.status === 'Active' ? (
                  <Button variant="outline" size="sm">
                    <Icon name="Pause" size={16} />
                    Pause
                  </Button>
                ) : (
                  <Button variant="outline" size="sm">
                    <Icon name="Play" size={16} />
                    Resume
                  </Button>
                )}
                <Button variant="default" size="sm">
                  <Icon name="Users" size={16} />
                  View Candidates
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="p-6 border-t border-border">
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Showing {activeJobs?.length} of {activeJobs?.length} job postings
          </p>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm" disabled>
              <Icon name="ChevronLeft" size={16} />
              Previous
            </Button>
            <Button variant="outline" size="sm" disabled>
              Next
              <Icon name="ChevronRight" size={16} />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActiveJobsList;