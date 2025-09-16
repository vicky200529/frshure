import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AchievementGallery = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [selectedAchievement, setSelectedAchievement] = useState(null);

  const achievements = [
    {
      id: 1,
      title: 'First Job Completed',
      description: 'Successfully completed your first freelance project',
      category: 'milestone',
      icon: 'Trophy',
      color: 'bg-gradient-to-br from-yellow-400 to-orange-500',
      earned: true,
      earnedDate: '2024-06-15',
      rarity: 'common',
      points: 100
    },
    {
      id: 2,
      title: 'React Master',
      description: 'Completed 10 React.js projects with 5-star ratings',
      category: 'skill',
      icon: 'Code',
      color: 'bg-gradient-to-br from-blue-500 to-purple-600',
      earned: true,
      earnedDate: '2024-08-22',
      rarity: 'rare',
      points: 500
    },
    {
      id: 3,
      title: 'Speed Demon',
      description: 'Delivered 5 projects ahead of deadline',
      category: 'performance',
      icon: 'Zap',
      color: 'bg-gradient-to-br from-green-400 to-blue-500',
      earned: true,
      earnedDate: '2024-09-10',
      rarity: 'uncommon',
      points: 300
    },
    {
      id: 4,
      title: 'Client Favorite',
      description: 'Received 50+ five-star reviews from clients',
      category: 'social',
      icon: 'Heart',
      color: 'bg-gradient-to-br from-pink-500 to-red-500',
      earned: true,
      earnedDate: '2024-09-05',
      rarity: 'rare',
      points: 750
    },
    {
      id: 5,
      title: 'Earning Milestone',
      description: 'Earned your first ₹1,00,000 through the platform',
      category: 'milestone',
      icon: 'DollarSign',
      color: 'bg-gradient-to-br from-emerald-400 to-teal-600',
      earned: true,
      earnedDate: '2024-08-30',
      rarity: 'epic',
      points: 1000
    },
    {
      id: 6,
      title: 'Skill Collector',
      description: 'Master 5 different programming languages',
      category: 'skill',
      icon: 'BookOpen',
      color: 'bg-gradient-to-br from-indigo-500 to-purple-600',
      earned: false,
      progress: 60,
      rarity: 'rare',
      points: 600
    },
    {
      id: 7,
      title: 'Mentor',
      description: 'Help 10 junior developers with their projects',
      category: 'social',
      icon: 'Users',
      color: 'bg-gradient-to-br from-cyan-400 to-blue-600',
      earned: false,
      progress: 30,
      rarity: 'epic',
      points: 800
    },
    {
      id: 8,
      title: 'Innovation Award',
      description: 'Create a project that gets featured on the platform',
      category: 'special',
      icon: 'Award',
      color: 'bg-gradient-to-br from-amber-400 to-orange-600',
      earned: false,
      progress: 0,
      rarity: 'legendary',
      points: 1500
    }
  ];

  const categories = [
    { key: 'all', label: 'All', icon: 'Grid3X3' },
    { key: 'milestone', label: 'Milestones', icon: 'Flag' },
    { key: 'skill', label: 'Skills', icon: 'Code' },
    { key: 'performance', label: 'Performance', icon: 'TrendingUp' },
    { key: 'social', label: 'Social', icon: 'Users' },
    { key: 'special', label: 'Special', icon: 'Star' }
  ];

  const filteredAchievements = selectedCategory === 'all' 
    ? achievements 
    : achievements?.filter(achievement => achievement?.category === selectedCategory);

  const earnedCount = achievements?.filter(a => a?.earned)?.length;
  const totalPoints = achievements?.filter(a => a?.earned)?.reduce((sum, a) => sum + a?.points, 0);

  const getRarityColor = (rarity) => {
    switch (rarity) {
      case 'common': return 'text-gray-600 bg-gray-100';
      case 'uncommon': return 'text-green-600 bg-green-100';
      case 'rare': return 'text-blue-600 bg-blue-100';
      case 'epic': return 'text-purple-600 bg-purple-100';
      case 'legendary': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const handleShare = (achievement) => {
    setSelectedAchievement(achievement);
    setShareModalOpen(true);
  };

  const ShareModal = () => {
    if (!shareModalOpen || !selectedAchievement) return null;

    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-card rounded-lg border border-border p-6 max-w-md w-full">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-heading font-semibold text-foreground">Share Achievement</h3>
            <button
              onClick={() => setShareModalOpen(false)}
              className="p-2 hover:bg-muted rounded-lg transition-brand"
            >
              <Icon name="X" size={20} />
            </button>
          </div>
          
          <div className="text-center mb-6">
            <div className={`w-20 h-20 ${selectedAchievement?.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
              <Icon name={selectedAchievement?.icon} size={32} className="text-white" />
            </div>
            <h4 className="font-medium text-foreground mb-2">{selectedAchievement?.title}</h4>
            <p className="text-sm text-muted-foreground">{selectedAchievement?.description}</p>
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" fullWidth>
              <Icon name="Twitter" size={16} className="mr-2" />
              Twitter
            </Button>
            <Button variant="outline" fullWidth>
              <Icon name="Linkedin" size={16} className="mr-2" />
              LinkedIn
            </Button>
            <Button variant="outline" fullWidth>
              <Icon name="Facebook" size={16} className="mr-2" />
              Facebook
            </Button>
            <Button variant="outline" fullWidth>
              <Icon name="Copy" size={16} className="mr-2" />
              Copy Link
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
            <h3 className="text-lg font-heading font-semibold text-foreground">Achievement Gallery</h3>
            <p className="text-sm text-muted-foreground">Showcase your earned badges and milestones</p>
          </div>
          
          <div className="flex items-center space-x-4 mt-4 sm:mt-0">
            <div className="text-center">
              <p className="text-2xl font-bold text-primary">{earnedCount}</p>
              <p className="text-xs text-muted-foreground">Earned</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-secondary">{totalPoints?.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground">Points</p>
            </div>
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-6">
          {categories?.map((category) => (
            <button
              key={category?.key}
              onClick={() => setSelectedCategory(category?.key)}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-brand ${
                selectedCategory === category?.key
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:text-foreground hover:bg-muted/80'
              }`}
            >
              <Icon name={category?.icon} size={16} />
              <span>{category?.label}</span>
            </button>
          ))}
        </div>

        {/* Achievements Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredAchievements?.map((achievement) => (
            <div
              key={achievement?.id}
              className={`relative p-4 rounded-lg border-2 transition-brand ${
                achievement?.earned
                  ? 'border-primary bg-primary/5 hover:bg-primary/10' :'border-border bg-muted/50 hover:bg-muted'
              }`}
            >
              {/* Rarity Badge */}
              <div className={`absolute top-2 right-2 px-2 py-1 rounded-full text-xs font-medium ${getRarityColor(achievement?.rarity)}`}>
                {achievement?.rarity}
              </div>

              {/* Achievement Icon */}
              <div className={`w-16 h-16 ${achievement?.color} rounded-full flex items-center justify-center mb-4 mx-auto ${
                !achievement?.earned ? 'opacity-50 grayscale' : ''
              }`}>
                <Icon name={achievement?.icon} size={24} className="text-white" />
              </div>

              {/* Achievement Info */}
              <div className="text-center mb-4">
                <h4 className={`font-medium mb-2 ${achievement?.earned ? 'text-foreground' : 'text-muted-foreground'}`}>
                  {achievement?.title}
                </h4>
                <p className="text-sm text-muted-foreground mb-2">{achievement?.description}</p>
                
                {achievement?.earned ? (
                  <div className="space-y-1">
                    <p className="text-xs text-success">Earned on {new Date(achievement.earnedDate)?.toLocaleDateString()}</p>
                    <p className="text-xs text-primary font-medium">+{achievement?.points} points</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {achievement?.progress !== undefined && (
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-muted-foreground">Progress</span>
                          <span className="text-xs text-muted-foreground">{achievement?.progress}%</span>
                        </div>
                        <div className="w-full bg-background rounded-full h-2">
                          <div 
                            className="bg-primary h-2 rounded-full transition-all duration-300"
                            style={{ width: `${achievement?.progress}%` }}
                          ></div>
                        </div>
                      </div>
                    )}
                    <p className="text-xs text-muted-foreground">Reward: {achievement?.points} points</p>
                  </div>
                )}
              </div>

              {/* Action Button */}
              {achievement?.earned && (
                <Button
                  variant="outline"
                  size="sm"
                  fullWidth
                  onClick={() => handleShare(achievement)}
                >
                  <Icon name="Share2" size={14} className="mr-2" />
                  Share
                </Button>
              )}
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredAchievements?.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="Award" size={24} className="text-muted-foreground" />
            </div>
            <h4 className="font-medium text-foreground mb-2">No achievements found</h4>
            <p className="text-sm text-muted-foreground">Try selecting a different category</p>
          </div>
        )}
      </div>
      <ShareModal />
    </>
  );
};

export default AchievementGallery;