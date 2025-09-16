import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const GoalTracker = () => {
  const [activeTab, setActiveTab] = useState('active');
  const [showAddGoal, setShowAddGoal] = useState(false);
  const [newGoal, setNewGoal] = useState({
    title: '',
    type: 'earning',
    target: '',
    deadline: '',
    description: ''
  });

  const goals = [
    {
      id: 1,
      title: 'Earn ₹2,00,000 by Year End',
      type: 'earning',
      target: 200000,
      current: 145000,
      deadline: '2024-12-31',
      status: 'active',
      progress: 72.5,
      icon: 'DollarSign',
      color: 'text-success bg-success/10'
    },
    {
      id: 2,
      title: 'Complete 50 Projects',
      type: 'project',
      target: 50,
      current: 38,
      deadline: '2024-12-31',
      status: 'active',
      progress: 76,
      icon: 'Briefcase',
      color: 'text-primary bg-primary/10'
    },
    {
      id: 3,
      title: 'Learn TypeScript',
      type: 'skill',
      target: 100,
      current: 85,
      deadline: '2024-10-30',
      status: 'active',
      progress: 85,
      icon: 'Code',
      color: 'text-secondary bg-secondary/10'
    },
    {
      id: 4,
      title: 'Achieve 4.8+ Rating',
      type: 'rating',
      target: 4.8,
      current: 4.6,
      deadline: '2024-11-15',
      status: 'active',
      progress: 95.8,
      icon: 'Star',
      color: 'text-warning bg-warning/10'
    },
    {
      id: 5,
      title: 'Build Portfolio Website',
      type: 'milestone',
      target: 1,
      current: 1,
      deadline: '2024-08-15',
      status: 'completed',
      progress: 100,
      icon: 'Globe',
      color: 'text-accent bg-accent/10',
      completedDate: '2024-08-10'
    },
    {
      id: 6,
      title: 'Get First Client Review',
      type: 'milestone',
      target: 1,
      current: 1,
      deadline: '2024-06-30',
      status: 'completed',
      progress: 100,
      icon: 'MessageSquare',
      color: 'text-trust bg-trust/10',
      completedDate: '2024-06-20'
    }
  ];

  const activeGoals = goals?.filter(goal => goal?.status === 'active');
  const completedGoals = goals?.filter(goal => goal?.status === 'completed');
  const currentGoals = activeTab === 'active' ? activeGoals : completedGoals;

  const goalTypes = [
    { value: 'earning', label: 'Earning Target', icon: 'DollarSign' },
    { value: 'project', label: 'Project Count', icon: 'Briefcase' },
    { value: 'skill', label: 'Skill Mastery', icon: 'Code' },
    { value: 'rating', label: 'Rating Goal', icon: 'Star' },
    { value: 'milestone', label: 'Milestone', icon: 'Flag' }
  ];

  const formatGoalValue = (goal) => {
    switch (goal?.type) {
      case 'earning':
        return `₹${goal?.current?.toLocaleString()} / ₹${goal?.target?.toLocaleString()}`;
      case 'rating':
        return `${goal?.current} / ${goal?.target}`;
      default:
        return `${goal?.current} / ${goal?.target}`;
    }
  };

  const getDaysRemaining = (deadline) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getProgressColor = (progress) => {
    if (progress >= 90) return 'bg-success';
    if (progress >= 70) return 'bg-primary';
    if (progress >= 50) return 'bg-warning';
    return 'bg-error';
  };

  const handleAddGoal = () => {
    // Handle goal creation logic here
    console.log('New goal:', newGoal);
    setShowAddGoal(false);
    setNewGoal({ title: '', type: 'earning', target: '', deadline: '', description: '' });
  };

  const AddGoalModal = () => {
    if (!showAddGoal) return null;

    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-card rounded-lg border border-border p-6 max-w-md w-full max-h-[90vh] overflow-y-auto">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-heading font-semibold text-foreground">Add New Goal</h3>
            <button
              onClick={() => setShowAddGoal(false)}
              className="p-2 hover:bg-muted rounded-lg transition-brand"
            >
              <Icon name="X" size={20} />
            </button>
          </div>
          
          <div className="space-y-4">
            <Input
              label="Goal Title"
              type="text"
              placeholder="Enter your goal title"
              value={newGoal?.title}
              onChange={(e) => setNewGoal({ ...newGoal, title: e?.target?.value })}
              required
            />
            
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Goal Type</label>
              <div className="grid grid-cols-2 gap-2">
                {goalTypes?.map((type) => (
                  <button
                    key={type?.value}
                    onClick={() => setNewGoal({ ...newGoal, type: type?.value })}
                    className={`flex items-center space-x-2 p-3 rounded-lg border transition-brand ${
                      newGoal?.type === type?.value
                        ? 'border-primary bg-primary/5 text-primary' :'border-border hover:border-primary/50'
                    }`}
                  >
                    <Icon name={type?.icon} size={16} />
                    <span className="text-sm">{type?.label}</span>
                  </button>
                ))}
              </div>
            </div>
            
            <Input
              label="Target Value"
              type="number"
              placeholder="Enter target value"
              value={newGoal?.target}
              onChange={(e) => setNewGoal({ ...newGoal, target: e?.target?.value })}
              required
            />
            
            <Input
              label="Deadline"
              type="date"
              value={newGoal?.deadline}
              onChange={(e) => setNewGoal({ ...newGoal, deadline: e?.target?.value })}
              required
            />
            
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Description (Optional)</label>
              <textarea
                className="w-full p-3 border border-border rounded-lg bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                rows={3}
                placeholder="Describe your goal and motivation"
                value={newGoal?.description}
                onChange={(e) => setNewGoal({ ...newGoal, description: e?.target?.value })}
              />
            </div>
          </div>
          
          <div className="flex space-x-3 mt-6">
            <Button variant="outline" fullWidth onClick={() => setShowAddGoal(false)}>
              Cancel
            </Button>
            <Button variant="default" fullWidth onClick={handleAddGoal}>
              Create Goal
            </Button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
          <div>
            <h3 className="text-lg font-heading font-semibold text-foreground">Goal Tracker</h3>
            <p className="text-sm text-muted-foreground">Set and monitor your career objectives</p>
          </div>
          
          <Button variant="default" onClick={() => setShowAddGoal(true)}>
            <Icon name="Plus" size={16} className="mr-2" />
            Add Goal
          </Button>
        </div>

        {/* Tab Navigation */}
        <div className="flex bg-muted rounded-lg p-1 mb-6">
          <button
            onClick={() => setActiveTab('active')}
            className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-md text-sm font-medium transition-brand ${
              activeTab === 'active' ?'bg-primary text-primary-foreground' :'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Icon name="Target" size={16} />
            <span>Active ({activeGoals?.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('completed')}
            className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-md text-sm font-medium transition-brand ${
              activeTab === 'completed'
                ? 'bg-primary text-primary-foreground' :'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Icon name="CheckCircle" size={16} />
            <span>Completed ({completedGoals?.length})</span>
          </button>
        </div>

        {/* Goals List */}
        <div className="space-y-4">
          {currentGoals?.map((goal) => (
            <div key={goal?.id} className="bg-muted rounded-lg p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-start space-x-3">
                  <div className={`p-2 rounded-lg ${goal?.color}`}>
                    <Icon name={goal?.icon} size={20} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-foreground mb-1">{goal?.title}</h4>
                    <p className="text-sm text-muted-foreground">{formatGoalValue(goal)}</p>
                  </div>
                </div>
                
                <div className="text-right">
                  {goal?.status === 'active' ? (
                    <div>
                      <span className="text-sm font-medium text-foreground">{goal?.progress?.toFixed(1)}%</span>
                      <p className="text-xs text-muted-foreground">
                        {getDaysRemaining(goal?.deadline)} days left
                      </p>
                    </div>
                  ) : (
                    <div>
                      <span className="text-sm font-medium text-success">Completed</span>
                      <p className="text-xs text-muted-foreground">
                        {new Date(goal.completedDate)?.toLocaleDateString()}
                      </p>
                    </div>
                  )}
                </div>
              </div>
              
              {/* Progress Bar */}
              <div className="mb-3">
                <div className="w-full bg-background rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-300 ${
                      goal?.status === 'completed' ? 'bg-success' : getProgressColor(goal?.progress)
                    }`}
                    style={{ width: `${Math.min(goal?.progress, 100)}%` }}
                  ></div>
                </div>
              </div>
              
              {/* Goal Actions */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                  <Icon name="Calendar" size={14} />
                  <span>Due: {new Date(goal.deadline)?.toLocaleDateString()}</span>
                </div>
                
                {goal?.status === 'active' && (
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm">
                      <Icon name="Edit" size={14} />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Icon name="MoreHorizontal" size={14} />
                    </Button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {currentGoals?.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name={activeTab === 'active' ? 'Target' : 'CheckCircle'} size={24} className="text-muted-foreground" />
            </div>
            <h4 className="font-medium text-foreground mb-2">
              No {activeTab} goals found
            </h4>
            <p className="text-sm text-muted-foreground mb-4">
              {activeTab === 'active' ?'Set your first goal to start tracking your progress' :'Complete some goals to see them here'
              }
            </p>
            {activeTab === 'active' && (
              <Button variant="outline" onClick={() => setShowAddGoal(true)}>
                <Icon name="Plus" size={16} className="mr-2" />
                Create Your First Goal
              </Button>
            )}
          </div>
        )}
      </div>
      <AddGoalModal />
    </>
  );
};

export default GoalTracker;