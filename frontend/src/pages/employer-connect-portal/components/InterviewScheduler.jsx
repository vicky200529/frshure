import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const InterviewScheduler = ({ isOpen, onClose, candidate }) => {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [interviewType, setInterviewType] = useState('video');
  const [duration, setDuration] = useState('30');
  const [notes, setNotes] = useState('');
  const [interviewers, setInterviewers] = useState(['']);

  const timeSlots = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '12:00', '12:30', '14:00', '14:30', '15:00', '15:30',
    '16:00', '16:30', '17:00', '17:30'
  ];

  const interviewTypes = [
    { value: 'video', label: 'Video Call', icon: 'Video' },
    { value: 'phone', label: 'Phone Call', icon: 'Phone' },
    { value: 'in-person', label: 'In-Person', icon: 'MapPin' }
  ];

  const handleAddInterviewer = () => {
    setInterviewers([...interviewers, '']);
  };

  const handleRemoveInterviewer = (index) => {
    setInterviewers(interviewers?.filter((_, i) => i !== index));
  };

  const handleInterviewerChange = (index, value) => {
    const updated = [...interviewers];
    updated[index] = value;
    setInterviewers(updated);
  };

  const handleSchedule = (e) => {
    e?.preventDefault();
    const interviewData = {
      candidate: candidate?.name,
      date: selectedDate,
      time: selectedTime,
      type: interviewType,
      duration: duration,
      interviewers: interviewers?.filter(email => email?.trim() !== ''),
      notes: notes
    };
    console.log('Interview scheduled:', interviewData);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-lg shadow-brand-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div>
            <h2 className="text-xl font-heading font-bold text-foreground">Schedule Interview</h2>
            {candidate && (
              <p className="text-sm text-muted-foreground mt-1">
                with {candidate?.name} - {candidate?.title}
              </p>
            )}
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <Icon name="X" size={20} />
          </Button>
        </div>

        <form onSubmit={handleSchedule} className="p-6 space-y-6">
          {/* Date and Time */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Interview Date"
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e?.target?.value)}
              required
              min={new Date()?.toISOString()?.split('T')?.[0]}
            />
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Time Slot
              </label>
              <div className="grid grid-cols-4 gap-2 max-h-32 overflow-y-auto">
                {timeSlots?.map((time) => (
                  <button
                    key={time}
                    type="button"
                    onClick={() => setSelectedTime(time)}
                    className={`px-3 py-2 text-sm rounded-md border transition-brand ${
                      selectedTime === time
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'bg-card text-foreground border-border hover:border-primary/50'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Interview Type */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-3">
              Interview Type
            </label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {interviewTypes?.map((type) => (
                <button
                  key={type?.value}
                  type="button"
                  onClick={() => setInterviewType(type?.value)}
                  className={`flex items-center space-x-3 p-4 rounded-lg border transition-brand ${
                    interviewType === type?.value
                      ? 'bg-primary/5 border-primary text-primary' :'bg-card border-border hover:border-primary/50'
                  }`}
                >
                  <Icon name={type?.icon} size={20} />
                  <span className="font-medium">{type?.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Duration */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Duration (minutes)
            </label>
            <select
              value={duration}
              onChange={(e) => setDuration(e?.target?.value)}
              className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="15">15 minutes</option>
              <option value="30">30 minutes</option>
              <option value="45">45 minutes</option>
              <option value="60">1 hour</option>
              <option value="90">1.5 hours</option>
            </select>
          </div>

          {/* Interviewers */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="block text-sm font-medium text-foreground">
                Interviewers
              </label>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleAddInterviewer}
              >
                <Icon name="Plus" size={16} />
                Add Interviewer
              </Button>
            </div>
            <div className="space-y-3">
              {interviewers?.map((interviewer, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <Input
                    type="email"
                    placeholder="interviewer@company.com"
                    value={interviewer}
                    onChange={(e) => handleInterviewerChange(index, e?.target?.value)}
                    className="flex-1"
                  />
                  {interviewers?.length > 1 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => handleRemoveInterviewer(index)}
                    >
                      <Icon name="Trash2" size={16} />
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Interview Notes (Optional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e?.target?.value)}
              rows={3}
              className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Add any specific topics to discuss or preparation notes..."
            />
          </div>

          {/* Meeting Details Preview */}
          {selectedDate && selectedTime && (
            <div className="bg-muted/30 rounded-lg p-4">
              <h4 className="font-medium text-foreground mb-2">Interview Summary</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <Icon name="Calendar" size={16} />
                  <span>
                    {new Date(selectedDate)?.toLocaleDateString('en-IN', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Clock" size={16} />
                  <span>{selectedTime} - {duration} minutes</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name={interviewTypes?.find(t => t?.value === interviewType)?.icon} size={16} />
                  <span>{interviewTypes?.find(t => t?.value === interviewType)?.label}</span>
                </div>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center justify-end space-x-4 pt-6 border-t border-border">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button 
              type="submit" 
              variant="default"
              disabled={!selectedDate || !selectedTime}
            >
              <Icon name="Calendar" size={16} />
              Schedule Interview
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default InterviewScheduler;