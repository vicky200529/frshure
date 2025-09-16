import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import Icon from '../../../components/AppIcon';


const ApplicationSuccessMetrics = () => {
  const [timeRange, setTimeRange] = useState('3months');

  const applicationData = [
    { name: 'Successful', value: 45, color: 'var(--color-success)' },
    { name: 'In Progress', value: 28, color: 'var(--color-warning)' },
    { name: 'Rejected', value: 18, color: 'var(--color-error)' },
    { name: 'Withdrawn', value: 9, color: 'var(--color-muted-foreground)' }
  ];

  const conversionFunnelData = [
    { stage: 'Applications', count: 156, percentage: 100 },
    { stage: 'Profile Views', count: 124, percentage: 79 },
    { stage: 'Interviews', count: 67, percentage: 43 },
    { stage: 'Final Rounds', count: 34, percentage: 22 },
    { stage: 'Offers', count: 18, percentage: 12 }
  ];

  const monthlyTrends = [
    { month: 'Jun', applications: 42, interviews: 18, offers: 5 },
    { month: 'Jul', applications: 38, interviews: 22, offers: 7 },
    { month: 'Aug', applications: 45, interviews: 25, offers: 8 },
    { month: 'Sep', applications: 31, interviews: 22, offers: 6 }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-brand-lg">
          <p className="font-medium text-foreground">{payload?.[0]?.name}</p>
          <p className="text-primary">
            <span className="font-medium">{payload?.[0]?.value} applications</span>
          </p>
          <p className="text-sm text-muted-foreground">
            {((payload?.[0]?.value / 156) * 100)?.toFixed(1)}% of total
          </p>
        </div>
      );
    }
    return null;
  };

  const totalApplications = applicationData?.reduce((sum, item) => sum + item?.value, 0);
  const successRate = ((applicationData?.[0]?.value / totalApplications) * 100)?.toFixed(1);

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <div>
          <h3 className="text-lg font-heading font-semibold text-foreground">Application Success Metrics</h3>
          <p className="text-sm text-muted-foreground">Track your job application performance</p>
        </div>
        
        <div className="flex bg-muted rounded-lg p-1 mt-4 sm:mt-0">
          <button
            onClick={() => setTimeRange('1month')}
            className={`px-3 py-1 text-sm font-medium rounded-md transition-brand ${
              timeRange === '1month' ?'bg-primary text-primary-foreground' :'text-muted-foreground hover:text-foreground'
            }`}
          >
            1M
          </button>
          <button
            onClick={() => setTimeRange('3months')}
            className={`px-3 py-1 text-sm font-medium rounded-md transition-brand ${
              timeRange === '3months' ?'bg-primary text-primary-foreground' :'text-muted-foreground hover:text-foreground'
            }`}
          >
            3M
          </button>
          <button
            onClick={() => setTimeRange('6months')}
            className={`px-3 py-1 text-sm font-medium rounded-md transition-brand ${
              timeRange === '6months' ?'bg-primary text-primary-foreground' :'text-muted-foreground hover:text-foreground'
            }`}
          >
            6M
          </button>
        </div>
      </div>
      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        {/* Success Rate Pie Chart */}
        <div className="space-y-4">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={applicationData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {applicationData?.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry?.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            {applicationData?.map((item, index) => (
              <div key={item?.name} className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: item?.color }}
                ></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">{item?.name}</p>
                  <p className="text-xs text-muted-foreground">{item?.value} ({((item?.value / totalApplications) * 100)?.toFixed(1)}%)</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Key Metrics */}
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-muted rounded-lg p-4 text-center">
              <div className="flex items-center justify-center mb-2">
                <Icon name="Target" size={20} className="text-success" />
              </div>
              <p className="text-2xl font-bold text-success">{successRate}%</p>
              <p className="text-sm text-muted-foreground">Success Rate</p>
            </div>
            <div className="bg-muted rounded-lg p-4 text-center">
              <div className="flex items-center justify-center mb-2">
                <Icon name="Clock" size={20} className="text-primary" />
              </div>
              <p className="text-2xl font-bold text-primary">5.2</p>
              <p className="text-sm text-muted-foreground">Avg Response Days</p>
            </div>
          </div>
          
          <div className="bg-muted rounded-lg p-4">
            <h4 className="font-medium text-foreground mb-3">Conversion Funnel</h4>
            <div className="space-y-2">
              {conversionFunnelData?.map((stage, index) => (
                <div key={stage?.stage} className="flex items-center justify-between">
                  <span className="text-sm text-foreground">{stage?.stage}</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-20 bg-background rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all duration-300"
                        style={{ width: `${stage?.percentage}%` }}
                      ></div>
                    </div>
                    <span className="text-sm text-muted-foreground w-8">{stage?.count}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* Monthly Trends */}
      <div className="border-t border-border pt-6">
        <h4 className="font-medium text-foreground mb-4">Monthly Application Trends</h4>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyTrends} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="month" 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
              />
              <YAxis 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'var(--color-card)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '8px'
                }}
              />
              <Bar dataKey="applications" fill="var(--color-primary)" radius={[2, 2, 0, 0]} />
              <Bar dataKey="interviews" fill="var(--color-secondary)" radius={[2, 2, 0, 0]} />
              <Bar dataKey="offers" fill="var(--color-success)" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        
        <div className="flex items-center justify-center space-x-6 mt-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-primary rounded-full"></div>
            <span className="text-sm text-muted-foreground">Applications</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-secondary rounded-full"></div>
            <span className="text-sm text-muted-foreground">Interviews</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-success rounded-full"></div>
            <span className="text-sm text-muted-foreground">Offers</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApplicationSuccessMetrics;