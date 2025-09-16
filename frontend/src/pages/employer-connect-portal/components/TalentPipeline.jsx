import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import CandidateCard from './CandidateCard';

const TalentPipeline = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [sortBy, setSortBy] = useState('compatibility');

  const candidates = [
    {
      id: 1,
      name: "Priya Sharma",
      title: "Frontend Developer",
      location: "Mumbai, Maharashtra",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      compatibility: 95,
      rating: 4.8,
      projectsCompleted: 12,
      responseTime: "< 2h",
      hourlyRate: "450",
      availability: "Immediate",
      skills: ["React", "JavaScript", "TypeScript", "CSS", "Node.js", "MongoDB"],
      recentWork: "Built a complete e-commerce platform with React and Node.js, including payment integration and admin dashboard.",
      education: "B.Tech Computer Science, IIT Mumbai",
      languages: ["English", "Hindi", "Marathi"]
    },
    {
      id: 2,
      name: "Arjun Patel",
      title: "Full Stack Developer",
      location: "Bangalore, Karnataka",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      compatibility: 88,
      rating: 4.6,
      projectsCompleted: 8,
      responseTime: "< 4h",
      hourlyRate: "380",
      availability: "Within 2 weeks",
      skills: ["Python", "Django", "React", "PostgreSQL", "AWS", "Docker"],
      recentWork: "Developed a SaaS application for project management with real-time collaboration features.",
      education: "M.Tech Software Engineering, IIIT Bangalore",
      languages: ["English", "Hindi", "Gujarati"]
    },
    {
      id: 3,
      name: "Sneha Reddy",
      title: "UI/UX Designer",
      location: "Hyderabad, Telangana",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      compatibility: 92,
      rating: 4.9,
      projectsCompleted: 15,
      responseTime: "< 1h",
      hourlyRate: "420",
      availability: "Flexible",
      skills: ["Figma", "Adobe XD", "Sketch", "Prototyping", "User Research", "Wireframing"],
      recentWork: "Redesigned mobile app interface for fintech startup, improving user engagement by 40%.",
      education: "B.Des Visual Communication, NID Ahmedabad",
      languages: ["English", "Hindi", "Telugu"]
    },
    {
      id: 4,
      name: "Rahul Kumar",
      title: "Data Scientist",
      location: "Delhi, NCR",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      compatibility: 85,
      rating: 4.7,
      projectsCompleted: 6,
      responseTime: "< 6h",
      hourlyRate: "500",
      availability: "Within 1 month",
      skills: ["Python", "Machine Learning", "TensorFlow", "SQL", "Tableau", "Statistics"],
      recentWork: "Built predictive analytics model for customer churn reduction, achieving 85% accuracy.",
      education: "M.Sc Data Science, Delhi University",
      languages: ["English", "Hindi"]
    }
  ];

  const tabs = [
    { id: 'all', label: 'All Candidates', count: candidates?.length },
    { id: 'shortlisted', label: 'Shortlisted', count: 2 },
    { id: 'interviewed', label: 'Interviewed', count: 1 },
    { id: 'hired', label: 'Hired', count: 0 }
  ];

  const sortOptions = [
    { value: 'compatibility', label: 'Match Score' },
    { value: 'rating', label: 'Rating' },
    { value: 'experience', label: 'Experience' },
    { value: 'availability', label: 'Availability' }
  ];

  const filteredCandidates = candidates?.filter(candidate => {
    if (activeTab === 'all') return true;
    // Add filtering logic based on activeTab
    return true;
  });

  const sortedCandidates = [...filteredCandidates]?.sort((a, b) => {
    switch (sortBy) {
      case 'compatibility':
        return b?.compatibility - a?.compatibility;
      case 'rating':
        return b?.rating - a?.rating;
      case 'experience':
        return b?.projectsCompleted - a?.projectsCompleted;
      default:
        return 0;
    }
  });

  return (
    <div className="bg-card border border-border rounded-lg shadow-brand">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-heading font-bold text-foreground">Talent Pipeline</h2>
          <div className="flex items-center space-x-3">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e?.target?.value)}
              className="px-3 py-2 border border-border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">Sort by</option>
              {sortOptions?.map(option => (
                <option key={option?.value} value={option?.value}>
                  {option?.label}
                </option>
              ))}
            </select>
            <Button variant="outline" size="sm">
              <Icon name="Filter" size={16} />
              Filter
            </Button>
            <Button variant="outline" size="sm">
              <Icon name="Download" size={16} />
              Export
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 bg-muted p-1 rounded-lg">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`flex-1 px-4 py-2 text-sm font-medium rounded-md transition-brand ${
                activeTab === tab?.id
                  ? 'bg-card text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {tab?.label}
              <span className="ml-2 px-2 py-0.5 bg-primary/10 text-primary text-xs rounded-full">
                {tab?.count}
              </span>
            </button>
          ))}
        </div>
      </div>
      <div className="p-6">
        {sortedCandidates?.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {sortedCandidates?.map((candidate) => (
              <CandidateCard key={candidate?.id} candidate={candidate} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Icon name="Users" size={48} className="mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-heading font-semibold text-foreground mb-2">
              No candidates found
            </h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your filters or check back later for new applications.
            </p>
            <Button variant="default">
              <Icon name="Search" size={16} />
              Browse All Candidates
            </Button>
          </div>
        )}
      </div>
      {sortedCandidates?.length > 0 && (
        <div className="p-6 border-t border-border">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Showing {sortedCandidates?.length} of {candidates?.length} candidates
            </p>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm">
                <Icon name="ChevronLeft" size={16} />
                Previous
              </Button>
              <Button variant="outline" size="sm">
                Next
                <Icon name="ChevronRight" size={16} />
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TalentPipeline;