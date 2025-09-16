import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SearchBar = ({ onSearch, searchQuery, setSearchQuery }) => {
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);

  const handleSubmit = (e) => {
    e?.preventDefault();
    onSearch(searchQuery);
  };

  const quickSearches = [
    "Marketing internship near me",
    "Weekend data entry work",
    "Remote content writing",
    "Part-time tutoring jobs",
    "Graphic design projects"
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-brand">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Icon name="Search" size={20} className="text-muted-foreground" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e?.target?.value)}
            placeholder="Try 'marketing internship near me' or 'weekend data entry work'"
            className="w-full pl-10 pr-4 py-3 border border-border rounded-md focus:ring-2 focus:ring-primary focus:border-transparent bg-input text-foreground placeholder-muted-foreground"
          />
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
            <Button type="submit" size="sm">
              Search
            </Button>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex flex-wrap gap-2">
            {quickSearches?.slice(0, 3)?.map((search, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setSearchQuery(search)}
                className="text-xs px-3 py-1 bg-muted text-muted-foreground rounded-full hover:bg-primary hover:text-primary-foreground transition-brand"
              >
                {search}
              </button>
            ))}
          </div>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setIsAdvancedOpen(!isAdvancedOpen)}
            iconName={isAdvancedOpen ? "ChevronUp" : "ChevronDown"}
            iconPosition="right"
          >
            Advanced Filters
          </Button>
        </div>

        {isAdvancedOpen && (
          <div className="border-t border-border pt-4 mt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Location</label>
                <select className="w-full px-3 py-2 border border-border rounded-md bg-input text-foreground">
                  <option>Any location</option>
                  <option>Within 5 km</option>
                  <option>Within 10 km</option>
                  <option>Within 25 km</option>
                  <option>Remote only</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Hourly Rate</label>
                <select className="w-full px-3 py-2 border border-border rounded-md bg-input text-foreground">
                  <option>Any rate</option>
                  <option>₹50 - ₹100</option>
                  <option>₹100 - ₹200</option>
                  <option>₹200 - ₹350</option>
                  <option>₹350 - ₹500+</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Work Type</label>
                <select className="w-full px-3 py-2 border border-border rounded-md bg-input text-foreground">
                  <option>All types</option>
                  <option>Remote</option>
                  <option>On-site</option>
                  <option>Hybrid</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Duration</label>
                <select className="w-full px-3 py-2 border border-border rounded-md bg-input text-foreground">
                  <option>Any duration</option>
                  <option>1-7 days</option>
                  <option>1-4 weeks</option>
                  <option>1-3 months</option>
                  <option>3+ months</option>
                </select>
              </div>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};

export default SearchBar;