import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';

const ExperienceForm = ({ data, onUpdate, onNext, onBack }) => {
  const [experienceList, setExperienceList] = useState(data?.experience || []);
  const [currentExperience, setCurrentExperience] = useState({
    type: '',
    title: '',
    company: '',
    location: '',
    startDate: '',
    endDate: '',
    isCurrentRole: false,
    description: '',
    achievements: '',
    skills: [],
    portfolio: []
  });
  const [isEditing, setIsEditing] = useState(false);
  const [editIndex, setEditIndex] = useState(-1);
  const [errors, setErrors] = useState({});

  const experienceTypes = [
    { value: 'internship', label: 'Internship' },
    { value: 'part-time', label: 'Part-time Job' },
    { value: 'full-time', label: 'Full-time Job' },
    { value: 'freelance', label: 'Freelance Project' },
    { value: 'volunteer', label: 'Volunteer Work' },
    { value: 'project', label: 'Personal Project' },
    { value: 'research', label: 'Research Work' }
  ];

  const skillOptions = [
    { value: 'javascript', label: 'JavaScript' },
    { value: 'python', label: 'Python' },
    { value: 'react', label: 'React.js' },
    { value: 'nodejs', label: 'Node.js' },
    { value: 'project-management', label: 'Project Management' },
    { value: 'communication', label: 'Communication' },
    { value: 'teamwork', label: 'Teamwork' },
    { value: 'leadership', label: 'Leadership' },
    { value: 'data-analysis', label: 'Data Analysis' },
    { value: 'content-writing', label: 'Content Writing' }
  ];

  const handleInputChange = (field, value) => {
    setCurrentExperience(prev => ({ ...prev, [field]: value }));
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleSkillsChange = (skills) => {
    setCurrentExperience(prev => ({ ...prev, skills }));
  };

  const validateExperience = () => {
    const newErrors = {};
    
    if (!currentExperience?.type) newErrors.type = 'Experience type is required';
    if (!currentExperience?.title?.trim()) newErrors.title = 'Title/Role is required';
    if (!currentExperience?.company?.trim()) newErrors.company = 'Company/Organization is required';
    if (!currentExperience?.startDate) newErrors.startDate = 'Start date is required';
    if (!currentExperience?.isCurrentRole && !currentExperience?.endDate) {
      newErrors.endDate = 'End date is required';
    }
    if (!currentExperience?.description?.trim()) newErrors.description = 'Description is required';

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleAddExperience = () => {
    if (validateExperience()) {
      if (isEditing) {
        const updatedList = [...experienceList];
        updatedList[editIndex] = { ...currentExperience, id: Date.now() };
        setExperienceList(updatedList);
        setIsEditing(false);
        setEditIndex(-1);
      } else {
        setExperienceList(prev => [...prev, { ...currentExperience, id: Date.now() }]);
      }
      
      setCurrentExperience({
        type: '',
        title: '',
        company: '',
        location: '',
        startDate: '',
        endDate: '',
        isCurrentRole: false,
        description: '',
        achievements: '',
        skills: [],
        portfolio: []
      });
    }
  };

  const handleEditExperience = (index) => {
    setCurrentExperience(experienceList?.[index]);
    setIsEditing(true);
    setEditIndex(index);
  };

  const handleDeleteExperience = (index) => {
    setExperienceList(prev => prev?.filter((_, i) => i !== index));
  };

  const handleFileUpload = (event) => {
    const files = Array.from(event?.target?.files);
    const portfolioFiles = files?.map(file => ({
      name: file?.name,
      size: file?.size,
      type: file?.type,
      url: URL.createObjectURL(file)
    }));
    
    setCurrentExperience(prev => ({
      ...prev,
      portfolio: [...prev?.portfolio, ...portfolioFiles]
    }));
  };

  const removePortfolioFile = (index) => {
    setCurrentExperience(prev => ({
      ...prev,
      portfolio: prev?.portfolio?.filter((_, i) => i !== index)
    }));
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    return new Date(dateString)?.toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short'
    });
  };

  const handleNext = () => {
    onUpdate({ experience: experienceList });
    onNext();
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center space-x-2 mb-6">
        <Icon name="Briefcase" size={20} className="text-primary" />
        <h2 className="font-heading text-xl font-semibold">Work Experience</h2>
      </div>
      {/* Experience List */}
      {experienceList?.length > 0 && (
        <div className="space-y-4 mb-6">
          <h3 className="font-medium text-foreground">Added Experience</h3>
          {experienceList?.map((exp, index) => (
            <div key={exp?.id} className="bg-muted rounded-lg p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <h4 className="font-medium text-foreground">{exp?.title}</h4>
                    <span className="px-2 py-1 bg-primary text-primary-foreground text-xs rounded">
                      {experienceTypes?.find(t => t?.value === exp?.type)?.label}
                    </span>
                  </div>
                  <p className="text-muted-foreground">{exp?.company}</p>
                  <p className="text-sm text-muted-foreground">
                    {formatDate(exp?.startDate)} - {exp?.isCurrentRole ? 'Present' : formatDate(exp?.endDate)}
                    {exp?.location && ` • ${exp?.location}`}
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">{exp?.description}</p>
                  {exp?.skills?.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2">
                      {exp?.skills?.map((skill, skillIndex) => (
                        <span key={skillIndex} className="px-2 py-1 bg-accent text-accent-foreground text-xs rounded">
                          {skillOptions?.find(s => s?.value === skill)?.label || skill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleEditExperience(index)}
                    iconName="Edit"
                  >
                    Edit
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDeleteExperience(index)}
                    iconName="Trash2"
                  >
                    Delete
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      {/* Add/Edit Experience Form */}
      <div className="space-y-4">
        <h3 className="font-medium text-foreground">
          {isEditing ? 'Edit Experience' : 'Add Experience'}
        </h3>

        <Select
          label="Experience Type"
          placeholder="Select experience type"
          options={experienceTypes}
          value={currentExperience?.type}
          onChange={(value) => handleInputChange('type', value)}
          error={errors?.type}
          required
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Job Title/Role"
            type="text"
            placeholder="e.g., Software Developer Intern"
            value={currentExperience?.title}
            onChange={(e) => handleInputChange('title', e?.target?.value)}
            error={errors?.title}
            required
          />
          <Input
            label="Company/Organization"
            type="text"
            placeholder="e.g., Tech Solutions Pvt Ltd"
            value={currentExperience?.company}
            onChange={(e) => handleInputChange('company', e?.target?.value)}
            error={errors?.company}
            required
          />
        </div>

        <Input
          label="Location"
          type="text"
          placeholder="e.g., Mumbai, Maharashtra"
          value={currentExperience?.location}
          onChange={(e) => handleInputChange('location', e?.target?.value)}
          description="Optional: Work location"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Start Date"
            type="date"
            value={currentExperience?.startDate}
            onChange={(e) => handleInputChange('startDate', e?.target?.value)}
            error={errors?.startDate}
            required
          />
          <Input
            label="End Date"
            type="date"
            value={currentExperience?.endDate}
            onChange={(e) => handleInputChange('endDate', e?.target?.value)}
            error={errors?.endDate}
            disabled={currentExperience?.isCurrentRole}
            required={!currentExperience?.isCurrentRole}
          />
        </div>

        <Checkbox
          label="I currently work here"
          checked={currentExperience?.isCurrentRole}
          onChange={(e) => {
            handleInputChange('isCurrentRole', e?.target?.checked);
            if (e?.target?.checked) {
              handleInputChange('endDate', '');
            }
          }}
        />

        <Input
          label="Description"
          type="text"
          placeholder="Describe your role, responsibilities, and what you learned..."
          value={currentExperience?.description}
          onChange={(e) => handleInputChange('description', e?.target?.value)}
          error={errors?.description}
          description="Describe your key responsibilities and contributions"
          required
        />

        <Input
          label="Key Achievements"
          type="text"
          placeholder="e.g., Increased website performance by 30%, Led a team of 5 developers"
          value={currentExperience?.achievements}
          onChange={(e) => handleInputChange('achievements', e?.target?.value)}
          description="Optional: Highlight your major accomplishments"
        />

        <Select
          label="Skills Used"
          placeholder="Select skills you used in this role"
          options={skillOptions}
          value={currentExperience?.skills}
          onChange={handleSkillsChange}
          multiple
          searchable
          description="Select the skills you developed or used in this experience"
        />

        {/* Portfolio Upload */}
        <div className="space-y-3">
          <label className="block text-sm font-medium text-foreground">
            Portfolio/Work Samples
          </label>
          <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
            <Icon name="Upload" size={32} className="text-muted-foreground mx-auto mb-2" />
            <p className="text-sm text-muted-foreground mb-2">
              Upload work samples, certificates, or project screenshots
            </p>
            <input
              type="file"
              multiple
              accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.gif"
              onChange={handleFileUpload}
              className="hidden"
              id="portfolio-upload"
            />
            <Button
              variant="outline"
              size="sm"
              onClick={() => document.getElementById('portfolio-upload')?.click()}
              iconName="Plus"
              iconPosition="left"
            >
              Add Files
            </Button>
          </div>
          
          {currentExperience?.portfolio?.length > 0 && (
            <div className="space-y-2">
              <p className="text-sm font-medium">Uploaded Files:</p>
              {currentExperience?.portfolio?.map((file, index) => (
                <div key={index} className="flex items-center justify-between bg-muted rounded p-2">
                  <div className="flex items-center space-x-2">
                    <Icon name="File" size={16} />
                    <span className="text-sm">{file?.name}</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removePortfolioFile(index)}
                    iconName="X"
                  >
                    Remove
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>

        <Button
          onClick={handleAddExperience}
          iconName={isEditing ? "Save" : "Plus"}
          iconPosition="left"
        >
          {isEditing ? 'Update Experience' : 'Add Experience'}
        </Button>
      </div>
      {/* No Experience Option */}
      {experienceList?.length === 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6">
          <div className="flex items-start space-x-3">
            <Icon name="Info" size={20} className="text-blue-600 mt-0.5" />
            <div>
              <h3 className="font-medium text-blue-900 mb-1">New to the workforce?</h3>
              <p className="text-sm text-blue-700 mb-3">
                No worries! Include any relevant experience like:
              </p>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• Personal projects or coursework</li>
                <li>• Volunteer work or community service</li>
                <li>• Freelance or part-time work</li>
                <li>• Leadership roles in college</li>
                <li>• Internships or training programs</li>
              </ul>
            </div>
          </div>
        </div>
      )}
      <div className="flex justify-between mt-6">
        <Button variant="outline" onClick={onBack} iconName="ArrowLeft" iconPosition="left">
          Back
        </Button>
        <Button 
          onClick={handleNext} 
          iconName="ArrowRight" 
          iconPosition="right"
        >
          Continue to Availability
        </Button>
      </div>
    </div>
  );
};

export default ExperienceForm;