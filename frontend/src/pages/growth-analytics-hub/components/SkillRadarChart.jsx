import React, { useState } from 'react';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, Tooltip } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SkillRadarChart = () => {
  const [selectedCategory, setSelectedCategory] = useState('technical');

  const skillCategories = {
    technical: [
      { skill: 'React.js', current: 85, market: 90, fullMark: 100 },
      { skill: 'Node.js', current: 75, market: 85, fullMark: 100 },
      { skill: 'Python', current: 70, market: 80, fullMark: 100 },
      { skill: 'Database', current: 65, market: 75, fullMark: 100 },
      { skill: 'DevOps', current: 45, market: 70, fullMark: 100 },
      { skill: 'Mobile Dev', current: 40, market: 65, fullMark: 100 }
    ],
    soft: [
      { skill: 'Communication', current: 88, market: 85, fullMark: 100 },
      { skill: 'Leadership', current: 72, market: 80, fullMark: 100 },
      { skill: 'Problem Solving', current: 85, market: 90, fullMark: 100 },
      { skill: 'Time Management', current: 78, market: 75, fullMark: 100 },
      { skill: 'Teamwork', current: 82, market: 85, fullMark: 100 },
      { skill: 'Adaptability', current: 75, market: 80, fullMark: 100 }
    ],
    industry: [
      { skill: 'E-commerce', current: 80, market: 85, fullMark: 100 },
      { skill: 'FinTech', current: 65, market: 90, fullMark: 100 },
      { skill: 'HealthTech', current: 45, market: 75, fullMark: 100 },
      { skill: 'EdTech', current: 70, market: 80, fullMark: 100 },
      { skill: 'Gaming', current: 35, market: 60, fullMark: 100 },
      { skill: 'AI/ML', current: 55, market: 95, fullMark: 100 }
    ]
  };

  const currentData = skillCategories?.[selectedCategory];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-brand-lg">
          <p className="font-medium text-foreground mb-2">{label}</p>
          <div className="space-y-1">
            <p className="text-sm">
              <span className="text-primary">Your Level: {payload?.[0]?.value}%</span>
            </p>
            <p className="text-sm">
              <span className="text-secondary">Market Demand: {payload?.[1]?.value}%</span>
            </p>
          </div>
        </div>
      );
    }
    return null;
  };

  const getSkillGap = () => {
    return currentData?.map(skill => ({
      ...skill,
      gap: skill?.market - skill?.current
    }))?.sort((a, b) => b?.gap - a?.gap);
  };

  const skillGaps = getSkillGap();

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <div>
          <h3 className="text-lg font-heading font-semibold text-foreground">Skill Development Radar</h3>
          <p className="text-sm text-muted-foreground">Compare your skills with market demands</p>
        </div>
        
        <div className="flex bg-muted rounded-lg p-1 mt-4 sm:mt-0">
          <button
            onClick={() => setSelectedCategory('technical')}
            className={`px-3 py-2 text-sm font-medium rounded-md transition-brand ${
              selectedCategory === 'technical' ?'bg-primary text-primary-foreground' :'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Icon name="Code" size={16} className="mr-2" />
            Technical
          </button>
          <button
            onClick={() => setSelectedCategory('soft')}
            className={`px-3 py-2 text-sm font-medium rounded-md transition-brand ${
              selectedCategory === 'soft' ?'bg-primary text-primary-foreground' :'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Icon name="Users" size={16} className="mr-2" />
            Soft Skills
          </button>
          <button
            onClick={() => setSelectedCategory('industry')}
            className={`px-3 py-2 text-sm font-medium rounded-md transition-brand ${
              selectedCategory === 'industry' ?'bg-primary text-primary-foreground' :'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Icon name="Building" size={16} className="mr-2" />
            Industry
          </button>
        </div>
      </div>
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={currentData} margin={{ top: 20, right: 30, bottom: 20, left: 30 }}>
              <PolarGrid stroke="var(--color-border)" />
              <PolarAngleAxis 
                dataKey="skill" 
                tick={{ fontSize: 12, fill: 'var(--color-muted-foreground)' }}
              />
              <PolarRadiusAxis 
                angle={90} 
                domain={[0, 100]}
                tick={{ fontSize: 10, fill: 'var(--color-muted-foreground)' }}
              />
              <Radar
                name="Your Level"
                dataKey="current"
                stroke="var(--color-primary)"
                fill="var(--color-primary)"
                fillOpacity={0.2}
                strokeWidth={2}
              />
              <Radar
                name="Market Demand"
                dataKey="market"
                stroke="var(--color-secondary)"
                fill="var(--color-secondary)"
                fillOpacity={0.1}
                strokeWidth={2}
                strokeDasharray="5 5"
              />
              <Tooltip content={<CustomTooltip />} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-medium text-foreground">Skill Gap Analysis</h4>
            <div className="flex items-center space-x-4 text-xs">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-primary rounded-full mr-2"></div>
                <span className="text-muted-foreground">Your Level</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 border-2 border-secondary rounded-full mr-2"></div>
                <span className="text-muted-foreground">Market Demand</span>
              </div>
            </div>
          </div>
          
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {skillGaps?.map((skill, index) => (
              <div key={skill?.skill} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium text-sm text-foreground">{skill?.skill}</span>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      skill?.gap > 15 ? 'bg-error text-error-foreground' :
                      skill?.gap > 5 ? 'bg-warning text-warning-foreground': 'bg-success text-success-foreground'
                    }`}>
                      {skill?.gap > 0 ? `+${skill?.gap}%` : `${skill?.gap}%`} gap
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="flex-1 bg-background rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all duration-300"
                        style={{ width: `${skill?.current}%` }}
                      ></div>
                    </div>
                    <span className="text-xs text-muted-foreground w-8">{skill?.current}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <Button variant="outline" fullWidth className="mt-4">
            <Icon name="Target" size={16} className="mr-2" />
            Create Learning Plan
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SkillRadarChart;