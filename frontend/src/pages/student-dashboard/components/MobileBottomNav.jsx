import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const MobileBottomNav = () => {
  const location = useLocation();
  
  const navItems = [
    { name: 'Dashboard', path: '/student-dashboard', icon: 'LayoutDashboard' },
    { name: 'Jobs', path: '/job-discovery-engine', icon: 'Search' },
    { name: 'Profile', path: '/profile-builder', icon: 'User' },
    { name: 'Connect', path: '/employer-connect-portal', icon: 'Users' },
    { name: 'Analytics', path: '/growth-analytics-hub', icon: 'TrendingUp' }
  ];

  const isActivePath = (path) => location?.pathname === path;

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border z-50">
      <div className="grid grid-cols-5 h-16">
        {navItems?.map((item) => (
          <Link
            key={item?.path}
            to={item?.path}
            className={`flex flex-col items-center justify-center space-y-1 transition-brand ${
              isActivePath(item?.path)
                ? 'text-primary' :'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Icon name={item?.icon} size={20} />
            <span className="text-xs font-medium">{item?.name}</span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default MobileBottomNav;