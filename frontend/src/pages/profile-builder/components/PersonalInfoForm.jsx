import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const PersonalInfoForm = ({ data, onUpdate, onNext }) => {
  const [formData, setFormData] = useState({
    firstName: data?.firstName || '',
    lastName: data?.lastName || '',
    email: data?.email || '',
    phone: data?.phone || '',
    location: data?.location || '',
    profilePhoto: data?.profilePhoto || '',
    headline: data?.headline || '',
    bio: data?.bio || '',
    ...data
  });

  const [errors, setErrors] = useState({});
  const [photoPreview, setPhotoPreview] = useState(formData?.profilePhoto);

  const locationOptions = [
    { value: 'mumbai', label: 'Mumbai, Maharashtra' },
    { value: 'delhi', label: 'New Delhi, Delhi' },
    { value: 'bangalore', label: 'Bangalore, Karnataka' },
    { value: 'hyderabad', label: 'Hyderabad, Telangana' },
    { value: 'chennai', label: 'Chennai, Tamil Nadu' },
    { value: 'pune', label: 'Pune, Maharashtra' },
    { value: 'kolkata', label: 'Kolkata, West Bengal' },
    { value: 'ahmedabad', label: 'Ahmedabad, Gujarat' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handlePhotoUpload = (event) => {
    const file = event?.target?.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const photoUrl = e?.target?.result;
        setPhotoPreview(photoUrl);
        handleInputChange('profilePhoto', photoUrl);
      };
      reader?.readAsDataURL(file);
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData?.firstName?.trim()) newErrors.firstName = 'First name is required';
    if (!formData?.lastName?.trim()) newErrors.lastName = 'Last name is required';
    if (!formData?.email?.trim()) newErrors.email = 'Email is required';
    if (!formData?.phone?.trim()) newErrors.phone = 'Phone number is required';
    if (!formData?.location) newErrors.location = 'Location is required';
    if (!formData?.headline?.trim()) newErrors.headline = 'Professional headline is required';
    
    if (formData?.email && !/\S+@\S+\.\S+/?.test(formData?.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (formData?.phone && !/^\d{10}$/?.test(formData?.phone?.replace(/\D/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (validateForm()) {
      onUpdate(formData);
      onNext();
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center space-x-2 mb-6">
        <Icon name="User" size={20} className="text-primary" />
        <h2 className="font-heading text-xl font-semibold">Personal Information</h2>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Profile Photo Section */}
        <div className="flex flex-col md:flex-row md:items-start space-y-4 md:space-y-0 md:space-x-6">
          <div className="flex flex-col items-center space-y-3">
            <div className="relative">
              <div className="w-24 h-24 rounded-full overflow-hidden bg-muted border-2 border-border">
                {photoPreview ? (
                  <Image 
                    src={photoPreview} 
                    alt="Profile preview" 
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Icon name="User" size={32} className="text-muted-foreground" />
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={() => document.getElementById('photo-upload')?.click()}
                className="absolute -bottom-1 -right-1 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center hover:bg-primary/90 transition-colors"
              >
                <Icon name="Camera" size={16} />
              </button>
            </div>
            <input
              id="photo-upload"
              type="file"
              accept="image/*"
              onChange={handlePhotoUpload}
              className="hidden"
            />
            <div className="text-center">
              <p className="text-sm font-medium">Profile Photo</p>
              <p className="text-xs text-muted-foreground">Recommended: 400x400px</p>
            </div>
          </div>

          <div className="flex-1 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="First Name"
                type="text"
                placeholder="Enter your first name"
                value={formData?.firstName}
                onChange={(e) => handleInputChange('firstName', e?.target?.value)}
                error={errors?.firstName}
                required
              />
              <Input
                label="Last Name"
                type="text"
                placeholder="Enter your last name"
                value={formData?.lastName}
                onChange={(e) => handleInputChange('lastName', e?.target?.value)}
                error={errors?.lastName}
                required
              />
            </div>

            <Input
              label="Professional Headline"
              type="text"
              placeholder="e.g., Computer Science Student | Full-Stack Developer"
              value={formData?.headline}
              onChange={(e) => handleInputChange('headline', e?.target?.value)}
              error={errors?.headline}
              description="A brief, compelling description of your professional identity"
              required
            />
          </div>
        </div>

        {/* Contact Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Email Address"
            type="email"
            placeholder="your.email@example.com"
            value={formData?.email}
            onChange={(e) => handleInputChange('email', e?.target?.value)}
            error={errors?.email}
            required
          />
          <Input
            label="Phone Number"
            type="tel"
            placeholder="+91 98765 43210"
            value={formData?.phone}
            onChange={(e) => handleInputChange('phone', e?.target?.value)}
            error={errors?.phone}
            required
          />
        </div>

        <Select
          label="Current Location"
          placeholder="Select your city"
          options={locationOptions}
          value={formData?.location}
          onChange={(value) => handleInputChange('location', value)}
          error={errors?.location}
          searchable
          required
        />

        <Input
          label="Bio"
          type="text"
          placeholder="Tell us about yourself, your interests, and career goals..."
          value={formData?.bio}
          onChange={(e) => handleInputChange('bio', e?.target?.value)}
          description="A brief introduction that helps employers understand who you are (optional)"
        />

        {/* AI Suggestions */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <Icon name="Lightbulb" size={20} className="text-blue-600 mt-0.5" />
            <div>
              <h3 className="font-medium text-blue-900 mb-1">AI Profile Tips</h3>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• Use a professional headshot with good lighting</li>
                <li>• Include relevant keywords in your headline</li>
                <li>• Keep your bio concise but engaging (2-3 sentences)</li>
                <li>• Mention your field of study and career interests</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <Button type="submit" iconName="ArrowRight" iconPosition="right">
            Continue to Education
          </Button>
        </div>
      </form>
    </div>
  );
};

export default PersonalInfoForm;