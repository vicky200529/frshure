import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import Icon from '../../../components/AppIcon';


const EarningsChart = () => {
  const [viewType, setViewType] = useState('monthly');
  const [chartType, setChartType] = useState('bar');

  const monthlyData = [
    { period: 'Jan 2024', earnings: 12500, jobs: 8, hours: 45 },
    { period: 'Feb 2024', earnings: 18200, jobs: 12, hours: 62 },
    { period: 'Mar 2024', earnings: 22800, jobs: 15, hours: 78 },
    { period: 'Apr 2024', earnings: 19500, jobs: 11, hours: 58 },
    { period: 'May 2024', earnings: 25600, jobs: 18, hours: 85 },
    { period: 'Jun 2024', earnings: 31200, jobs: 22, hours: 95 },
    { period: 'Jul 2024', earnings: 28900, jobs: 19, hours: 88 },
    { period: 'Aug 2024', earnings: 34500, jobs: 25, hours: 102 },
    { period: 'Sep 2024', earnings: 38200, jobs: 28, hours: 115 }
  ];

  const quarterlyData = [
    { period: 'Q1 2024', earnings: 53500, jobs: 35, hours: 185 },
    { period: 'Q2 2024', earnings: 76300, jobs: 51, hours: 238 },
    { period: 'Q3 2024', earnings: 101600, jobs: 72, hours: 305 }
  ];

  const currentData = viewType === 'monthly' ? monthlyData : quarterlyData;

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-brand-lg">
          <p className="font-medium text-foreground">{label}</p>
          <p className="text-primary">
            <span className="font-medium">₹{payload?.[0]?.value?.toLocaleString('en-IN')}</span>
          </p>
          <p className="text-sm text-muted-foreground">
            {payload?.[0]?.payload?.jobs} jobs completed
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
          <h3 className="text-lg font-heading font-semibold text-foreground">Earnings Progression</h3>
          <p className="text-sm text-muted-foreground">Track your income growth over time</p>
        </div>
        
        <div className="flex items-center space-x-2 mt-4 sm:mt-0">
          <div className="flex bg-muted rounded-lg p-1">
            <button
              onClick={() => setViewType('monthly')}
              className={`px-3 py-1 text-sm font-medium rounded-md transition-brand ${
                viewType === 'monthly' ?'bg-primary text-primary-foreground' :'text-muted-foreground hover:text-foreground'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setViewType('quarterly')}
              className={`px-3 py-1 text-sm font-medium rounded-md transition-brand ${
                viewType === 'quarterly' ?'bg-primary text-primary-foreground' :'text-muted-foreground hover:text-foreground'
              }`}
            >
              Quarterly
            </button>
          </div>
          
          <div className="flex bg-muted rounded-lg p-1">
            <button
              onClick={() => setChartType('bar')}
              className={`p-2 rounded-md transition-brand ${
                chartType === 'bar' ?'bg-primary text-primary-foreground' :'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon name="BarChart3" size={16} />
            </button>
            <button
              onClick={() => setChartType('line')}
              className={`p-2 rounded-md transition-brand ${
                chartType === 'line' ?'bg-primary text-primary-foreground' :'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon name="TrendingUp" size={16} />
            </button>
          </div>
        </div>
      </div>
      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'bar' ? (
            <BarChart data={currentData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="period" 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
              />
              <YAxis 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
                tickFormatter={(value) => `₹${(value / 1000)?.toFixed(0)}k`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar 
                dataKey="earnings" 
                fill="var(--color-primary)"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          ) : (
            <LineChart data={currentData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="period" 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
              />
              <YAxis 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
                tickFormatter={(value) => `₹${(value / 1000)?.toFixed(0)}k`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line 
                type="monotone" 
                dataKey="earnings" 
                stroke="var(--color-primary)"
                strokeWidth={3}
                dot={{ fill: 'var(--color-primary)', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: 'var(--color-primary)', strokeWidth: 2 }}
              />
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-border">
        <div className="text-center">
          <p className="text-2xl font-bold text-primary">
            ₹{currentData?.[currentData?.length - 1]?.earnings?.toLocaleString('en-IN')}
          </p>
          <p className="text-sm text-muted-foreground">Latest {viewType?.slice(0, -2)}</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-accent">
            {currentData?.reduce((sum, item) => sum + item?.jobs, 0)}
          </p>
          <p className="text-sm text-muted-foreground">Total Jobs</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-secondary">
            {currentData?.reduce((sum, item) => sum + item?.hours, 0)}
          </p>
          <p className="text-sm text-muted-foreground">Total Hours</p>
        </div>
      </div>
    </div>
  );
};

export default EarningsChart;