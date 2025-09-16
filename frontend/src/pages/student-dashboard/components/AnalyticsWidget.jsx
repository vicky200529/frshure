import React from 'react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, LineChart, Line } from 'recharts';
import Icon from '../../../components/AppIcon';

const AnalyticsWidget = ({ weeklyData, performanceMetrics }) => {
  return (
    <div className="bg-card rounded-xl border border-border shadow-brand">
      <div className="p-6 border-b border-border">
        <h2 className="text-xl font-heading font-bold text-foreground mb-1">Weekly Performance</h2>
        <p className="text-muted-foreground text-sm">Your activity and success metrics</p>
      </div>
      <div className="p-6 space-y-6">
        {/* Key Metrics */}
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mx-auto mb-2">
              <Icon name="Send" size={20} className="text-blue-600" />
            </div>
            <p className="text-2xl font-bold text-foreground">{performanceMetrics?.applicationsSent}</p>
            <p className="text-xs text-muted-foreground">Applications</p>
          </div>
          
          <div className="text-center">
            <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center mx-auto mb-2">
              <Icon name="MessageSquare" size={20} className="text-green-600" />
            </div>
            <p className="text-2xl font-bold text-foreground">{performanceMetrics?.responseRate}%</p>
            <p className="text-xs text-muted-foreground">Response Rate</p>
          </div>
          
          <div className="text-center">
            <div className="w-12 h-12 bg-orange-50 rounded-lg flex items-center justify-center mx-auto mb-2">
              <Icon name="TrendingUp" size={20} className="text-orange-600" />
            </div>
            <p className="text-2xl font-bold text-foreground">₹{performanceMetrics?.weeklyEarnings?.toLocaleString()}</p>
            <p className="text-xs text-muted-foreground">This Week</p>
          </div>
        </div>
        
        {/* Earnings Trend Chart */}
        <div>
          <h3 className="font-semibold text-foreground mb-3">Earnings Trend</h3>
          <div className="w-full h-32" aria-label="Weekly Earnings Trend">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weeklyData}>
                <XAxis 
                  dataKey="day" 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: '#64748B' }}
                />
                <YAxis hide />
                <Line 
                  type="monotone" 
                  dataKey="earnings" 
                  stroke="#1E40AF" 
                  strokeWidth={2}
                  dot={{ fill: '#1E40AF', strokeWidth: 2, r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        {/* Application Activity */}
        <div>
          <h3 className="font-semibold text-foreground mb-3">Application Activity</h3>
          <div className="w-full h-32" aria-label="Daily Application Activity">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <XAxis 
                  dataKey="day" 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: '#64748B' }}
                />
                <YAxis hide />
                <Bar 
                  dataKey="applications" 
                  fill="#10B981" 
                  radius={[2, 2, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div className="pt-4 border-t border-border">
          <button className="w-full py-2 text-primary hover:text-primary/80 text-sm font-medium transition-brand">
            View Detailed Analytics
          </button>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsWidget;