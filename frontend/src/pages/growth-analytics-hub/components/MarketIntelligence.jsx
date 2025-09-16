import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MarketIntelligence = () => {
  const [selectedCity, setSelectedCity] = useState('bangalore');
  const [selectedRole, setSelectedRole] = useState('frontend');

  const cityData = {
    bangalore: {
      name: 'Bangalore',
      roles: [
        { role: 'Frontend Developer', junior: 450000, mid: 850000, senior: 1500000, demand: 85 },
        { role: 'Backend Developer', junior: 500000, mid: 950000, senior: 1700000, demand: 80 },
        { role: 'Full Stack Developer', junior: 550000, mid: 1000000, senior: 1800000, demand: 90 },
        { role: 'Product Manager', junior: 800000, mid: 1400000, senior: 2200000, demand: 75 },
        { role: 'Data Scientist', junior: 700000, mid: 1200000, senior: 2000000, demand: 70 }
      ]
    },
    mumbai: {
      name: 'Mumbai',
      roles: [
        { role: 'Frontend Developer', junior: 420000, mid: 800000, senior: 1400000, demand: 80 },
        { role: 'Backend Developer', junior: 480000, mid: 900000, senior: 1600000, demand: 75 },
        { role: 'Full Stack Developer', junior: 520000, mid: 950000, senior: 1700000, demand: 85 },
        { role: 'Product Manager', junior: 750000, mid: 1300000, senior: 2100000, demand: 70 },
        { role: 'Data Scientist', junior: 650000, mid: 1100000, senior: 1900000, demand: 65 }
      ]
    },
    delhi: {
      name: 'Delhi NCR',
      roles: [
        { role: 'Frontend Developer', junior: 400000, mid: 750000, senior: 1300000, demand: 75 },
        { role: 'Backend Developer', junior: 450000, mid: 850000, senior: 1500000, demand: 70 },
        { role: 'Full Stack Developer', junior: 500000, mid: 900000, senior: 1600000, demand: 80 },
        { role: 'Product Manager', junior: 700000, mid: 1200000, senior: 2000000, demand: 65 },
        { role: 'Data Scientist', junior: 600000, mid: 1000000, senior: 1800000, demand: 60 }
      ]
    }
  };

  const skillDemandTrends = [
    { skill: 'React.js', current: 90, projected: 95, growth: 5 },
    { skill: 'Node.js', current: 85, projected: 88, growth: 3 },
    { skill: 'Python', current: 80, projected: 90, growth: 10 },
    { skill: 'TypeScript', current: 70, projected: 85, growth: 15 },
    { skill: 'AWS', current: 75, projected: 88, growth: 13 },
    { skill: 'Docker', current: 65, projected: 80, growth: 15 },
    { skill: 'GraphQL', current: 45, projected: 65, growth: 20 },
    { skill: 'Next.js', current: 60, projected: 78, growth: 18 }
  ];

  const industryGrowth = [
    { industry: 'FinTech', growth: 25, jobs: 1200, avgSalary: 1400000 },
    { industry: 'E-commerce', growth: 18, jobs: 2800, avgSalary: 1200000 },
    { industry: 'HealthTech', growth: 22, jobs: 800, avgSalary: 1300000 },
    { industry: 'EdTech', growth: 15, jobs: 600, avgSalary: 1100000 },
    { industry: 'Gaming', growth: 30, jobs: 400, avgSalary: 1500000 },
    { industry: 'AI/ML', growth: 35, jobs: 900, avgSalary: 1800000 }
  ];

  const currentCityData = cityData?.[selectedCity];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-brand-lg">
          <p className="font-medium text-foreground">{label}</p>
          <div className="space-y-1">
            {payload?.map((entry, index) => (
              <p key={index} className="text-sm" style={{ color: entry?.color }}>
                {entry?.name}: ₹{(entry?.value / 100000)?.toFixed(1)}L
              </p>
            ))}
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <div>
          <h3 className="text-lg font-heading font-semibold text-foreground">Market Intelligence</h3>
          <p className="text-sm text-muted-foreground">Salary benchmarks and industry insights across major Indian cities</p>
        </div>
        
        <div className="flex items-center space-x-2 mt-4 sm:mt-0">
          <div className="flex bg-muted rounded-lg p-1">
            {Object.entries(cityData)?.map(([key, city]) => (
              <button
                key={key}
                onClick={() => setSelectedCity(key)}
                className={`px-3 py-1 text-sm font-medium rounded-md transition-brand ${
                  selectedCity === key
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {city?.name}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        {/* Salary Benchmarks */}
        <div className="space-y-4">
          <h4 className="font-medium text-foreground">Salary Benchmarks - {currentCityData?.name}</h4>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={currentCityData?.roles} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis 
                  dataKey="role" 
                  stroke="var(--color-muted-foreground)"
                  fontSize={10}
                  angle={-45}
                  textAnchor="end"
                  height={80}
                />
                <YAxis 
                  stroke="var(--color-muted-foreground)"
                  fontSize={12}
                  tickFormatter={(value) => `₹${(value / 100000)?.toFixed(0)}L`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="junior" fill="var(--color-accent)" name="Junior" radius={[2, 2, 0, 0]} />
                <Bar dataKey="mid" fill="var(--color-primary)" name="Mid-level" radius={[2, 2, 0, 0]} />
                <Bar dataKey="senior" fill="var(--color-secondary)" name="Senior" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          
          <div className="flex items-center justify-center space-x-6 text-xs">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-accent rounded-full"></div>
              <span className="text-muted-foreground">Junior (0-2 years)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-primary rounded-full"></div>
              <span className="text-muted-foreground">Mid-level (2-5 years)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-secondary rounded-full"></div>
              <span className="text-muted-foreground">Senior (5+ years)</span>
            </div>
          </div>
        </div>

        {/* Skill Demand Trends */}
        <div className="space-y-4">
          <h4 className="font-medium text-foreground">Skill Demand Forecasting</h4>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {skillDemandTrends?.map((skill, index) => (
              <div key={skill?.skill} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-sm text-foreground">{skill?.skill}</span>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      skill?.growth >= 15 ? 'bg-success text-success-foreground' :
                      skill?.growth >= 10 ? 'bg-warning text-warning-foreground': 'bg-muted-foreground text-white'
                    }`}>
                      +{skill?.growth}%
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-muted-foreground">Current</span>
                    <div className="flex-1 bg-background rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all duration-300"
                        style={{ width: `${skill?.current}%` }}
                      ></div>
                    </div>
                    <span className="text-xs text-muted-foreground w-8">{skill?.current}%</span>
                  </div>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className="text-xs text-muted-foreground">2025</span>
                    <div className="flex-1 bg-background rounded-full h-2">
                      <div 
                        className="bg-secondary h-2 rounded-full transition-all duration-300"
                        style={{ width: `${skill?.projected}%` }}
                      ></div>
                    </div>
                    <span className="text-xs text-muted-foreground w-8">{skill?.projected}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Industry Growth Projections */}
      <div className="border-t border-border pt-6">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-medium text-foreground">Industry Growth Projections</h4>
          <Button variant="outline" size="sm">
            <Icon name="Download" size={16} className="mr-2" />
            Export Report
          </Button>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {industryGrowth?.map((industry, index) => (
            <div key={industry?.industry} className="bg-muted rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h5 className="font-medium text-foreground">{industry?.industry}</h5>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  industry?.growth >= 25 ? 'bg-success text-success-foreground' :
                  industry?.growth >= 20 ? 'bg-warning text-warning-foreground': 'bg-primary text-primary-foreground'
                }`}>
                  +{industry?.growth}%
                </span>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Open Jobs</span>
                  <span className="text-sm font-medium text-foreground">{industry?.jobs?.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Avg Salary</span>
                  <span className="text-sm font-medium text-foreground">₹{(industry?.avgSalary / 100000)?.toFixed(1)}L</span>
                </div>
              </div>
              
              <div className="mt-3 pt-3 border-t border-border">
                <div className="w-full bg-background rounded-full h-2">
                  <div 
                    className="bg-primary h-2 rounded-full transition-all duration-300"
                    style={{ width: `${Math.min(industry?.growth * 2, 100)}%` }}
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

export default MarketIntelligence;