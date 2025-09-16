import React, { useState } from 'react';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CareerTrajectoryPlanner = () => {
  const [selectedPath, setSelectedPath] = useState('frontend');
  const [timeHorizon, setTimeHorizon] = useState('2years');

  const careerPaths = {
    frontend: {
      title: 'Frontend Developer',
      icon: 'Monitor',
      color: 'var(--color-primary)',
      currentLevel: 'Junior',
      data: [
        { year: '2024', salary: 450000, experience: 1, confidence: 95 },
        { year: '2025', salary: 650000, experience: 2, confidence: 85 },
        { year: '2026', salary: 850000, experience: 3, confidence: 75 },
        { year: '2027', salary: 1200000, experience: 4, confidence: 65 },
        { year: '2028', salary: 1500000, experience: 5, confidence: 55 }
      ],
      milestones: [
        { year: '2024', title: 'Master React Ecosystem', status: 'in-progress' },
        { year: '2025', title: 'Lead Small Projects', status: 'planned' },
        { year: '2026', title: 'Senior Developer Role', status: 'planned' },
        { year: '2027', title: 'Tech Lead Position', status: 'planned' }
      ]
    },
    fullstack: {
      title: 'Full Stack Developer',
      icon: 'Code',
      color: 'var(--color-secondary)',
      currentLevel: 'Junior',
      data: [
        { year: '2024', salary: 500000, experience: 1, confidence: 90 },
        { year: '2025', salary: 750000, experience: 2, confidence: 80 },
        { year: '2026', salary: 1000000, experience: 3, confidence: 70 },
        { year: '2027', salary: 1400000, experience: 4, confidence: 60 },
        { year: '2028', salary: 1800000, experience: 5, confidence: 50 }
      ],
      milestones: [
        { year: '2024', title: 'Backend Proficiency', status: 'in-progress' },
        { year: '2025', title: 'Database Expertise', status: 'planned' },
        { year: '2026', title: 'Architecture Skills', status: 'planned' },
        { year: '2027', title: 'Team Leadership', status: 'planned' }
      ]
    },
    product: {
      title: 'Product Manager',
      icon: 'Briefcase',
      color: 'var(--color-accent)',
      currentLevel: 'Associate',
      data: [
        { year: '2024', salary: 600000, experience: 1, confidence: 80 },
        { year: '2025', salary: 900000, experience: 2, confidence: 70 },
        { year: '2026', salary: 1300000, experience: 3, confidence: 60 },
        { year: '2027', salary: 1800000, experience: 4, confidence: 50 },
        { year: '2028', salary: 2200000, experience: 5, confidence: 40 }
      ],
      milestones: [
        { year: '2024', title: 'Product Analytics', status: 'in-progress' },
        { year: '2025', title: 'User Research Skills', status: 'planned' },
        { year: '2026', title: 'Product Strategy', status: 'planned' },
        { year: '2027', title: 'Senior PM Role', status: 'planned' }
      ]
    }
  };

  const currentPath = careerPaths?.[selectedPath];
  const filteredData = timeHorizon === '2years' ? currentPath?.data?.slice(0, 2) : 
                     timeHorizon === '3years' ? currentPath?.data?.slice(0, 3) : currentPath?.data;

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-brand-lg">
          <p className="font-medium text-foreground">{label}</p>
          <p className="text-primary">
            <span className="font-medium">₹{(payload?.[0]?.value / 100000)?.toFixed(1)}L</span>
          </p>
          <p className="text-sm text-muted-foreground">
            {payload?.[0]?.payload?.experience} years experience
          </p>
          <p className="text-sm text-accent">
            {payload?.[0]?.payload?.confidence}% confidence
          </p>
        </div>
      );
    }
    return null;
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-success bg-success/10';
      case 'in-progress': return 'text-warning bg-warning/10';
      case 'planned': return 'text-muted-foreground bg-muted';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return 'CheckCircle';
      case 'in-progress': return 'Clock';
      case 'planned': return 'Circle';
      default: return 'Circle';
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <div>
          <h3 className="text-lg font-heading font-semibold text-foreground">Career Trajectory Planner</h3>
          <p className="text-sm text-muted-foreground">AI-powered career path predictions based on market trends</p>
        </div>
        
        <div className="flex items-center space-x-2 mt-4 sm:mt-0">
          <div className="flex bg-muted rounded-lg p-1">
            <button
              onClick={() => setTimeHorizon('2years')}
              className={`px-3 py-1 text-sm font-medium rounded-md transition-brand ${
                timeHorizon === '2years' ?'bg-primary text-primary-foreground' :'text-muted-foreground hover:text-foreground'
              }`}
            >
              2Y
            </button>
            <button
              onClick={() => setTimeHorizon('3years')}
              className={`px-3 py-1 text-sm font-medium rounded-md transition-brand ${
                timeHorizon === '3years' ?'bg-primary text-primary-foreground' :'text-muted-foreground hover:text-foreground'
              }`}
            >
              3Y
            </button>
            <button
              onClick={() => setTimeHorizon('5years')}
              className={`px-3 py-1 text-sm font-medium rounded-md transition-brand ${
                timeHorizon === '5years' ?'bg-primary text-primary-foreground' :'text-muted-foreground hover:text-foreground'
              }`}
            >
              5Y
            </button>
          </div>
        </div>
      </div>
      {/* Career Path Selection */}
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        {Object.entries(careerPaths)?.map(([key, path]) => (
          <button
            key={key}
            onClick={() => setSelectedPath(key)}
            className={`p-4 rounded-lg border-2 transition-brand text-left ${
              selectedPath === key
                ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
            }`}
          >
            <div className="flex items-center space-x-3 mb-2">
              <div className={`p-2 rounded-lg ${selectedPath === key ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                <Icon name={path?.icon} size={20} />
              </div>
              <div>
                <h4 className="font-medium text-foreground">{path?.title}</h4>
                <p className="text-sm text-muted-foreground">Current: {path?.currentLevel}</p>
              </div>
            </div>
            <p className="text-sm text-primary font-medium">
              ₹{(path?.data?.[0]?.salary / 100000)?.toFixed(1)}L → ₹{(path?.data?.[path?.data?.length - 1]?.salary / 100000)?.toFixed(1)}L
            </p>
          </button>
        ))}
      </div>
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Salary Projection Chart */}
        <div className="space-y-4">
          <h4 className="font-medium text-foreground">Salary Projection</h4>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={filteredData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis 
                  dataKey="year" 
                  stroke="var(--color-muted-foreground)"
                  fontSize={12}
                />
                <YAxis 
                  stroke="var(--color-muted-foreground)"
                  fontSize={12}
                  tickFormatter={(value) => `₹${(value / 100000)?.toFixed(1)}L`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="salary"
                  stroke={currentPath?.color}
                  fill={currentPath?.color}
                  fillOpacity={0.2}
                  strokeWidth={3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          
          <div className="bg-muted rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Projected Growth</span>
              <span className="text-sm font-medium text-success">
                +{(((filteredData?.[filteredData?.length - 1]?.salary - filteredData?.[0]?.salary) / filteredData?.[0]?.salary) * 100)?.toFixed(0)}%
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Confidence Level</span>
              <span className="text-sm font-medium text-primary">
                {filteredData?.[filteredData?.length - 1]?.confidence}%
              </span>
            </div>
          </div>
        </div>

        {/* Career Milestones */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-medium text-foreground">Career Milestones</h4>
            <Button variant="outline" size="sm">
              <Icon name="Plus" size={16} className="mr-2" />
              Add Goal
            </Button>
          </div>
          
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {currentPath?.milestones?.map((milestone, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 bg-muted rounded-lg">
                <div className={`p-1 rounded-full ${getStatusColor(milestone?.status)}`}>
                  <Icon name={getStatusIcon(milestone?.status)} size={16} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h5 className="font-medium text-sm text-foreground">{milestone?.title}</h5>
                    <span className="text-xs text-muted-foreground">{milestone?.year}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(milestone?.status)}`}>
                      {milestone?.status?.replace('-', ' ')}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="border-t border-border pt-4">
            <div className="grid grid-cols-2 gap-4">
              <Button variant="outline" fullWidth>
                <Icon name="BookOpen" size={16} className="mr-2" />
                Learning Path
              </Button>
              <Button variant="default" fullWidth>
                <Icon name="Target" size={16} className="mr-2" />
                Set Goals
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CareerTrajectoryPlanner;