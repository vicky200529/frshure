import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';

const SkillsAssessment = ({ data, onUpdate, onNext, onBack }) => {
  const [selectedSkills, setSelectedSkills] = useState(data?.skills || []);
  const [skillLevels, setSkillLevels] = useState(data?.skillLevels || {});
  const [assessmentResults, setAssessmentResults] = useState(data?.assessmentResults || {});
  const [activeAssessment, setActiveAssessment] = useState(null);

  const skillCategories = {
    technical: [
      { value: 'javascript', label: 'JavaScript', hasAssessment: true },
      { value: 'python', label: 'Python', hasAssessment: true },
      { value: 'java', label: 'Java', hasAssessment: true },
      { value: 'react', label: 'React.js', hasAssessment: true },
      { value: 'nodejs', label: 'Node.js', hasAssessment: true },
      { value: 'html-css', label: 'HTML/CSS', hasAssessment: true },
      { value: 'sql', label: 'SQL', hasAssessment: true },
      { value: 'git', label: 'Git/Version Control', hasAssessment: false },
      { value: 'aws', label: 'AWS', hasAssessment: false },
      { value: 'docker', label: 'Docker', hasAssessment: false }
    ],
    soft: [
      { value: 'communication', label: 'Communication', hasAssessment: true },
      { value: 'teamwork', label: 'Teamwork', hasAssessment: true },
      { value: 'leadership', label: 'Leadership', hasAssessment: true },
      { value: 'problem-solving', label: 'Problem Solving', hasAssessment: true },
      { value: 'time-management', label: 'Time Management', hasAssessment: true },
      { value: 'adaptability', label: 'Adaptability', hasAssessment: false },
      { value: 'creativity', label: 'Creativity', hasAssessment: false },
      { value: 'critical-thinking', label: 'Critical Thinking', hasAssessment: false }
    ],
    business: [
      { value: 'project-management', label: 'Project Management', hasAssessment: true },
      { value: 'data-analysis', label: 'Data Analysis', hasAssessment: true },
      { value: 'digital-marketing', label: 'Digital Marketing', hasAssessment: true },
      { value: 'content-writing', label: 'Content Writing', hasAssessment: true },
      { value: 'customer-service', label: 'Customer Service', hasAssessment: true },
      { value: 'sales', label: 'Sales', hasAssessment: false },
      { value: 'accounting', label: 'Accounting', hasAssessment: false },
      { value: 'research', label: 'Research', hasAssessment: false }
    ]
  };

  const levelOptions = [
    { value: 'beginner', label: 'Beginner' },
    { value: 'intermediate', label: 'Intermediate' },
    { value: 'advanced', label: 'Advanced' },
    { value: 'expert', label: 'Expert' }
  ];

  const handleSkillToggle = (skill) => {
    setSelectedSkills(prev => {
      const isSelected = prev?.some(s => s?.value === skill?.value);
      if (isSelected) {
        // Remove skill and its level
        const newSkillLevels = { ...skillLevels };
        delete newSkillLevels?.[skill?.value];
        setSkillLevels(newSkillLevels);
        return prev?.filter(s => s?.value !== skill?.value);
      } else {
        // Add skill
        return [...prev, skill];
      }
    });
  };

  const handleLevelChange = (skillValue, level) => {
    setSkillLevels(prev => ({
      ...prev,
      [skillValue]: level
    }));
  };

  const startAssessment = (skill) => {
    setActiveAssessment(skill);
  };

  const completeAssessment = (skill, score) => {
    setAssessmentResults(prev => ({
      ...prev,
      [skill?.value]: {
        score,
        completedAt: new Date()?.toISOString(),
        verified: true
      }
    }));
    setActiveAssessment(null);
  };

  const getSkillScore = (skillValue) => {
    return assessmentResults?.[skillValue]?.score || null;
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBadge = (score) => {
    if (score >= 80) return 'bg-green-100 text-green-800';
    if (score >= 60) return 'bg-yellow-100 text-yellow-800';
    return 'bg-red-100 text-red-800';
  };

  const handleNext = () => {
    onUpdate({
      skills: selectedSkills,
      skillLevels,
      assessmentResults
    });
    onNext();
  };

  const renderSkillCategory = (categoryName, skills) => (
    <div key={categoryName} className="space-y-4">
      <h3 className="font-medium text-foreground capitalize">{categoryName} Skills</h3>
      <div className="space-y-3">
        {skills?.map((skill) => {
          const isSelected = selectedSkills?.some(s => s?.value === skill?.value);
          const currentLevel = skillLevels?.[skill?.value];
          const score = getSkillScore(skill?.value);
          
          return (
            <div key={skill?.value} className="border border-border rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <Checkbox
                  label={skill?.label}
                  checked={isSelected}
                  onChange={() => handleSkillToggle(skill)}
                />
                {skill?.hasAssessment && isSelected && (
                  <div className="flex items-center space-x-2">
                    {score !== null ? (
                      <div className="flex items-center space-x-2">
                        <span className={`text-sm font-medium ${getScoreColor(score)}`}>
                          {score}%
                        </span>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${getScoreBadge(score)}`}>
                          Verified
                        </span>
                      </div>
                    ) : (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => startAssessment(skill)}
                        iconName="Play"
                        iconPosition="left"
                      >
                        Take Assessment
                      </Button>
                    )}
                  </div>
                )}
              </div>
              {isSelected && (
                <div className="mt-3">
                  <Select
                    label="Proficiency Level"
                    placeholder="Select your level"
                    options={levelOptions}
                    value={currentLevel}
                    onChange={(value) => handleLevelChange(skill?.value, value)}
                    className="max-w-xs"
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  if (activeAssessment) {
    return (
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="text-center space-y-4">
          <Icon name="Target" size={48} className="text-primary mx-auto" />
          <h2 className="font-heading text-2xl font-semibold">
            {activeAssessment?.label} Assessment
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Complete this interactive assessment to verify your {activeAssessment?.label} skills. 
            This will add a verification badge to your profile.
          </p>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 max-w-md mx-auto">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Clock" size={16} className="text-blue-600" />
              <span className="text-sm font-medium text-blue-900">Assessment Details</span>
            </div>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• Duration: 15-20 minutes</li>
              <li>• Questions: 10-15 practical scenarios</li>
              <li>• Pass score: 60% or higher</li>
              <li>• Retake available after 24 hours</li>
            </ul>
          </div>

          <div className="flex justify-center space-x-4">
            <Button
              variant="outline"
              onClick={() => setActiveAssessment(null)}
            >
              Cancel
            </Button>
            <Button
              onClick={() => {
                // Simulate assessment completion with random score
                const score = Math.floor(Math.random() * 40) + 60; // 60-100
                completeAssessment(activeAssessment, score);
              }}
              iconName="Play"
              iconPosition="left"
            >
              Start Assessment
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center space-x-2 mb-6">
        <Icon name="Zap" size={20} className="text-primary" />
        <h2 className="font-heading text-xl font-semibold">Skills & Assessment</h2>
      </div>
      <div className="space-y-6">
        {Object.entries(skillCategories)?.map(([category, skills]) => 
          renderSkillCategory(category, skills)
        )}
      </div>
      {/* Skills Summary */}
      {selectedSkills?.length > 0 && (
        <div className="bg-muted rounded-lg p-4 mt-6">
          <h3 className="font-medium text-foreground mb-3">Selected Skills Summary</h3>
          <div className="flex flex-wrap gap-2">
            {selectedSkills?.map((skill) => {
              const level = skillLevels?.[skill?.value];
              const score = getSkillScore(skill?.value);
              
              return (
                <div key={skill?.value} className="bg-card border border-border rounded-lg px-3 py-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium">{skill?.label}</span>
                    {level && (
                      <span className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded">
                        {level}
                      </span>
                    )}
                    {score !== null && (
                      <div className="flex items-center space-x-1">
                        <Icon name="Shield" size={12} className="text-green-600" />
                        <span className="text-xs text-green-600">{score}%</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
      {/* Assessment Benefits */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-4 mt-6">
        <div className="flex items-start space-x-3">
          <Icon name="Award" size={20} className="text-green-600 mt-0.5" />
          <div>
            <h3 className="font-medium text-green-900 mb-1">Skill Verification Benefits</h3>
            <ul className="text-sm text-green-700 space-y-1">
              <li>• Verified skills get 3x more employer views</li>
              <li>• Higher chances of getting matched with relevant jobs</li>
              <li>• Stand out from other candidates</li>
              <li>• Build credibility with potential employers</li>
            </ul>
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
          disabled={selectedSkills?.length === 0}
        >
          Continue to Experience
        </Button>
      </div>
    </div>
  );
};

export default SkillsAssessment;