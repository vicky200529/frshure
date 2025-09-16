import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';

const EducationForm = ({ data, onUpdate, onNext, onBack }) => {
  const [educationList, setEducationList] = useState(data?.education || []);
  const [currentEducation, setCurrentEducation] = useState({
    institution: '',
    degree: '',
    field: '',
    startYear: '',
    endYear: '',
    isCurrentlyStudying: false,
    grade: '',
    achievements: ''
  });
  const [isEditing, setIsEditing] = useState(false);
  const [editIndex, setEditIndex] = useState(-1);
  const [errors, setErrors] = useState({});

  const degreeOptions = [
    { value: 'bachelor', label: 'Bachelor\'s Degree' },
    { value: 'master', label: 'Master\'s Degree' },
    { value: 'phd', label: 'PhD' },
    { value: 'diploma', label: 'Diploma' },
    { value: 'certificate', label: 'Certificate' },
    { value: 'associate', label: 'Associate Degree' },
    { value: '12th', label: 'Class XII (12th)' },
    { value: '10th', label: 'Class X (10th)' }
  ];

  const fieldOptions = [
    { value: 'computer-science', label: 'Computer Science' },
    { value: 'information-technology', label: 'Information Technology' },
    { value: 'engineering', label: 'Engineering' },
    { value: 'business-administration', label: 'Business Administration' },
    { value: 'commerce', label: 'Commerce' },
    { value: 'arts', label: 'Arts' },
    { value: 'science', label: 'Science' },
    { value: 'mathematics', label: 'Mathematics' },
    { value: 'economics', label: 'Economics' },
    { value: 'psychology', label: 'Psychology' },
    { value: 'other', label: 'Other' }
  ];

  const indianUniversities = [
    { value: 'iit-bombay', label: 'Indian Institute of Technology, Bombay' },
    { value: 'iit-delhi', label: 'Indian Institute of Technology, Delhi' },
    { value: 'iit-kanpur', label: 'Indian Institute of Technology, Kanpur' },
    { value: 'iisc-bangalore', label: 'Indian Institute of Science, Bangalore' },
    { value: 'delhi-university', label: 'University of Delhi' },
    { value: 'mumbai-university', label: 'University of Mumbai' },
    { value: 'pune-university', label: 'Savitribai Phule Pune University' },
    { value: 'anna-university', label: 'Anna University, Chennai' },
    { value: 'jadavpur-university', label: 'Jadavpur University, Kolkata' },
    { value: 'bits-pilani', label: 'BITS Pilani' },
    { value: 'vit-vellore', label: 'VIT University, Vellore' },
    { value: 'manipal-university', label: 'Manipal Academy of Higher Education' }
  ];

  const currentYear = new Date()?.getFullYear();
  const yearOptions = Array.from({ length: 20 }, (_, i) => {
    const year = currentYear - i + 5;
    return { value: year?.toString(), label: year?.toString() };
  });

  const handleInputChange = (field, value) => {
    setCurrentEducation(prev => ({ ...prev, [field]: value }));
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateEducation = () => {
    const newErrors = {};
    
    if (!currentEducation?.institution?.trim()) newErrors.institution = 'Institution is required';
    if (!currentEducation?.degree) newErrors.degree = 'Degree is required';
    if (!currentEducation?.field) newErrors.field = 'Field of study is required';
    if (!currentEducation?.startYear) newErrors.startYear = 'Start year is required';
    if (!currentEducation?.isCurrentlyStudying && !currentEducation?.endYear) {
      newErrors.endYear = 'End year is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleAddEducation = () => {
    if (validateEducation()) {
      if (isEditing) {
        const updatedList = [...educationList];
        updatedList[editIndex] = { ...currentEducation, id: Date.now() };
        setEducationList(updatedList);
        setIsEditing(false);
        setEditIndex(-1);
      } else {
        setEducationList(prev => [...prev, { ...currentEducation, id: Date.now() }]);
      }
      
      setCurrentEducation({
        institution: '',
        degree: '',
        field: '',
        startYear: '',
        endYear: '',
        isCurrentlyStudying: false,
        grade: '',
        achievements: ''
      });
    }
  };

  const handleEditEducation = (index) => {
    setCurrentEducation(educationList?.[index]);
    setIsEditing(true);
    setEditIndex(index);
  };

  const handleDeleteEducation = (index) => {
    setEducationList(prev => prev?.filter((_, i) => i !== index));
  };

  const handleNext = () => {
    onUpdate({ education: educationList });
    onNext();
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center space-x-2 mb-6">
        <Icon name="GraduationCap" size={20} className="text-primary" />
        <h2 className="font-heading text-xl font-semibold">Education Details</h2>
      </div>
      {/* Education List */}
      {educationList?.length > 0 && (
        <div className="space-y-4 mb-6">
          <h3 className="font-medium text-foreground">Added Education</h3>
          {educationList?.map((edu, index) => (
            <div key={edu?.id} className="bg-muted rounded-lg p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h4 className="font-medium text-foreground">{edu?.degree} in {edu?.field}</h4>
                  <p className="text-muted-foreground">{edu?.institution}</p>
                  <p className="text-sm text-muted-foreground">
                    {edu?.startYear} - {edu?.isCurrentlyStudying ? 'Present' : edu?.endYear}
                    {edu?.grade && ` • ${edu?.grade}`}
                  </p>
                  {edu?.achievements && (
                    <p className="text-sm text-muted-foreground mt-1">{edu?.achievements}</p>
                  )}
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleEditEducation(index)}
                    iconName="Edit"
                  >
                    Edit
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDeleteEducation(index)}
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
      {/* Add/Edit Education Form */}
      <div className="space-y-4">
        <h3 className="font-medium text-foreground">
          {isEditing ? 'Edit Education' : 'Add Education'}
        </h3>

        <Select
          label="Institution"
          placeholder="Search and select your institution"
          options={indianUniversities}
          value={currentEducation?.institution}
          onChange={(value) => handleInputChange('institution', value)}
          error={errors?.institution}
          searchable
          required
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select
            label="Degree"
            placeholder="Select degree type"
            options={degreeOptions}
            value={currentEducation?.degree}
            onChange={(value) => handleInputChange('degree', value)}
            error={errors?.degree}
            required
          />
          <Select
            label="Field of Study"
            placeholder="Select field of study"
            options={fieldOptions}
            value={currentEducation?.field}
            onChange={(value) => handleInputChange('field', value)}
            error={errors?.field}
            searchable
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select
            label="Start Year"
            placeholder="Select start year"
            options={yearOptions}
            value={currentEducation?.startYear}
            onChange={(value) => handleInputChange('startYear', value)}
            error={errors?.startYear}
            required
          />
          <Select
            label="End Year"
            placeholder="Select end year"
            options={yearOptions}
            value={currentEducation?.endYear}
            onChange={(value) => handleInputChange('endYear', value)}
            error={errors?.endYear}
            disabled={currentEducation?.isCurrentlyStudying}
            required={!currentEducation?.isCurrentlyStudying}
          />
        </div>

        <Checkbox
          label="I am currently studying here"
          checked={currentEducation?.isCurrentlyStudying}
          onChange={(e) => {
            handleInputChange('isCurrentlyStudying', e?.target?.checked);
            if (e?.target?.checked) {
              handleInputChange('endYear', '');
            }
          }}
        />

        <Input
          label="Grade/CGPA"
          type="text"
          placeholder="e.g., 8.5 CGPA, 85%, First Class"
          value={currentEducation?.grade}
          onChange={(e) => handleInputChange('grade', e?.target?.value)}
          description="Optional: Your academic performance"
        />

        <Input
          label="Achievements"
          type="text"
          placeholder="e.g., Dean's List, Academic Excellence Award, Research Publications"
          value={currentEducation?.achievements}
          onChange={(e) => handleInputChange('achievements', e?.target?.value)}
          description="Optional: Notable achievements during this education"
        />

        <Button
          onClick={handleAddEducation}
          iconName={isEditing ? "Save" : "Plus"}
          iconPosition="left"
        >
          {isEditing ? 'Update Education' : 'Add Education'}
        </Button>
      </div>
      {/* Verification Badge Info */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-4 mt-6">
        <div className="flex items-start space-x-3">
          <Icon name="Shield" size={20} className="text-green-600 mt-0.5" />
          <div>
            <h3 className="font-medium text-green-900 mb-1">Education Verification</h3>
            <p className="text-sm text-green-700">
              We'll verify your education details with your institution to add a verification badge to your profile. 
              This increases your credibility with employers by up to 40%.
            </p>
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
          disabled={educationList?.length === 0}
        >
          Continue to Skills
        </Button>
      </div>
    </div>
  );
};

export default EducationForm;