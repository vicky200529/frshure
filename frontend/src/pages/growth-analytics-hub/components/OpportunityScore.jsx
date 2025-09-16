import React, { useState } from 'react';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, Tooltip } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const OpportunityScore = () => {
  const [selectedTimeframe, setSelectedTimeframe] = useState('current');

  const opportunityData = [
    { category: 'Profile Completeness', score: 85, maxScore: 100, weight: 20 },
    { category: 'Skill Relevance', score: 78, maxScore: 100, weight: 25 },
    { category: 'Market Demand', score: 92, maxScore: 100, weight: 20 },
    { category: 'Experience Level', score: 65, maxScore: 100, weight: 15 },
    { category: 'Client Ratings', score: 88, maxScore: 100, weight: 10 },
    { category: 'Availability', score: 95, maxScore: 100, weight: 10 }
  ];

  const overallScore = Math.round(
    opportunityData?.reduce((sum, item) => sum + (item?.score * item?.weight / 100), 0)
  );

  const improvementSuggestions = [
    {
      id: 1,
      category: 'Experience Level',
      currentScore: 65,
      potentialGain: 15,
      priority: 'high',
      icon: 'TrendingUp',
      title: 'Build More Projects',
      description: 'Complete 3-5 more projects to demonstrate experience',
      actions: [
        'Take on smaller projects to build portfolio',
        'Document your project outcomes',
        'Request detailed client testimonials'
      ],
      timeToComplete: '2-3 months'
    },
    {
      id: 2,
      category: 'Profile Completeness',
      currentScore: 85,
      potentialGain: 10,
      priority: 'medium',
      icon: 'User',
      title: 'Enhance Profile Details',
      description: 'Add missing sections to boost profile visibility',
      actions: [
        'Upload professional portfolio samples',
        'Add detailed work experience',
        'Include relevant certifications'
      ],
      timeToComplete: '1-2 weeks'
    },
    {
      id: 3,
      category: 'Skill Relevance',
      currentScore: 78,
      potentialGain: 12,
      priority: 'high',
      icon: 'Code',
      title: 'Update Technical Skills',
      description: 'Learn trending technologies in your field',
      actions: [
        'Complete TypeScript certification',
        'Learn Next.js framework',
        'Practice with modern development tools'
      ],
      timeToComplete: '1-2 months'
    }
  ];

  const marketTrends = [
    {
      skill: 'React.js',
      demand: 'High',
      growth: '+15%',
      yourLevel: 85,
      marketAvg: 70,
      status: 'advantage'
    },
    {
      skill: 'TypeScript',
      demand: 'Very High',
      growth: '+25%',
      yourLevel: 45,
      marketAvg: 75,
      status: 'opportunity'
    },
    {
      skill: 'Node.js',
      demand: 'High',
      growth: '+12%',
      yourLevel: 75,
      marketAvg: 65,
      status: 'advantage'
    },
    {
      skill: 'Python',
      demand: 'Very High',
      growth: '+20%',
      yourLevel: 30,
      marketAvg: 80,
      status: 'gap'
    }
  ];

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-success';
    if (score >= 60) return 'text-warning';
    return 'text-error';
  };

  const getScoreGrade = (score) => {
    if (score >= 90) return 'A+';
    if (score >= 80) return 'A';
    if (score >= 70) return 'B';
    if (score >= 60) return 'C';
    return 'D';
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-error bg-error/10 border-error/20';
      case 'medium': return 'text-warning bg-warning/10 border-warning/20';
      case 'low': return 'text-success bg-success/10 border-success/20';
      default: return 'text-muted-foreground bg-muted border-border';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'advantage': return 'text-success bg-success/10';
      case 'opportunity': return 'text-primary bg-primary/10';
      case 'gap': return 'text-error bg-error/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-brand-lg">
          <p className="font-medium text-foreground">{label}</p>
          <p className="text-primary">
            Score: <span className="font-medium">{payload?.[0]?.value}/100</span>
          </p>
          <p className="text-sm text-muted-foreground">
            Weight: {opportunityData?.find(d => d?.category === label)?.weight}%
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <div>
          <h3 className="text-lg font-heading font-semibold text-foreground">Opportunity Score</h3>
          <p className="text-sm text-muted-foreground">AI-powered profile strength analysis</p>
        </div>
        
        <div className="flex items-center space-x-4 mt-4 sm:mt-0">
          <div className="text-center">
            <p className={`text-3xl font-bold ${getScoreColor(overallScore)}`}>{overallScore}</p>
            <p className="text-sm text-muted-foreground">Overall Score</p>
          </div>
          <div className="text-center">
            <p className={`text-2xl font-bold ${getScoreColor(overallScore)}`}>{getScoreGrade(overallScore)}</p>
            <p className="text-sm text-muted-foreground">Grade</p>
          </div>
        </div>
      </div>
      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        {/* Score Breakdown Radar */}
        <div className="space-y-4">
          <h4 className="font-medium text-foreground">Score Breakdown</h4>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={opportunityData} margin={{ top: 20, right: 30, bottom: 20, left: 30 }}>
                <PolarGrid stroke="var(--color-border)" />
                <PolarAngleAxis 
                  dataKey="category" 
                  tick={{ fontSize: 10, fill: 'var(--color-muted-foreground)' }}
                />
                <PolarRadiusAxis 
                  angle={90} 
                  domain={[0, 100]}
                  tick={{ fontSize: 8, fill: 'var(--color-muted-foreground)' }}
                />
                <Radar
                  name="Your Score"
                  dataKey="score"
                  stroke="var(--color-primary)"
                  fill="var(--color-primary)"
                  fillOpacity={0.3}
                  strokeWidth={2}
                />
                <Tooltip content={<CustomTooltip />} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          
          <div className="space-y-2">
            {opportunityData?.map((item, index) => (
              <div key={index} className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">{item?.category}</span>
                <div className="flex items-center space-x-2">
                  <div className="w-16 bg-background rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full transition-all duration-300"
                      style={{ width: `${item?.score}%` }}
                    ></div>
                  </div>
                  <span className={`font-medium ${getScoreColor(item?.score)}`}>{item?.score}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Improvement Suggestions */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-medium text-foreground">Quick Wins</h4>
            <span className="text-sm text-muted-foreground">Potential +{improvementSuggestions?.reduce((sum, s) => sum + s?.potentialGain, 0)} points</span>
          </div>
          
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {improvementSuggestions?.map((suggestion) => (
              <div key={suggestion?.id} className={`p-4 rounded-lg border ${getPriorityColor(suggestion?.priority)}`}>
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <Icon name={suggestion?.icon} size={16} />
                    <h5 className="font-medium text-sm">{suggestion?.title}</h5>
                  </div>
                  <span className="text-xs px-2 py-1 rounded-full bg-primary text-primary-foreground">
                    +{suggestion?.potentialGain}
                  </span>
                </div>
                
                <p className="text-sm text-muted-foreground mb-3">{suggestion?.description}</p>
                
                <div className="space-y-1 mb-3">
                  {suggestion?.actions?.slice(0, 2)?.map((action, index) => (
                    <div key={index} className="flex items-center space-x-2 text-xs">
                      <Icon name="CheckCircle" size={12} className="text-muted-foreground" />
                      <span className="text-muted-foreground">{action}</span>
                    </div>
                  ))}
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">{suggestion?.timeToComplete}</span>
                  <Button variant="ghost" size="sm">
                    <Icon name="ArrowRight" size={14} />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Market Position Analysis */}
      <div className="border-t border-border pt-6">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-medium text-foreground">Market Position Analysis</h4>
          <Button variant="outline" size="sm">
            <Icon name="RefreshCw" size={16} className="mr-2" />
            Refresh Data
          </Button>
        </div>
        
        <div className="grid md:grid-cols-2 gap-4">
          {marketTrends?.map((trend, index) => (
            <div key={index} className="bg-muted rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h5 className="font-medium text-foreground">{trend?.skill}</h5>
                  <div className="flex items-center space-x-2 text-sm">
                    <span className="text-muted-foreground">Demand:</span>
                    <span className="text-primary font-medium">{trend?.demand}</span>
                    <span className="text-success">{trend?.growth}</span>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(trend?.status)}`}>
                  {trend?.status}
                </span>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Your Level</span>
                  <span className="font-medium">{trend?.yourLevel}%</span>
                </div>
                <div className="w-full bg-background rounded-full h-2">
                  <div 
                    className="bg-primary h-2 rounded-full transition-all duration-300"
                    style={{ width: `${trend?.yourLevel}%` }}
                  ></div>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Market Average</span>
                  <span className="font-medium">{trend?.marketAvg}%</span>
                </div>
                <div className="w-full bg-background rounded-full h-2">
                  <div 
                    className="bg-muted-foreground h-2 rounded-full transition-all duration-300"
                    style={{ width: `${trend?.marketAvg}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OpportunityScore;