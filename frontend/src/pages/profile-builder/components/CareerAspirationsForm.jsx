import React, { useState } from 'react';

import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';

const CareerAspirationsForm = ({ data, onUpdate, onNext, onBack }) => {
  const [aspirations, setAspirations] = useState(data?.aspirations || {
    shortTermGoals: [],
    longTermVision: '',
    preferredIndustries: [],
    preferredRoles: [],
    salaryExpectation: '',
    workEnvironment: '',
    careerMotivation: '',
    skillsToLearn: [],
    mentorshipInterest: false,
    leadershipAspiration: false,
    entrepreneurialInterest: false
  });

  const shortTermGoalOptions = [
    { value: 'gain-experience', label: 'Gain practical work experience' },
    { value: 'build-network', label: 'Build professional network' },
    { value: 'develop-skills', label: 'Develop technical skills' },
    { value: 'earn-income', label: 'Earn steady income' },
    { value: 'explore-careers', label: 'Explore different career paths' },
    { value: 'get-certified', label: 'Get industry certifications' },
    { value: 'find-mentor', label: 'Find a mentor' },
    { value: 'build-portfolio', label: 'Build strong portfolio' }
  ];

  const industryOptions = [
    { value: 'technology', label: 'Technology & Software' },
    { value: 'finance', label: 'Finance & Banking' },
    { value: 'healthcare', label: 'Healthcare & Life Sciences' },
    { value: 'education', label: 'Education & Training' },
    { value: 'marketing', label: 'Marketing & Advertising' },
    { value: 'consulting', label: 'Consulting' },
    { value: 'retail', label: 'Retail & E-commerce' },
    { value: 'manufacturing', label: 'Manufacturing' },
    { value: 'media', label: 'Media & Entertainment' },
    { value: 'nonprofit', label: 'Non-profit & Social Impact' },
    { value: 'government', label: 'Government & Public Sector' },
    { value: 'startup', label: 'Startups & Entrepreneurship' }
  ];

  const roleOptions = [
    { value: 'software-developer', label: 'Software Developer' },
    { value: 'data-analyst', label: 'Data Analyst' },
    { value: 'product-manager', label: 'Product Manager' },
    { value: 'marketing-specialist', label: 'Marketing Specialist' },
    { value: 'business-analyst', label: 'Business Analyst' },
    { value: 'designer', label: 'UI/UX Designer' },
    { value: 'consultant', label: 'Consultant' },
    { value: 'project-manager', label: 'Project Manager' },
    { value: 'sales-representative', label: 'Sales Representative' },
    { value: 'content-creator', label: 'Content Creator' },
    { value: 'researcher', label: 'Researcher' },
    { value: 'teacher', label: 'Teacher/Trainer' }
  ];

  const salaryRanges = [
    { value: '0-3', label: '₹0 - ₹3 LPA' },
    { value: '3-5', label: '₹3 - ₹5 LPA' },
    { value: '5-8', label: '₹5 - ₹8 LPA' },
    { value: '8-12', label: '₹8 - ₹12 LPA' },
    { value: '12-18', label: '₹12 - ₹18 LPA' },
    { value: '18-25', label: '₹18 - ₹25 LPA' },
    { value: '25+', label: '₹25+ LPA' }
  ];

  const workEnvironmentOptions = [
    { value: 'startup', label: 'Fast-paced startup environment' },
    { value: 'corporate', label: 'Structured corporate environment' },
    { value: 'remote', label: 'Remote/distributed team' },
    { value: 'hybrid', label: 'Hybrid work model' },
    { value: 'collaborative', label: 'Highly collaborative team' },
    { value: 'independent', label: 'Independent work style' },
    { value: 'creative', label: 'Creative and innovative culture' },
    { value: 'stable', label: 'Stable and established company' }
  ];

  const skillsToLearnOptions = [
    { value: 'programming', label: 'Programming Languages' },
    { value: 'data-science', label: 'Data Science & Analytics' },
    { value: 'digital-marketing', label: 'Digital Marketing' },
    { value: 'project-management', label: 'Project Management' },
    { value: 'public-speaking', label: 'Public Speaking' },
    { value: 'leadership', label: 'Leadership Skills' },
    { value: 'financial-analysis', label: 'Financial Analysis' },
    { value: 'design-thinking', label: 'Design Thinking' },
    { value: 'cloud-computing', label: 'Cloud Computing' },
    { value: 'artificial-intelligence', label: 'AI/Machine Learning' },
    { value: 'blockchain', label: 'Blockchain Technology' },
    { value: 'cybersecurity', label: 'Cybersecurity' }
  ];

  const handleInputChange = (field, value) => {
    setAspirations(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    onUpdate({ aspirations });
    onNext();
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center space-x-2 mb-6">
        <Icon name="Target" size={20} className="text-primary" />
        <h2 className="font-heading text-xl font-semibold">Career Aspirations</h2>
      </div>
      <div className="space-y-6">
        {/* Short-term Goals */}
        <div>
          <Select
            label="Short-term Goals (Next 6 months)"
            placeholder="Select your immediate goals"
            options={shortTermGoalOptions}
            value={aspirations?.shortTermGoals}
            onChange={(value) => handleInputChange('shortTermGoals', value)}
            multiple
            description="What do you want to achieve in the next 6 months?"
          />
        </div>

        {/* Long-term Vision */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Long-term Vision (2-3 years)
          </label>
          <textarea
            value={aspirations?.longTermVision}
            onChange={(e) => handleInputChange('longTermVision', e?.target?.value)}
            placeholder="Describe where you see yourself in 2-3 years. What role do you want? What impact do you want to make?"
            rows={4}
            className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
          />
          <p className="text-xs text-muted-foreground mt-1">
            Be specific about your career goals, desired position, and the impact you want to create
          </p>
        </div>

        {/* Preferred Industries */}
        <Select
          label="Preferred Industries"
          placeholder="Select industries that interest you"
          options={industryOptions}
          value={aspirations?.preferredIndustries}
          onChange={(value) => handleInputChange('preferredIndustries', value)}
          multiple
          searchable
          description="Choose up to 3-4 industries you're most interested in"
        />

        {/* Preferred Roles */}
        <Select
          label="Preferred Job Roles"
          placeholder="Select roles you're interested in"
          options={roleOptions}
          value={aspirations?.preferredRoles}
          onChange={(value) => handleInputChange('preferredRoles', value)}
          multiple
          searchable
          description="What types of roles align with your career goals?"
        />

        {/* Salary Expectations */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select
            label="Salary Expectation"
            placeholder="Select expected salary range"
            options={salaryRanges}
            value={aspirations?.salaryExpectation}
            onChange={(value) => handleInputChange('salaryExpectation', value)}
            description="Your expected annual salary range"
          />
          <Select
            label="Preferred Work Environment"
            placeholder="Select work environment"
            options={workEnvironmentOptions}
            value={aspirations?.workEnvironment}
            onChange={(value) => handleInputChange('workEnvironment', value)}
            description="What type of work culture suits you?"
          />
        </div>

        {/* Career Motivation */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            What Motivates You?
          </label>
          <textarea
            value={aspirations?.careerMotivation}
            onChange={(e) => handleInputChange('careerMotivation', e?.target?.value)}
            placeholder="What drives you in your career? Is it making an impact, solving problems, financial success, work-life balance, or something else?"
            rows={3}
            className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
          />
        </div>

        {/* Skills to Learn */}
        <Select
          label="Skills You Want to Learn"
          placeholder="Select skills you want to develop"
          options={skillsToLearnOptions}
          value={aspirations?.skillsToLearn}
          onChange={(value) => handleInputChange('skillsToLearn', value)}
          multiple
          searchable
          description="What new skills do you want to acquire to reach your goals?"
        />

        {/* Career Interests */}
        <div className="space-y-3">
          <h3 className="font-medium text-foreground">Career Interests</h3>
          <div className="space-y-2">
            <Checkbox
              label="I'm interested in mentorship opportunities"
              checked={aspirations?.mentorshipInterest}
              onChange={(e) => handleInputChange('mentorshipInterest', e?.target?.checked)}
              description="Connect with experienced professionals for guidance"
            />
            <Checkbox
              label="I aspire to leadership roles"
              checked={aspirations?.leadershipAspiration}
              onChange={(e) => handleInputChange('leadershipAspiration', e?.target?.checked)}
              description="I want to lead teams and make strategic decisions"
            />
            <Checkbox
              label="I'm interested in entrepreneurship"
              checked={aspirations?.entrepreneurialInterest}
              onChange={(e) => handleInputChange('entrepreneurialInterest', e?.target?.checked)}
              description="I want to start my own business or work in startups"
            />
          </div>
        </div>

        {/* AI Career Matching */}
        <div className="bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <Icon name="Sparkles" size={20} className="text-purple-600 mt-0.5" />
            <div>
              <h3 className="font-medium text-purple-900 mb-1">AI Career Matching</h3>
              <p className="text-sm text-purple-700 mb-3">
                Based on your aspirations, our AI will:
              </p>
              <ul className="text-sm text-purple-700 space-y-1">
                <li>• Match you with relevant job opportunities</li>
                <li>• Suggest skill development paths</li>
                <li>• Connect you with industry mentors</li>
                <li>• Recommend networking events and communities</li>
                <li>• Track your progress towards career goals</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Goals Summary */}
        {(aspirations?.shortTermGoals?.length > 0 || aspirations?.longTermVision) && (
          <div className="bg-muted rounded-lg p-4">
            <h3 className="font-medium text-foreground mb-3">Your Career Journey</h3>
            
            {aspirations?.shortTermGoals?.length > 0 && (
              <div className="mb-3">
                <h4 className="text-sm font-medium text-foreground mb-2">Next 6 Months:</h4>
                <div className="flex flex-wrap gap-2">
                  {aspirations?.shortTermGoals?.map((goal) => (
                    <span key={goal} className="px-2 py-1 bg-primary text-primary-foreground text-xs rounded">
                      {shortTermGoalOptions?.find(g => g?.value === goal)?.label}
                    </span>
                  ))}
                </div>
              </div>
            )}
            
            {aspirations?.longTermVision && (
              <div>
                <h4 className="text-sm font-medium text-foreground mb-2">2-3 Years Vision:</h4>
                <p className="text-sm text-muted-foreground">{aspirations?.longTermVision}</p>
              </div>
            )}
          </div>
        )}
      </div>
      <div className="flex justify-between mt-6">
        <Button variant="outline" onClick={onBack} iconName="ArrowLeft" iconPosition="left">
          Back
        </Button>
        <Button 
          onClick={handleNext} 
          iconName="ArrowRight" 
          iconPosition="right"
        >
          Continue to Preview
        </Button>
      </div>
    </div>
  );
};

export default CareerAspirationsForm;