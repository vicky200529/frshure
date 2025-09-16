import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Header from '../../components/ui/Header';
import DashboardStats from './components/DashboardStats';
import JobPostingForm from './components/JobPostingForm';

import ActiveJobsList from './components/ActiveJobsList';
import TalentPipeline from './components/TalentPipeline';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import InterviewScheduler from './components/InterviewScheduler';

const EmployerConnectPortal = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isJobFormOpen, setIsJobFormOpen] = useState(false);
  const [isSchedulerOpen, setIsSchedulerOpen] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState(null);

  const navigationTabs = [
    { id: 'dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
    { id: 'jobs', label: 'Job Postings', icon: 'Briefcase' },
    { id: 'candidates', label: 'Candidates', icon: 'Users' },
    { id: 'analytics', label: 'Analytics', icon: 'BarChart3' }
  ];

  const quickActions = [
    {
      id: 1,
      title: "Post New Job",
      description: "Create a new job posting with AI-powered optimization",
      icon: "Plus",
      color: "bg-primary text-primary-foreground",
      action: () => setIsJobFormOpen(true)
    },
    {
      id: 2,
      title: "Browse Candidates",
      description: "Explore our talent pool and find perfect matches",
      icon: "Search",
      color: "bg-accent text-accent-foreground",
      action: () => setActiveTab('candidates')
    },
    {
      id: 3,
      title: "Schedule Interviews",
      description: "Manage your interview calendar efficiently",
      icon: "Calendar",
      color: "bg-secondary text-secondary-foreground",
      action: () => setIsSchedulerOpen(true)
    },
    {
      id: 4,
      title: "View Analytics",
      description: "Track your hiring performance and metrics",
      icon: "TrendingUp",
      color: "bg-success text-success-foreground",
      action: () => setActiveTab('analytics')
    }
  ];

  const recentActivity = [
    {
      id: 1,
      type: "application",
      message: "New application from Priya Sharma for Frontend Developer",
      time: "2 minutes ago",
      icon: "UserPlus",
      color: "text-primary"
    },
    {
      id: 2,
      type: "interview",
      message: "Interview scheduled with Arjun Patel for tomorrow 2:00 PM",
      time: "1 hour ago",
      icon: "Calendar",
      color: "text-accent"
    },
    {
      id: 3,
      type: "hire",
      message: "Sneha Reddy accepted the UI/UX Designer position",
      time: "3 hours ago",
      icon: "UserCheck",
      color: "text-success"
    },
    {
      id: 4,
      type: "job",
      message: "Data Analyst job posting received 15 new views",
      time: "5 hours ago",
      icon: "Eye",
      color: "text-secondary"
    }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-8">
            <DashboardStats />
            {/* Quick Actions */}
            <div className="bg-card border border-border rounded-lg p-6 shadow-brand">
              <h2 className="text-xl font-heading font-bold text-foreground mb-6">Quick Actions</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {quickActions?.map((action) => (
                  <button
                    key={action?.id}
                    onClick={action?.action}
                    className="flex flex-col items-center p-6 bg-muted/30 rounded-lg hover:bg-muted/50 transition-brand text-center"
                  >
                    <div className={`p-3 rounded-lg mb-3 ${action?.color}`}>
                      <Icon name={action?.icon} size={24} />
                    </div>
                    <h3 className="font-heading font-semibold text-foreground mb-2">{action?.title}</h3>
                    <p className="text-sm text-muted-foreground">{action?.description}</p>
                  </button>
                ))}
              </div>
            </div>
            {/* Recent Activity */}
            <div className="bg-card border border-border rounded-lg p-6 shadow-brand">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-heading font-bold text-foreground">Recent Activity</h2>
                <Button variant="outline" size="sm">
                  <Icon name="RefreshCw" size={16} />
                  Refresh
                </Button>
              </div>
              <div className="space-y-4">
                {recentActivity?.map((activity) => (
                  <div key={activity?.id} className="flex items-start space-x-4 p-4 hover:bg-muted/30 rounded-lg transition-brand">
                    <div className={`p-2 rounded-lg bg-muted ${activity?.color}`}>
                      <Icon name={activity?.icon} size={16} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-foreground">{activity?.message}</p>
                      <p className="text-xs text-muted-foreground mt-1">{activity?.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      case 'jobs':
        return <ActiveJobsList />;
      case 'candidates':
        return <TalentPipeline />;
      case 'analytics':
        return <AnalyticsDashboard />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="lg:pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-heading font-bold text-foreground">Employer Portal</h1>
              <p className="text-muted-foreground mt-2">
                Manage your hiring process and connect with talented students
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <Button variant="outline">
                <Icon name="HelpCircle" size={16} />
                Help
              </Button>
              <Button variant="default" onClick={() => setIsJobFormOpen(true)}>
                <Icon name="Plus" size={16} />
                Post Job
              </Button>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex space-x-1 bg-muted p-1 rounded-lg mb-8 overflow-x-auto">
            {navigationTabs?.map((tab) => (
              <button
                key={tab?.id}
                onClick={() => setActiveTab(tab?.id)}
                className={`flex items-center space-x-2 px-4 py-2 text-sm font-medium rounded-md transition-brand whitespace-nowrap ${
                  activeTab === tab?.id
                    ? 'bg-card text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon name={tab?.icon} size={16} />
                <span>{tab?.label}</span>
              </button>
            ))}
          </div>

          {/* Tab Content */}
          {renderTabContent()}
        </div>
      </div>
      {/* Modals */}
      <JobPostingForm 
        isOpen={isJobFormOpen} 
        onClose={() => setIsJobFormOpen(false)} 
      />
      <InterviewScheduler 
        isOpen={isSchedulerOpen} 
        onClose={() => setIsSchedulerOpen(false)}
        candidate={selectedCandidate}
      />
      {/* Footer */}
      <footer className="bg-card border-t border-border mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-trust rounded-lg flex items-center justify-center">
                  <span className="text-white font-heading font-bold text-lg">F</span>
                </div>
                <span className="font-heading font-bold text-xl text-foreground">FRSHURE</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Connecting talented students with forward-thinking employers.
              </p>
            </div>
            
            <div>
              <h3 className="font-heading font-semibold text-foreground mb-4">For Employers</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/post-job" className="hover:text-foreground transition-brand">Post a Job</Link></li>
                <li><Link to="/browse-candidates" className="hover:text-foreground transition-brand">Browse Candidates</Link></li>
                <li><Link to="/pricing" className="hover:text-foreground transition-brand">Pricing</Link></li>
                <li><Link to="/success-stories" className="hover:text-foreground transition-brand">Success Stories</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-heading font-semibold text-foreground mb-4">Resources</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/hiring-guide" className="hover:text-foreground transition-brand">Hiring Guide</Link></li>
                <li><Link to="/blog" className="hover:text-foreground transition-brand">Blog</Link></li>
                <li><Link to="/webinars" className="hover:text-foreground transition-brand">Webinars</Link></li>
                <li><Link to="/support" className="hover:text-foreground transition-brand">Support</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-heading font-semibold text-foreground mb-4">Connect</h3>
              <div className="flex space-x-3">
                <Button variant="ghost" size="icon">
                  <Icon name="Twitter" size={16} />
                </Button>
                <Button variant="ghost" size="icon">
                  <Icon name="Linkedin" size={16} />
                </Button>
                <Button variant="ghost" size="icon">
                  <Icon name="Facebook" size={16} />
                </Button>
              </div>
            </div>
          </div>
          
          <div className="border-t border-border pt-8 mt-8">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <p className="text-sm text-muted-foreground">
                © {new Date()?.getFullYear()} FRSHURE. All rights reserved.
              </p>
              <div className="flex space-x-6 mt-4 md:mt-0">
                <Link to="/privacy" className="text-sm text-muted-foreground hover:text-foreground transition-brand">
                  Privacy Policy
                </Link>
                <Link to="/terms" className="text-sm text-muted-foreground hover:text-foreground transition-brand">
                  Terms of Service
                </Link>
                <Link to="/cookies" className="text-sm text-muted-foreground hover:text-foreground transition-brand">
                  Cookie Policy
                </Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default EmployerConnectPortal;