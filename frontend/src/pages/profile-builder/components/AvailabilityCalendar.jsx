import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';

const AvailabilityCalendar = ({ data, onUpdate, onNext, onBack }) => {
  const [availability, setAvailability] = useState(data?.availability || {
    workType: '',
    hoursPerWeek: '',
    preferredShift: '',
    weeklySchedule: {
      monday: { available: false, startTime: '09:00', endTime: '17:00' },
      tuesday: { available: false, startTime: '09:00', endTime: '17:00' },
      wednesday: { available: false, startTime: '09:00', endTime: '17:00' },
      thursday: { available: false, startTime: '09:00', endTime: '17:00' },
      friday: { available: false, startTime: '09:00', endTime: '17:00' },
      saturday: { available: false, startTime: '09:00', endTime: '17:00' },
      sunday: { available: false, startTime: '09:00', endTime: '17:00' }
    },
    remoteWork: false,
    travelWillingness: '',
    startDate: '',
    noticePeriod: ''
  });

  const workTypeOptions = [
    { value: 'full-time', label: 'Full-time (40+ hours/week)' },
    { value: 'part-time', label: 'Part-time (20-39 hours/week)' },
    { value: 'freelance', label: 'Freelance/Project-based' },
    { value: 'internship', label: 'Internship' },
    { value: 'contract', label: 'Contract Work' }
  ];

  const hoursOptions = [
    { value: '10-15', label: '10-15 hours per week' },
    { value: '15-20', label: '15-20 hours per week' },
    { value: '20-25', label: '20-25 hours per week' },
    { value: '25-30', label: '25-30 hours per week' },
    { value: '30-35', label: '30-35 hours per week' },
    { value: '35-40', label: '35-40 hours per week' },
    { value: '40+', label: '40+ hours per week' }
  ];

  const shiftOptions = [
    { value: 'morning', label: 'Morning (6 AM - 2 PM)' },
    { value: 'day', label: 'Day (9 AM - 5 PM)' },
    { value: 'evening', label: 'Evening (2 PM - 10 PM)' },
    { value: 'night', label: 'Night (10 PM - 6 AM)' },
    { value: 'flexible', label: 'Flexible' }
  ];

  const travelOptions = [
    { value: 'none', label: 'No travel required' },
    { value: 'local', label: 'Local travel (within city)' },
    { value: 'regional', label: 'Regional travel (within state)' },
    { value: 'national', label: 'National travel' },
    { value: 'international', label: 'International travel' }
  ];

  const noticePeriodOptions = [
    { value: 'immediate', label: 'Immediate (0 days)' },
    { value: '1-week', label: '1 week' },
    { value: '2-weeks', label: '2 weeks' },
    { value: '1-month', label: '1 month' },
    { value: '2-months', label: '2 months' },
    { value: '3-months', label: '3 months' }
  ];

  const daysOfWeek = [
    { key: 'monday', label: 'Monday' },
    { key: 'tuesday', label: 'Tuesday' },
    { key: 'wednesday', label: 'Wednesday' },
    { key: 'thursday', label: 'Thursday' },
    { key: 'friday', label: 'Friday' },
    { key: 'saturday', label: 'Saturday' },
    { key: 'sunday', label: 'Sunday' }
  ];

  const timeSlots = Array.from({ length: 24 }, (_, i) => {
    const hour = i?.toString()?.padStart(2, '0');
    return { value: `${hour}:00`, label: `${hour}:00` };
  });

  const handleInputChange = (field, value) => {
    setAvailability(prev => ({ ...prev, [field]: value }));
  };

  const handleDayAvailability = (day, available) => {
    setAvailability(prev => ({
      ...prev,
      weeklySchedule: {
        ...prev?.weeklySchedule,
        [day]: {
          ...prev?.weeklySchedule?.[day],
          available
        }
      }
    }));
  };

  const handleTimeChange = (day, timeType, time) => {
    setAvailability(prev => ({
      ...prev,
      weeklySchedule: {
        ...prev?.weeklySchedule,
        [day]: {
          ...prev?.weeklySchedule?.[day],
          [timeType]: time
        }
      }
    }));
  };

  const setQuickSchedule = (type) => {
    let newSchedule = { ...availability?.weeklySchedule };
    
    if (type === 'weekdays') {
      ['monday', 'tuesday', 'wednesday', 'thursday', 'friday']?.forEach(day => {
        newSchedule[day] = { available: true, startTime: '09:00', endTime: '17:00' };
      });
    } else if (type === 'weekends') {
      ['saturday', 'sunday']?.forEach(day => {
        newSchedule[day] = { available: true, startTime: '10:00', endTime: '16:00' };
      });
    } else if (type === 'all-days') {
      Object.keys(newSchedule)?.forEach(day => {
        newSchedule[day] = { available: true, startTime: '09:00', endTime: '17:00' };
      });
    } else if (type === 'clear') {
      Object.keys(newSchedule)?.forEach(day => {
        newSchedule[day] = { available: false, startTime: '09:00', endTime: '17:00' };
      });
    }
    
    setAvailability(prev => ({ ...prev, weeklySchedule: newSchedule }));
  };

  const getAvailableHours = () => {
    let totalHours = 0;
    Object.values(availability?.weeklySchedule)?.forEach(day => {
      if (day?.available) {
        const start = parseInt(day?.startTime?.split(':')?.[0]);
        const end = parseInt(day?.endTime?.split(':')?.[0]);
        totalHours += Math.max(0, end - start);
      }
    });
    return totalHours;
  };

  const handleNext = () => {
    onUpdate({ availability });
    onNext();
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center space-x-2 mb-6">
        <Icon name="Calendar" size={20} className="text-primary" />
        <h2 className="font-heading text-xl font-semibold">Availability & Schedule</h2>
      </div>
      <div className="space-y-6">
        {/* Work Preferences */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select
            label="Work Type Preference"
            placeholder="Select work type"
            options={workTypeOptions}
            value={availability?.workType}
            onChange={(value) => handleInputChange('workType', value)}
            required
          />
          <Select
            label="Hours per Week"
            placeholder="Select hours per week"
            options={hoursOptions}
            value={availability?.hoursPerWeek}
            onChange={(value) => handleInputChange('hoursPerWeek', value)}
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select
            label="Preferred Shift"
            placeholder="Select preferred shift"
            options={shiftOptions}
            value={availability?.preferredShift}
            onChange={(value) => handleInputChange('preferredShift', value)}
            required
          />
          <Select
            label="Travel Willingness"
            placeholder="Select travel preference"
            options={travelOptions}
            value={availability?.travelWillingness}
            onChange={(value) => handleInputChange('travelWillingness', value)}
            required
          />
        </div>

        <Checkbox
          label="Open to remote work opportunities"
          checked={availability?.remoteWork}
          onChange={(e) => handleInputChange('remoteWork', e?.target?.checked)}
          description="Check this if you're interested in work-from-home positions"
        />

        {/* Weekly Schedule */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-medium text-foreground">Weekly Availability</h3>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-muted-foreground">
                Total: {getAvailableHours()} hours/week
              </span>
            </div>
          </div>

          {/* Quick Schedule Buttons */}
          <div className="flex flex-wrap gap-2 mb-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setQuickSchedule('weekdays')}
              iconName="Calendar"
              iconPosition="left"
            >
              Weekdays Only
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setQuickSchedule('weekends')}
              iconName="Calendar"
              iconPosition="left"
            >
              Weekends Only
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setQuickSchedule('all-days')}
              iconName="Calendar"
              iconPosition="left"
            >
              All Days
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setQuickSchedule('clear')}
              iconName="X"
              iconPosition="left"
            >
              Clear All
            </Button>
          </div>

          {/* Day-wise Schedule */}
          <div className="space-y-3">
            {daysOfWeek?.map(({ key, label }) => {
              const daySchedule = availability?.weeklySchedule?.[key];
              return (
                <div key={key} className="border border-border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <Checkbox
                      label={label}
                      checked={daySchedule?.available}
                      onChange={(e) => handleDayAvailability(key, e?.target?.checked)}
                    />
                    {daySchedule?.available && (
                      <div className="flex items-center space-x-2">
                        <Select
                          placeholder="Start"
                          options={timeSlots}
                          value={daySchedule?.startTime}
                          onChange={(value) => handleTimeChange(key, 'startTime', value)}
                          className="w-24"
                        />
                        <span className="text-muted-foreground">to</span>
                        <Select
                          placeholder="End"
                          options={timeSlots}
                          value={daySchedule?.endTime}
                          onChange={(value) => handleTimeChange(key, 'endTime', value)}
                          className="w-24"
                        />
                      </div>
                    )}
                  </div>
                  {daySchedule?.available && (
                    <div className="text-sm text-muted-foreground">
                      Available: {daySchedule?.startTime} - {daySchedule?.endTime}
                      {' '}({Math.max(0, parseInt(daySchedule?.endTime?.split(':')?.[0]) - parseInt(daySchedule?.startTime?.split(':')?.[0]))} hours)
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Start Date and Notice Period */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Earliest Start Date
            </label>
            <input
              type="date"
              value={availability?.startDate}
              onChange={(e) => handleInputChange('startDate', e?.target?.value)}
              min={new Date()?.toISOString()?.split('T')?.[0]}
              className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          <Select
            label="Notice Period"
            placeholder="Select notice period"
            options={noticePeriodOptions}
            value={availability?.noticePeriod}
            onChange={(value) => handleInputChange('noticePeriod', value)}
            description="How much notice do you need before starting?"
            required
          />
        </div>

        {/* Availability Summary */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <Icon name="Info" size={20} className="text-blue-600 mt-0.5" />
            <div>
              <h3 className="font-medium text-blue-900 mb-1">Availability Summary</h3>
              <div className="text-sm text-blue-700 space-y-1">
                <p>• Total available hours: {getAvailableHours()} hours per week</p>
                <p>• Available days: {Object.values(availability?.weeklySchedule)?.filter(day => day?.available)?.length} days</p>
                <p>• Remote work: {availability?.remoteWork ? 'Yes' : 'No'}</p>
                <p>• Travel: {travelOptions?.find(t => t?.value === availability?.travelWillingness)?.label || 'Not specified'}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex justify-between mt-6">
        <Button variant="outline" onClick={onBack} iconName="ArrowLeft" iconPosition="left">
          Back
        </Button>
        <Button 
          onClick={handleNext} 
          iconName="ArrowRight" 
          iconPosition="right"
          disabled={!availability?.workType || !availability?.hoursPerWeek}
        >
          Continue to Career Goals
        </Button>
      </div>
    </div>
  );
};

export default AvailabilityCalendar;