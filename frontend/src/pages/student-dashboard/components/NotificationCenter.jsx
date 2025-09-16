import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const NotificationCenter = ({ notifications }) => {
  const [showAll, setShowAll] = useState(false);
  const displayNotifications = showAll ? notifications : notifications?.slice(0, 3);

  const getIconForType = (type) => {
    const icons = {
      'application_update': 'FileText',
      'new_match': 'Target',
      'achievement': 'Award',
      'message': 'MessageSquare',
      'reminder': 'Clock'
    };
    return icons?.[type] || 'Bell';
  };

  const getColorForType = (type) => {
    const colors = {
      'application_update': 'text-blue-600 bg-blue-50',
      'new_match': 'text-green-600 bg-green-50',
      'achievement': 'text-yellow-600 bg-yellow-50',
      'message': 'text-purple-600 bg-purple-50',
      'reminder': 'text-orange-600 bg-orange-50'
    };
    return colors?.[type] || 'text-gray-600 bg-gray-50';
  };

  return (
    <div className="bg-card rounded-xl border border-border shadow-brand">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-heading font-bold text-foreground">Notifications</h2>
          {notifications?.filter(n => !n?.read)?.length > 0 && (
            <div className="w-6 h-6 bg-destructive text-destructive-foreground rounded-full flex items-center justify-center text-xs font-bold">
              {notifications?.filter(n => !n?.read)?.length}
            </div>
          )}
        </div>
        <p className="text-muted-foreground text-sm mt-1">Stay updated with your latest activities</p>
      </div>
      <div className="p-6">
        {displayNotifications?.length > 0 ? (
          <div className="space-y-4">
            {displayNotifications?.map((notification) => (
              <div 
                key={notification?.id} 
                className={`flex items-start space-x-3 p-3 rounded-lg transition-brand ${
                  !notification?.read ? 'bg-muted/50' : 'hover:bg-muted/30'
                }`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${getColorForType(notification?.type)}`}>
                  <Icon name={getIconForType(notification?.type)} size={14} />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between">
                    <h3 className={`font-medium ${!notification?.read ? 'text-foreground' : 'text-muted-foreground'}`}>
                      {notification?.title}
                    </h3>
                    <span className="text-xs text-muted-foreground flex-shrink-0 ml-2">
                      {notification?.time}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    {notification?.message}
                  </p>
                  
                  {notification?.action && (
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="mt-2 h-auto p-0 text-primary hover:text-primary/80"
                    >
                      {notification?.action}
                    </Button>
                  )}
                </div>
                
                {!notification?.read && (
                  <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0 mt-2" />
                )}
              </div>
            ))}
            
            {notifications?.length > 3 && (
              <div className="pt-4 border-t border-border">
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => setShowAll(!showAll)}
                  className="w-full"
                >
                  {showAll ? 'Show Less' : `View All ${notifications?.length} Notifications`}
                </Button>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="Bell" size={24} className="text-muted-foreground" />
            </div>
            <p className="text-muted-foreground">No new notifications</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationCenter;