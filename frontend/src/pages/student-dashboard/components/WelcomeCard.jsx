import React from 'react';
import Icon from '../../../components/AppIcon';

const WelcomeCard = ({ userName, weeklyEarnings, earningsGrowth }) => {
  const currentHour = new Date()?.getHours();
  const getGreeting = () => {
    if (currentHour < 12) return 'Good Morning';
    if (currentHour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <div className="bg-gradient-to-r from-primary to-trust p-6 rounded-xl text-white shadow-brand-lg">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-heading font-bold mb-2">
            {getGreeting()}, {userName}!
          </h1>
          <p className="text-blue-100 mb-4">Ready to grow your career today?</p>
          
          <div className="flex items-center space-x-4">
            <div>
              <p className="text-blue-100 text-sm">This Week's Earnings</p>
              <div className="flex items-center space-x-2">
                <span className="text-3xl font-bold">₹{weeklyEarnings?.toLocaleString()}</span>
                <div className={`flex items-center px-2 py-1 rounded-full text-xs ${
                  earningsGrowth >= 0 ? 'bg-green-500/20 text-green-100' : 'bg-red-500/20 text-red-100'
                }`}>
                  <Icon 
                    name={earningsGrowth >= 0 ? "TrendingUp" : "TrendingDown"} 
                    size={12} 
                    className="mr-1" 
                  />
                  {Math.abs(earningsGrowth)}%
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="hidden md:block">
          <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center">
            <Icon name="TrendingUp" size={32} className="text-white" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeCard;