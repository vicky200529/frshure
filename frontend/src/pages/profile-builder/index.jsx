import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import ProfileHeader from './components/ProfileHeader';
import StepIndicator from './components/StepIndicator';
import PersonalInfoForm from './components/PersonalInfoForm';
import EducationForm from './components/EducationForm';
import SkillsAssessment from './components/SkillsAssessment';
import ExperienceForm from './components/ExperienceForm';
import AvailabilityCalendar from './components/AvailabilityCalendar';
import CareerAspirationsForm from './components/CareerAspirationsForm';
import ProfilePreview from './components/ProfilePreview';

const ProfileBuilder = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [profileData, setProfileData] = useState({
    // Personal Info
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    location: '',
    profilePhoto: '',
    headline: '',
    bio: '',
    
    // Education
    education: [],
    
    // Skills
    skills: [],
    skillLevels: {},
    assessmentResults: {},
    
    // Experience
    experience: [],
    
    // Availability
    availability: {},
    
    // Career Aspirations
    aspirations: {}
  });

  const steps = [
    {
      id: 1,
      title: 'Personal Information',
      description: 'Basic details and professional photo',
      component: PersonalInfoForm,
      isOptional: false
    },
    {
      id: 2,
      title: 'Education Details',
      description: 'Academic background and qualifications',
      component: EducationForm,
      isOptional: false
    },
    {
      id: 3,
      title: 'Skills Assessment',
      description: 'Skills evaluation and verification',
      component: SkillsAssessment,
      isOptional: false
    },
    {
      id: 4,
      title: 'Work Experience',
      description: 'Professional and project experience',
      component: ExperienceForm,
      isOptional: true
    },
    {
      id: 5,
      title: 'Availability',
      description: 'Schedule and work preferences',
      component: AvailabilityCalendar,
      isOptional: false
    },
    {
      id: 6,
      title: 'Career Goals',
      description: 'Aspirations and future plans',
      component: CareerAspirationsForm,
      isOptional: true
    },
    {
      id: 7,
      title: 'Preview & Complete',
      description: 'Review and finalize your profile',
      component: ProfilePreview,
      isOptional: false
    }
  ];

  const totalSteps = steps?.length;

  // Calculate profile strength
  const calculateProfileStrength = () => {
    let strength = 0;
    
    // Personal Info (25%)
    if (profileData?.firstName && profileData?.lastName) strength += 5;
    if (profileData?.email && profileData?.phone) strength += 5;
    if (profileData?.profilePhoto) strength += 5;
    if (profileData?.headline) strength += 5;
    if (profileData?.bio) strength += 5;
    
    // Education (15%)
    if (profileData?.education && profileData?.education?.length > 0) strength += 15;
    
    // Skills (20%)
    if (profileData?.skills && profileData?.skills?.length >= 3) strength += 10;
    if (profileData?.assessmentResults && Object.keys(profileData?.assessmentResults)?.length > 0) strength += 10;
    
    // Experience (15%)
    if (profileData?.experience && profileData?.experience?.length > 0) strength += 15;
    
    // Availability (15%)
    if (profileData?.availability && profileData?.availability?.workType) strength += 15;
    
    // Career Goals (10%)
    if (profileData?.aspirations && profileData?.aspirations?.longTermVision) strength += 10;
    
    return Math.min(strength, 100);
  };

  // Calculate estimated completion time
  const calculateCompletionTime = () => {
    const profileStrength = calculateProfileStrength();
    const remainingSteps = totalSteps - currentStep + 1;
    const avgTimePerStep = 5; // minutes
    const estimatedMinutes = remainingSteps * avgTimePerStep;
    
    if (estimatedMinutes < 60) {
      return `${estimatedMinutes} min`;
    } else {
      const hours = Math.floor(estimatedMinutes / 60);
      const minutes = estimatedMinutes % 60;
      return `${hours}h ${minutes}m`;
    }
  };

  const profileStrength = calculateProfileStrength();
  const completionTime = calculateCompletionTime();

  const handleStepUpdate = (stepData) => {
    setProfileData(prev => ({ ...prev, ...stepData }));
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleComplete = () => {
    // Save profile data to localStorage or send to API
    localStorage.setItem('frshure_profile', JSON.stringify(profileData));
    
    // Show success message and redirect
    alert('Profile created successfully! You can now start applying for jobs.');
    navigate('/student-dashboard');
  };

  // Auto-save functionality
  useEffect(() => {
    const autoSave = setTimeout(() => {
      localStorage.setItem('frshure_profile_draft', JSON.stringify(profileData));
    }, 2000);

    return () => clearTimeout(autoSave);
  }, [profileData]);

  // Load draft on component mount
  useEffect(() => {
    const savedDraft = localStorage.getItem('frshure_profile_draft');
    if (savedDraft) {
      try {
        const parsedData = JSON.parse(savedDraft);
        setProfileData(parsedData);
      } catch (error) {
        console.error('Error loading profile draft:', error);
      }
    }
  }, []);

  const CurrentStepComponent = steps?.[currentStep - 1]?.component;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="pt-16 lg:pt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <ProfileHeader 
            profileStrength={profileStrength}
            completionTime={completionTime}
          />
          
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Step Indicator - Sidebar on desktop, top on mobile */}
            <div className="lg:col-span-1">
              <StepIndicator 
                currentStep={currentStep}
                totalSteps={totalSteps}
                steps={steps}
              />
            </div>
            
            {/* Main Content */}
            <div className="lg:col-span-3">
              <CurrentStepComponent
                data={profileData}
                onUpdate={handleStepUpdate}
                onNext={handleNext}
                onBack={handleBack}
                onComplete={handleComplete}
              />
            </div>
          </div>
          
          {/* Mobile Progress Bar */}
          <div className="lg:hidden mt-6 bg-card border border-border rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Progress</span>
              <span className="text-sm text-muted-foreground">
                Step {currentStep} of {totalSteps}
              </span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className="bg-primary rounded-full h-2 transition-all duration-300"
                style={{ width: `${(currentStep / totalSteps) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileBuilder;