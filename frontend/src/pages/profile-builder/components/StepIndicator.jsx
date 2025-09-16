import React from 'react';
import Icon from '../../../components/AppIcon';

const StepIndicator = ({ currentStep, totalSteps, steps }) => {
  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-heading text-lg font-semibold">Profile Setup Progress</h2>
        <span className="text-sm text-muted-foreground">Step {currentStep} of {totalSteps}</span>
      </div>
      <div className="space-y-3">
        {steps?.map((step, index) => {
          const stepNumber = index + 1;
          const isCompleted = stepNumber < currentStep;
          const isCurrent = stepNumber === currentStep;
          const isUpcoming = stepNumber > currentStep;
          
          return (
            <div key={step?.id} className="flex items-center space-x-3">
              <div className={`flex items-center justify-center w-8 h-8 rounded-full border-2 transition-all ${
                isCompleted 
                  ? 'bg-success border-success text-white' 
                  : isCurrent 
                    ? 'bg-primary border-primary text-white' :'bg-muted border-border text-muted-foreground'
              }`}>
                {isCompleted ? (
                  <Icon name="Check" size={16} />
                ) : (
                  <span className="text-sm font-medium">{stepNumber}</span>
                )}
              </div>
              <div className="flex-1">
                <div className={`font-medium ${
                  isCompleted ? 'text-success' : isCurrent ? 'text-primary' : 'text-muted-foreground'
                }`}>
                  {step?.title}
                </div>
                <div className="text-sm text-muted-foreground">{step?.description}</div>
              </div>
              {step?.isOptional && (
                <span className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded">Optional</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StepIndicator;