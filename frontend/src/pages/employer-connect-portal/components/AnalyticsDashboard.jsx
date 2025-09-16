import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import Icon from '../../../components/AppIcon';

const AnalyticsDashboard = () => {
  const hiringMetrics = [
    { month: 'Jan', applications: 45, interviews: 12, hired: 3 },
    { month: 'Feb', applications: 52, interviews: 15, hired: 4 },
    { month: 'Mar', applications: 38, interviews: 10, hired: 2 },
    { month: 'Apr', applications: 61, interviews: 18, hired: 5 },
    { month: 'May', applications: 47, interviews: 14, hired: 4 },
    { month: 'Jun', applications: 55, interviews: 16, hired: 6 }
  ];

  const timeToFillData = [
    { position: 'Frontend Dev', days: 12 },
    { position: 'Backend Dev', days: 18 },
    { position: 'Designer', days: 8 },
    { position: 'Data Analyst', days: 15 },
    { position: 'Marketing', days: 10 }
  ];

  const candidateSourceData = [
    { name: 'Direct Applications', value: 45, color: '#1E40AF' },
    { name: 'University Partnerships', value: 30, color: '#F97316' },
    { name: 'Referrals', value: 15, color: '#10B981' },
    { name: 'Social Media', value: 10, color: '#6366F1' }
  ];

  const retentionData = [
    { period: '1 Month', rate: 95 },
    { period: '3 Months', rate: 88 },
    { period: '6 Months', rate: 82 },
    { period: '1 Year', rate: 75 }
  ];

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-card border border-border rounded-lg p-6 shadow-brand">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Icon name="TrendingUp" size={20} className="text-primary" />
            </div>
            <span className="text-sm text-success">+12%</span>
          </div>
          <h3 className="text-2xl font-heading font-bold text-foreground">85%</h3>
          <p className="text-sm text-muted-foreground">Hiring Success Rate</p>
        </div>

        <div className="bg-card border border-border rounded-lg p-6 shadow-brand">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-accent/10 rounded-lg">
              <Icon name="Clock" size={20} className="text-accent" />
            </div>
            <span className="text-sm text-success">-3 days</span>
          </div>
          <h3 className="text-2xl font-heading font-bold text-foreground">12.5</h3>
          <p className="text-sm text-muted-foreground">Avg. Time to Fill (days)</p>
        </div>

        <div className="bg-card border border-border rounded-lg p-6 shadow-brand">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-secondary/10 rounded-lg">
              <Icon name="Users" size={20} className="text-secondary" />
            </div>
            <span className="text-sm text-success">+8%</span>
          </div>
          <h3 className="text-2xl font-heading font-bold text-foreground">78%</h3>
          <p className="text-sm text-muted-foreground">Student Retention Rate</p>
        </div>

        <div className="bg-card border border-border rounded-lg p-6 shadow-brand">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-warning/10 rounded-lg">
              <Icon name="IndianRupee" size={20} className="text-warning" />
            </div>
            <span className="text-sm text-success">-15%</span>
          </div>
          <h3 className="text-2xl font-heading font-bold text-foreground">₹8,500</h3>
          <p className="text-sm text-muted-foreground">Cost per Hire</p>
        </div>
      </div>
      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Hiring Funnel */}
        <div className="bg-card border border-border rounded-lg p-6 shadow-brand">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-heading font-semibold text-foreground">Hiring Funnel</h3>
            <Icon name="BarChart3" size={20} className="text-muted-foreground" />
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={hiringMetrics}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="month" stroke="#64748B" fontSize={12} />
                <YAxis stroke="#64748B" fontSize={12} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#FFFFFF', 
                    border: '1px solid #E2E8F0',
                    borderRadius: '8px'
                  }} 
                />
                <Bar dataKey="applications" fill="#1E40AF" name="Applications" />
                <Bar dataKey="interviews" fill="#F97316" name="Interviews" />
                <Bar dataKey="hired" fill="#10B981" name="Hired" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Time to Fill */}
        <div className="bg-card border border-border rounded-lg p-6 shadow-brand">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-heading font-semibold text-foreground">Time to Fill by Position</h3>
            <Icon name="Clock" size={20} className="text-muted-foreground" />
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={timeToFillData} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis type="number" stroke="#64748B" fontSize={12} />
                <YAxis dataKey="position" type="category" stroke="#64748B" fontSize={12} width={80} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#FFFFFF', 
                    border: '1px solid #E2E8F0',
                    borderRadius: '8px'
                  }} 
                />
                <Bar dataKey="days" fill="#6366F1" name="Days" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Candidate Sources */}
        <div className="bg-card border border-border rounded-lg p-6 shadow-brand">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-heading font-semibold text-foreground">Candidate Sources</h3>
            <Icon name="PieChart" size={20} className="text-muted-foreground" />
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={candidateSourceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {candidateSourceData?.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry?.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#FFFFFF', 
                    border: '1px solid #E2E8F0',
                    borderRadius: '8px'
                  }} 
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4">
            {candidateSourceData?.map((source, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: source?.color }}
                ></div>
                <span className="text-sm text-muted-foreground">{source?.name}</span>
                <span className="text-sm font-medium text-foreground">{source?.value}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Retention Rates */}
        <div className="bg-card border border-border rounded-lg p-6 shadow-brand">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-heading font-semibold text-foreground">Student Retention</h3>
            <Icon name="TrendingUp" size={20} className="text-muted-foreground" />
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={retentionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="period" stroke="#64748B" fontSize={12} />
                <YAxis stroke="#64748B" fontSize={12} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#FFFFFF', 
                    border: '1px solid #E2E8F0',
                    borderRadius: '8px'
                  }} 
                />
                <Line 
                  type="monotone" 
                  dataKey="rate" 
                  stroke="#10B981" 
                  strokeWidth={3}
                  dot={{ fill: '#10B981', strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      {/* Performance Insights */}
      <div className="bg-card border border-border rounded-lg p-6 shadow-brand">
        <h3 className="text-lg font-heading font-semibold text-foreground mb-6">Performance Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-start space-x-3">
            <div className="p-2 bg-success/10 rounded-lg">
              <Icon name="TrendingUp" size={20} className="text-success" />
            </div>
            <div>
              <h4 className="font-medium text-foreground mb-1">Strong Performance</h4>
              <p className="text-sm text-muted-foreground">
                Your hiring success rate is 15% above industry average. Keep up the great work!
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <div className="p-2 bg-warning/10 rounded-lg">
              <Icon name="AlertTriangle" size={20} className="text-warning" />
            </div>
            <div>
              <h4 className="font-medium text-foreground mb-1">Opportunity</h4>
              <p className="text-sm text-muted-foreground">
                Consider expanding university partnerships to increase quality candidate flow.
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Icon name="Lightbulb" size={20} className="text-primary" />
            </div>
            <div>
              <h4 className="font-medium text-foreground mb-1">Recommendation</h4>
              <p className="text-sm text-muted-foreground">
                Implement structured feedback to improve student retention rates further.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;