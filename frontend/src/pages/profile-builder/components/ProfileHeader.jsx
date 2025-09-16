import React from 'react';
import Icon from '../../../components/AppIcon';

const ProfileHeader = ({ profileStrength, completionTime }) => {
  return (
    <div className="bg-gradient-to-r from-primary to-trust text-white p-6 rounded-lg mb-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="font-heading text-2xl font-bold mb-2">Build Your Professional Profile</h1>
          <p className="text-blue-100">Create a compelling profile that stands out to employers</p>
        </div>
        <div className="hidden md:flex items-center space-x-4">
          <div className="text-center">
            <div className="text-2xl font-bold">{profileStrength}%</div>
            <div className="text-xs text-blue-100">Complete</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">{completionTime}</div>
            <div className="text-xs text-blue-100">Est. Time</div>
          </div>
        </div>
      </div>
      
      {/* Progress Bar */}
      <div className="w-full bg-blue-700 rounded-full h-2 mb-2">
        <div 
          className="bg-white rounded-full h-2 transition-all duration-300"
          style={{ width: `${profileStrength}%` }}
        ></div>
      </div>
      
      <div className="flex items-center justify-between text-sm">
        <span className="text-blue-100">Profile Strength: {profileStrength}%</span>
        <div className="flex items-center space-x-1">
          <Icon name="Clock" size={14} />
          <span className="text-blue-100">{completionTime} remaining</span>
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;