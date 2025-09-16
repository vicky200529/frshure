import React, { useState } from 'react';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

// Import all components
import EarningsChart from './components/EarningsChart';
import SkillRadarChart from './components/SkillRadarChart';
import ApplicationSuccessMetrics from './components/ApplicationSuccessMetrics';
import CareerTrajectoryPlanner from './components/CareerTrajectoryPlanner';
import MarketIntelligence from './components/MarketIntelligence';
import AchievementGallery from './components/AchievementGallery';
import GoalTracker from './components/GoalTracker';
import OpportunityScore from './components/OpportunityScore';

const GrowthAnalyticsHub = () => {
  const [activeView, setActiveView] = useState('overview');
  const [exportModalOpen, setExportModalOpen] = useState(false);

  const viewOptions = [
    { key: 'overview', label: 'Overview', icon: 'LayoutDashboard' },
    { key: 'earnings', label: 'Earnings', icon: 'DollarSign' },
    { key: 'skills', label: 'Skills', icon: 'Code' },
    { key: 'applications', label: 'Applications', icon: 'FileText' },
    { key: 'career', label: 'Career Path', icon: 'TrendingUp' },
    { key: 'market', label: 'Market Intel', icon: 'BarChart3' },
    { key: 'achievements', label: 'Achievements', icon: 'Award' },
    { key: 'goals', label: 'Goals', icon: 'Target' },
    { key: 'opportunity', label: 'Opportunity', icon: 'Zap' }
  ];

  const keyMetrics = [
    {
      title: 'Total Earnings',
      value: '₹3,42,500',
      change: '+23.5%',
      changeType: 'positive',
      icon: 'DollarSign',
      color: 'text-success bg-success/10'
    },
    {
      title: 'Projects Completed',
      value: '47',
      change: '+8',
      changeType: 'positive',
      icon: 'Briefcase',
      color: 'text-primary bg-primary/10'
    },
    {
      title: 'Success Rate',
      value: '78.5%',
      change: '+5.2%',
      changeType: 'positive',
      icon: 'Target',
      color: 'text-secondary bg-secondary/10'
    },
    {
      title: 'Skill Score',
      value: '85/100',
      change: '+12',
      changeType: 'positive',
      icon: 'TrendingUp',
      color: 'text-accent bg-accent/10'
    }
  ];

  const recentAchievements = [
    {
      title: 'React Master',
      description: 'Completed 10 React.js projects',
      date: '2024-09-12',
      icon: 'Code',
      color: 'bg-gradient-to-br from-blue-500 to-purple-600'
    },
    {
      title: 'Client Favorite',
      description: 'Received 50+ five-star reviews',
      date: '2024-09-10',
      icon: 'Heart',
      color: 'bg-gradient-to-br from-pink-500 to-red-500'
    },
    {
      title: 'Speed Demon',
      description: 'Delivered 5 projects ahead of deadline',
      date: '2024-09-08',
      icon: 'Zap',
      color: 'bg-gradient-to-br from-green-400 to-blue-500'
    }
  ];

  const renderContent = () => {
    switch (activeView) {
      case 'earnings':
        return <EarningsChart />;
      case 'skills':
        return <SkillRadarChart />;
      case 'applications':
        return <ApplicationSuccessMetrics />;
      case 'career':
        return <CareerTrajectoryPlanner />;
      case 'market':
        return <MarketIntelligence />;
      case 'achievements':
        return <AchievementGallery />;
      case 'goals':
        return <GoalTracker />;
      case 'opportunity':
        return <OpportunityScore />;
      default:
        return (
          <div className="space-y-6">
            {/* Key Metrics */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {keyMetrics?.map((metric, index) => (
                <div key={index} className="bg-card rounded-lg border border-border p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-lg ${metric?.color}`}>
                      <Icon name={metric?.icon} size={24} />
                    </div>
                    <span className={`text-sm font-medium px-2 py-1 rounded-full ${
                      metric?.changeType === 'positive' ?'text-success bg-success/10' :'text-error bg-error/10'
                    }`}>
                      {metric?.change}
                    </span>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground mb-1">{metric?.value}</p>
                    <p className="text-sm text-muted-foreground">{metric?.title}</p>
                  </div>
                </div>
              ))}
            </div>
            {/* Main Analytics Components */}
            <div className="grid lg:grid-cols-2 gap-6">
              <EarningsChart />
              <SkillRadarChart />
            </div>
            <div className="grid lg:grid-cols-2 gap-6">
              <ApplicationSuccessMetrics />
              <OpportunityScore />
            </div>
            {/* Recent Achievements */}
            <div className="bg-card rounded-lg border border-border p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-heading font-semibold text-foreground">Recent Achievements</h3>
                <Button variant="outline" size="sm" onClick={() => setActiveView('achievements')}>
                  View All
                  <Icon name="ArrowRight" size={16} className="ml-2" />
                </Button>
              </div>
              
              <div className="grid md:grid-cols-3 gap-4">
                {recentAchievements?.map((achievement, index) => (
                  <div key={index} className="bg-muted rounded-lg p-4">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className={`w-12 h-12 ${achievement?.color} rounded-full flex items-center justify-center`}>
                        <Icon name={achievement?.icon} size={20} className="text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-foreground">{achievement?.title}</h4>
                        <p className="text-sm text-muted-foreground">{achievement?.description}</p>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Earned on {new Date(achievement.date)?.toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
    }
  };

  const ExportModal = () => {
    if (!exportModalOpen) return null;

    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-card rounded-lg border border-border p-6 max-w-md w-full">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-heading font-semibold text-foreground">Export Analytics</h3>
            <button
              onClick={() => setExportModalOpen(false)}
              className="p-2 hover:bg-muted rounded-lg transition-brand"
            >
              <Icon name="X" size={20} />
            </button>
          </div>
          
          <div className="space-y-4">
            <div>
              <h4 className="font-medium text-foreground mb-3">Export Options</h4>
              <div className="space-y-2">
                <label className="flex items-center space-x-3 p-3 border border-border rounded-lg hover:bg-muted transition-brand cursor-pointer">
                  <input type="checkbox" className="rounded" defaultChecked />
                  <span className="text-sm text-foreground">Earnings Report</span>
                </label>
                <label className="flex items-center space-x-3 p-3 border border-border rounded-lg hover:bg-muted transition-brand cursor-pointer">
                  <input type="checkbox" className="rounded" defaultChecked />
                  <span className="text-sm text-foreground">Skill Analysis</span>
                </label>
                <label className="flex items-center space-x-3 p-3 border border-border rounded-lg hover:bg-muted transition-brand cursor-pointer">
                  <input type="checkbox" className="rounded" />
                  <span className="text-sm text-foreground">Achievement Gallery</span>
                </label>
                <label className="flex items-center space-x-3 p-3 border border-border rounded-lg hover:bg-muted transition-brand cursor-pointer">
                  <input type="checkbox" className="rounded" />
                  <span className="text-sm text-foreground">Goal Progress</span>
                </label>
              </div>
            </div>
            
            <div>
              <h4 className="font-medium text-foreground mb-3">Format</h4>
              <div className="grid grid-cols-2 gap-2">
                <Button variant="outline" fullWidth>
                  <Icon name="FileText" size={16} className="mr-2" />
                  PDF
                </Button>
                <Button variant="outline" fullWidth>
                  <Icon name="Download" size={16} className="mr-2" />
                  Excel
                </Button>
              </div>
            </div>
          </div>
          
          <div className="flex space-x-3 mt-6">
            <Button variant="outline" fullWidth onClick={() => setExportModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="default" fullWidth>
              <Icon name="Download" size={16} className="mr-2" />
              Export
            </Button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="lg:pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
            <div>
              <h1 className="text-3xl font-heading font-bold text-foreground mb-2">Growth Analytics Hub</h1>
              <p className="text-muted-foreground">Transform your career data into actionable insights</p>
            </div>
            
            <div className="flex items-center space-x-3 mt-4 sm:mt-0">
              <Button variant="outline" onClick={() => setExportModalOpen(true)}>
                <Icon name="Download" size={16} className="mr-2" />
                Export
              </Button>
              <Button variant="default">
                <Icon name="Share2" size={16} className="mr-2" />
                Share
              </Button>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex flex-wrap gap-2 mb-8 border-b border-border pb-4">
            {viewOptions?.map((option) => (
              <button
                key={option?.key}
                onClick={() => setActiveView(option?.key)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-brand ${
                  activeView === option?.key
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                <Icon name={option?.icon} size={16} />
                <span className="hidden sm:inline">{option?.label}</span>
              </button>
            ))}
          </div>

          {/* Content Area */}
          <div className="space-y-6">
            {renderContent()}
          </div>
        </div>
      </div>
      <ExportModal />
    </div>
  );
};

export default GrowthAnalyticsHub;