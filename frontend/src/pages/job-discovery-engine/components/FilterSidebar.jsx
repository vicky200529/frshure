import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FilterSidebar = ({ filters, onFilterChange, onClearFilters, isOpen, onClose }) => {
  const [localFilters, setLocalFilters] = useState(filters);

  const handleFilterChange = (key, value) => {
    const newFilters = { ...localFilters, [key]: value };
    setLocalFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleSkillToggle = (skill) => {
    const currentSkills = localFilters?.skills || [];
    const newSkills = currentSkills?.includes(skill)
      ? currentSkills?.filter(s => s !== skill)
      : [...currentSkills, skill];
    handleFilterChange('skills', newSkills);
  };

  const skillOptions = [
    'JavaScript', 'Python', 'React', 'Node.js', 'HTML/CSS',
    'Graphic Design', 'Content Writing', 'Digital Marketing',
    'Data Entry', 'Customer Service', 'Social Media', 'Excel'
  ];

  const sidebarContent = (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="font-heading font-semibold text-lg text-foreground">Filters</h3>
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="xs"
            onClick={onClearFilters}
            iconName="RotateCcw"
          >
            Clear
          </Button>
          <button
            onClick={onClose}
            className="lg:hidden p-1 text-muted-foreground hover:text-foreground"
          >
            <Icon name="X" size={20} />
          </button>
        </div>
      </div>

      {/* Location Filter */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-3">Location</label>
        <div className="space-y-2">
          {['Any location', 'Within 5 km', 'Within 10 km', 'Within 25 km', 'Remote only']?.map((option) => (
            <label key={option} className="flex items-center space-x-2">
              <input
                type="radio"
                name="location"
                value={option}
                checked={localFilters?.location === option}
                onChange={(e) => handleFilterChange('location', e?.target?.value)}
                className="w-4 h-4 text-primary border-border focus:ring-primary"
              />
              <span className="text-sm text-foreground">{option}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Hourly Rate Filter */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-3">Hourly Rate</label>
        <div className="space-y-2">
          {[
            { label: 'Any rate', value: 'any' },
            { label: '₹50 - ₹100', value: '50-100' },
            { label: '₹100 - ₹200', value: '100-200' },
            { label: '₹200 - ₹350', value: '200-350' },
            { label: '₹350 - ₹500+', value: '350-500' }
          ]?.map((option) => (
            <label key={option?.value} className="flex items-center space-x-2">
              <input
                type="radio"
                name="hourlyRate"
                value={option?.value}
                checked={localFilters?.hourlyRate === option?.value}
                onChange={(e) => handleFilterChange('hourlyRate', e?.target?.value)}
                className="w-4 h-4 text-primary border-border focus:ring-primary"
              />
              <span className="text-sm text-foreground">{option?.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Work Type Filter */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-3">Work Type</label>
        <div className="space-y-2">
          {['All types', 'Remote', 'On-site', 'Hybrid']?.map((option) => (
            <label key={option} className="flex items-center space-x-2">
              <input
                type="radio"
                name="workType"
                value={option}
                checked={localFilters?.workType === option}
                onChange={(e) => handleFilterChange('workType', e?.target?.value)}
                className="w-4 h-4 text-primary border-border focus:ring-primary"
              />
              <span className="text-sm text-foreground">{option}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Duration Filter */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-3">Duration</label>
        <div className="space-y-2">
          {['Any duration', '1-7 days', '1-4 weeks', '1-3 months', '3+ months']?.map((option) => (
            <label key={option} className="flex items-center space-x-2">
              <input
                type="radio"
                name="duration"
                value={option}
                checked={localFilters?.duration === option}
                onChange={(e) => handleFilterChange('duration', e?.target?.value)}
                className="w-4 h-4 text-primary border-border focus:ring-primary"
              />
              <span className="text-sm text-foreground">{option}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Skills Filter */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-3">Skills</label>
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {skillOptions?.map((skill) => (
            <label key={skill} className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={(localFilters?.skills || [])?.includes(skill)}
                onChange={() => handleSkillToggle(skill)}
                className="w-4 h-4 text-primary border-border focus:ring-primary rounded"
              />
              <span className="text-sm text-foreground">{skill}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Special Filters */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-3">Special Filters</label>
        <div className="space-y-2">
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={localFilters?.learningOpportunity || false}
              onChange={(e) => handleFilterChange('learningOpportunity', e?.target?.checked)}
              className="w-4 h-4 text-primary border-border focus:ring-primary rounded"
            />
            <span className="text-sm text-foreground">Learning Opportunities</span>
          </label>
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={localFilters?.quickApply || false}
              onChange={(e) => handleFilterChange('quickApply', e?.target?.checked)}
              className="w-4 h-4 text-primary border-border focus:ring-primary rounded"
            />
            <span className="text-sm text-foreground">Quick Apply Available</span>
          </label>
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={localFilters?.highMatch || false}
              onChange={(e) => handleFilterChange('highMatch', e?.target?.checked)}
              className="w-4 h-4 text-primary border-border focus:ring-primary rounded"
            />
            <span className="text-sm text-foreground">High Skill Match (&gt;80%)</span>
          </label>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 bg-black/50 z-40" onClick={onClose} />
      )}

      {/* Sidebar */}
      <div className={`
        fixed lg:sticky top-0 left-0 h-full lg:h-auto w-80 bg-card border-r lg:border border-border z-50 lg:z-auto
        transform transition-transform duration-300 ease-in-out lg:transform-none
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        overflow-y-auto p-6
      `}>
        {sidebarContent}
      </div>
    </>
  );
};

export default FilterSidebar;