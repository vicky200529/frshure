import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MapView = ({ jobs, isVisible, onToggle }) => {
  const [selectedJob, setSelectedJob] = useState(null);

  // Mock coordinates for demonstration
  const jobsWithCoordinates = jobs?.map((job, index) => ({
    ...job,
    lat: 28.6139 + (Math.random() - 0.5) * 0.1, // Delhi area with random offset
    lng: 77.2090 + (Math.random() - 0.5) * 0.1
  }));

  const handleMarkerClick = (job) => {
    setSelectedJob(job);
  };

  if (!isVisible) return null;

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden shadow-brand">
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-2">
          <Icon name="Map" size={20} className="text-primary" />
          <h3 className="font-heading font-semibold text-foreground">Job Locations</h3>
          <span className="text-sm text-muted-foreground">({jobs?.length} jobs)</span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={onToggle}
          iconName="X"
        >
          Close Map
        </Button>
      </div>
      <div className="relative h-96">
        {/* Google Maps Embed */}
        <iframe
          width="100%"
          height="100%"
          loading="lazy"
          title="Job Locations Map"
          referrerPolicy="no-referrer-when-downgrade"
          src="https://www.google.com/maps?q=28.6139,77.2090&z=12&output=embed"
          className="border-0"
        />

        {/* Job Markers Overlay */}
        <div className="absolute inset-0 pointer-events-none">
          {jobsWithCoordinates?.slice(0, 10)?.map((job, index) => (
            <div
              key={job?.id}
              className="absolute pointer-events-auto cursor-pointer transform -translate-x-1/2 -translate-y-1/2"
              style={{
                left: `${20 + (index % 5) * 15}%`,
                top: `${30 + Math.floor(index / 5) * 20}%`
              }}
              onClick={() => handleMarkerClick(job)}
            >
              <div className="relative">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold shadow-brand animate-pulse">
                  ₹{job?.hourlyRate}
                </div>
                {selectedJob?.id === job?.id && (
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-64 bg-card border border-border rounded-lg shadow-brand-lg p-3 z-10">
                    <div className="text-sm">
                      <h4 className="font-medium text-foreground mb-1">{job?.title}</h4>
                      <p className="text-muted-foreground text-xs mb-2">{job?.company?.name}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-primary font-semibold">₹{job?.hourlyRate}/hr</span>
                        <span className="text-xs text-muted-foreground">{job?.workType}</span>
                      </div>
                      <Button
                        variant="outline"
                        size="xs"
                        fullWidth
                        className="mt-2"
                      >
                        View Details
                      </Button>
                    </div>
                    {/* Arrow */}
                    <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-border"></div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Map Controls */}
        <div className="absolute top-4 right-4 space-y-2">
          <Button
            variant="secondary"
            size="sm"
            iconName="Plus"
            className="w-10 h-10 p-0"
          />
          <Button
            variant="secondary"
            size="sm"
            iconName="Minus"
            className="w-10 h-10 p-0"
          />
          <Button
            variant="secondary"
            size="sm"
            iconName="Locate"
            className="w-10 h-10 p-0"
          />
        </div>

        {/* Legend */}
        <div className="absolute bottom-4 left-4 bg-card border border-border rounded-lg p-3 shadow-brand">
          <div className="text-xs space-y-1">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-primary rounded-full"></div>
              <span className="text-foreground">Available Jobs</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-success rounded-full"></div>
              <span className="text-foreground">High Match (&gt;80%)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-warning rounded-full"></div>
              <span className="text-foreground">Learning Opportunity</span>
            </div>
          </div>
        </div>
      </div>
      {/* Clustered Jobs Info */}
      <div className="p-4 bg-muted/50 border-t border-border">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">
            Showing {Math.min(jobs?.length, 10)} of {jobs?.length} jobs on map
          </span>
          <Button variant="link" size="sm">
            View all locations →
          </Button>
        </div>
      </div>
    </div>
  );
};

export default MapView;