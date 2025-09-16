import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const JobPostingForm = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    title: '',
    company: '',
    location: '',
    type: 'full-time',
    salary: '',
    description: '',
    requirements: '',
    benefits: ''
  });

  const [selectedTemplate, setSelectedTemplate] = useState(null);

  const jobTemplates = [
    {
      id: 1,
      name: "Software Developer",
      description: "Full-stack development position with modern technologies",
      requirements: "React, Node.js, JavaScript, Git",
      category: "Technology"
    },
    {
      id: 2,
      name: "Marketing Intern",
      description: "Digital marketing and content creation role",
      requirements: "Social media, Content writing, Analytics",
      category: "Marketing"
    },
    {
      id: 3,
      name: "Data Analyst",
      description: "Data analysis and visualization position",
      requirements: "Python, SQL, Excel, Tableau",
      category: "Analytics"
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleTemplateSelect = (template) => {
    setSelectedTemplate(template?.id);
    setFormData(prev => ({
      ...prev,
      title: template?.name,
      description: template?.description,
      requirements: template?.requirements
    }));
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    console.log('Job posting submitted:', formData);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-lg shadow-brand-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-heading font-bold text-foreground">Post New Job</h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <Icon name="X" size={20} />
          </Button>
        </div>

        <div className="p-6">
          {/* Job Templates */}
          <div className="mb-6">
            <h3 className="text-lg font-heading font-semibold text-foreground mb-4">Choose a Template (Optional)</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {jobTemplates?.map((template) => (
                <div
                  key={template?.id}
                  onClick={() => handleTemplateSelect(template)}
                  className={`p-4 border rounded-lg cursor-pointer transition-brand ${
                    selectedTemplate === template?.id
                      ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-foreground">{template?.name}</h4>
                    <span className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded">
                      {template?.category}
                    </span>
                  </div>
                  <p className="text-sm text-text-secondary">{template?.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Job Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Job Title"
                type="text"
                name="title"
                value={formData?.title}
                onChange={handleInputChange}
                placeholder="e.g. Frontend Developer"
                required
              />
              <Input
                label="Company Name"
                type="text"
                name="company"
                value={formData?.company}
                onChange={handleInputChange}
                placeholder="e.g. Tech Solutions Inc."
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Location"
                type="text"
                name="location"
                value={formData?.location}
                onChange={handleInputChange}
                placeholder="e.g. Mumbai, Maharashtra"
                required
              />
              <Input
                label="Salary Range"
                type="text"
                name="salary"
                value={formData?.salary}
                onChange={handleInputChange}
                placeholder="e.g. ₹25,000 - ₹40,000"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Job Description</label>
              <textarea
                name="description"
                value={formData?.description}
                onChange={handleInputChange}
                rows={4}
                className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Describe the role, responsibilities, and what makes this opportunity exciting..."
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Requirements</label>
              <textarea
                name="requirements"
                value={formData?.requirements}
                onChange={handleInputChange}
                rows={3}
                className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="List required skills, experience, and qualifications..."
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Benefits & Perks</label>
              <textarea
                name="benefits"
                value={formData?.benefits}
                onChange={handleInputChange}
                rows={3}
                className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Flexible hours, learning opportunities, mentorship, etc..."
              />
            </div>

            <div className="flex items-center justify-end space-x-4 pt-6 border-t border-border">
              <Button variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit" variant="default">
                <Icon name="Plus" size={16} />
                Post Job
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default JobPostingForm;