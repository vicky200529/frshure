import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import SearchBar from './components/SearchBar';
import JobCard from './components/JobCard';
import SmartRecommendations from './components/SmartRecommendations';
import FilterSidebar from './components/FilterSidebar';
import MapView from './components/MapView';
import SavedJobsPanel from './components/SavedJobsPanel';

const JobDiscoveryEngine = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    location: 'Any location',
    hourlyRate: 'any',
    workType: 'All types',
    duration: 'Any duration',
    skills: [],
    learningOpportunity: false,
    quickApply: false,
    highMatch: false
  });
  const [savedJobs, setSavedJobs] = useState([]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isMapVisible, setIsMapVisible] = useState(false);
  const [isSavedPanelOpen, setIsSavedPanelOpen] = useState(false);
  const [sortBy, setSortBy] = useState('relevance');
  const [viewMode, setViewMode] = useState('grid');

  // Mock job data
  const mockJobs = [
    {
      id: 1,
      title: "Content Writer & Social Media Manager",
      company: {
        name: "Digital Marketing Agency",
        logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=64&h=64&fit=crop&crop=center"
      },
      description: "Create engaging content for social media platforms and manage client accounts. Perfect for students with creative writing skills looking to gain real-world marketing experience.",
      location: "Remote / Delhi NCR",
      workType: "Remote",
      duration: "2-3 months",
      hourlyRate: 180,
      totalEarnings: 28800,
      deadline: "2025-01-20",
      skillMatchScore: 85,
      requiredSkills: [
        { name: "Content Writing", hasSkill: true },
        { name: "Social Media", hasSkill: true },
        { name: "Canva", hasSkill: false, canLearn: true },
        { name: "Analytics", hasSkill: false, canLearn: true }
      ],
      missingSkills: ["Canva", "Analytics"],
      hasLearningOpportunity: true,
      canQuickApply: true
    },
    {
      id: 2,
      title: "Data Entry & Excel Analysis",
      company: {
        name: "TechCorp Solutions",
        logo: "https://images.unsplash.com/photo-1560472355-536de3962603?w=64&h=64&fit=crop&crop=center"
      },
      description: "Handle data entry tasks and create basic Excel reports. Great opportunity to develop analytical skills while earning steady income.",
      location: "Gurgaon, Haryana",
      workType: "On-site",
      duration: "1-2 months",
      hourlyRate: 120,
      totalEarnings: 19200,
      deadline: "2025-01-25",
      skillMatchScore: 92,
      requiredSkills: [
        { name: "Excel", hasSkill: true },
        { name: "Data Entry", hasSkill: true },
        { name: "Attention to Detail", hasSkill: true }
      ],
      missingSkills: [],
      hasLearningOpportunity: false,
      canQuickApply: true
    },
    {
      id: 3,
      title: "Junior Graphic Designer",
      company: {
        name: "Creative Studio",
        logo: "https://images.unsplash.com/photo-1572021335469-31706a17aaef?w=64&h=64&fit=crop&crop=center"
      },
      description: "Design marketing materials, social media graphics, and basic branding elements. Mentorship provided by senior designers.",
      location: "Mumbai, Maharashtra",
      workType: "Hybrid",
      duration: "3+ months",
      hourlyRate: 220,
      totalEarnings: 42240,
      deadline: "2025-01-18",
      skillMatchScore: 68,
      requiredSkills: [
        { name: "Photoshop", hasSkill: false, canLearn: true },
        { name: "Illustrator", hasSkill: false, canLearn: true },
        { name: "Creative Thinking", hasSkill: true },
        { name: "Brand Design", hasSkill: false, canLearn: true }
      ],
      missingSkills: ["Photoshop", "Illustrator", "Brand Design"],
      hasLearningOpportunity: true,
      canQuickApply: false
    },
    {
      id: 4,
      title: "Customer Support Representative",
      company: {
        name: "E-commerce Platform",
        logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=64&h=64&fit=crop&crop=center"
      },
      description: "Handle customer inquiries via chat and email. Flexible weekend shifts available. Training provided for product knowledge.",
      location: "Bangalore, Karnataka",
      workType: "Remote",
      duration: "1-4 weeks",
      hourlyRate: 95,
      totalEarnings: 7600,
      deadline: "2025-01-22",
      skillMatchScore: 78,
      requiredSkills: [
        { name: "Communication", hasSkill: true },
        { name: "Problem Solving", hasSkill: true },
        { name: "CRM Software", hasSkill: false, canLearn: true }
      ],
      missingSkills: ["CRM Software"],
      hasLearningOpportunity: true,
      canQuickApply: true
    },
    {
      id: 5,
      title: "Research Assistant",
      company: {
        name: "Market Research Firm",
        logo: "https://images.unsplash.com/photo-1560472355-b33ff0c44a43?w=64&h=64&fit=crop&crop=center"
      },
      description: "Conduct online research, compile reports, and assist with data analysis. Perfect for students interested in market research and analytics.",
      location: "Pune, Maharashtra",
      workType: "Remote",
      duration: "2-3 months",
      hourlyRate: 160,
      totalEarnings: 25600,
      deadline: "2025-01-28",
      skillMatchScore: 81,
      requiredSkills: [
        { name: "Research Skills", hasSkill: true },
        { name: "Report Writing", hasSkill: true },
        { name: "Data Analysis", hasSkill: false, canLearn: true },
        { name: "Survey Tools", hasSkill: false, canLearn: true }
      ],
      missingSkills: ["Data Analysis", "Survey Tools"],
      hasLearningOpportunity: true,
      canQuickApply: false
    },
    {
      id: 6,
      title: "Video Editing Assistant",
      company: {
        name: "Media Production House",
        logo: "https://images.unsplash.com/photo-1572021335469-31706a17aaef?w=64&h=64&fit=crop&crop=center"
      },
      description: "Edit short-form videos for social media, add subtitles, and create thumbnails. Learn from experienced video editors.",
      location: "Chennai, Tamil Nadu",
      workType: "On-site",
      duration: "1-3 months",
      hourlyRate: 200,
      totalEarnings: 32000,
      deadline: "2025-01-24",
      skillMatchScore: 55,
      requiredSkills: [
        { name: "Video Editing", hasSkill: false, canLearn: true },
        { name: "Adobe Premiere", hasSkill: false, canLearn: true },
        { name: "Creative Vision", hasSkill: true },
        { name: "Attention to Detail", hasSkill: true }
      ],
      missingSkills: ["Video Editing", "Adobe Premiere"],
      hasLearningOpportunity: true,
      canQuickApply: false
    }
  ];

  // Mock recommendations
  const mockRecommendations = [
    {
      id: 101,
      title: "Marketing Intern",
      company: "StartupCo",
      location: "Remote",
      hourlyRate: 150,
      matchScore: 88,
      reasons: ["Skill match", "Location preference", "Similar roles applied"]
    },
    {
      id: 102,
      title: "Content Creator",
      company: "Digital Agency",
      location: "Delhi NCR",
      hourlyRate: 175,
      matchScore: 82,
      reasons: ["High skill match", "Learning opportunity", "Peer success"]
    },
    {
      id: 103,
      title: "Data Analyst Trainee",
      company: "Analytics Firm",
      location: "Bangalore",
      hourlyRate: 140,
      matchScore: 76,
      reasons: ["Career growth", "Skill development", "High demand"]
    }
  ];

  const handleSearch = (query) => {
    setSearchQuery(query);
    // Implement search logic here
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleClearFilters = () => {
    setFilters({
      location: 'Any location',
      hourlyRate: 'any',
      workType: 'All types',
      duration: 'Any duration',
      skills: [],
      learningOpportunity: false,
      quickApply: false,
      highMatch: false
    });
  };

  const handleSaveJob = (jobId) => {
    const job = mockJobs?.find(j => j?.id === jobId);
    if (job && !savedJobs?.find(s => s?.id === jobId)) {
      setSavedJobs([...savedJobs, job]);
    }
  };

  const handleRemoveSaved = (jobId) => {
    setSavedJobs(savedJobs?.filter(job => job?.id !== jobId));
  };

  const handleApply = (jobId) => {
    // Implement apply logic here
    console.log('Applying to job:', jobId);
  };

  const handleApplyRecommendation = (recId) => {
    // Implement recommendation apply logic here
    console.log('Applying to recommendation:', recId);
  };

  const isJobSaved = (jobId) => {
    return savedJobs?.some(job => job?.id === jobId);
  };

  // Filter jobs based on current filters
  const filteredJobs = mockJobs?.filter(job => {
    if (filters?.location !== 'Any location' && !job?.location?.toLowerCase()?.includes(filters?.location?.toLowerCase())) {
      return false;
    }
    if (filters?.workType !== 'All types' && job?.workType !== filters?.workType) {
      return false;
    }
    if (filters?.learningOpportunity && !job?.hasLearningOpportunity) {
      return false;
    }
    if (filters?.quickApply && !job?.canQuickApply) {
      return false;
    }
    if (filters?.highMatch && job?.skillMatchScore < 80) {
      return false;
    }
    return true;
  });

  // Sort jobs
  const sortedJobs = [...filteredJobs]?.sort((a, b) => {
    switch (sortBy) {
      case 'hourlyRate':
        return b?.hourlyRate - a?.hourlyRate;
      case 'skillMatch':
        return b?.skillMatchScore - a?.skillMatchScore;
      case 'deadline':
        return new Date(a.deadline) - new Date(b.deadline);
      default:
        return b?.skillMatchScore - a?.skillMatchScore;
    }
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="lg:pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-2 mb-4">
              <Icon name="Search" size={24} className="text-primary" />
              <h1 className="font-heading font-bold text-3xl text-foreground">Job Discovery Engine</h1>
            </div>
            <p className="text-muted-foreground text-lg">
              Find the perfect opportunities that match your skills and career goals
            </p>
          </div>

          {/* Search Bar */}
          <div className="mb-8">
            <SearchBar
              onSearch={handleSearch}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
            />
          </div>

          <div className="flex gap-8">
            {/* Sidebar */}
            <div className="hidden lg:block w-80 flex-shrink-0">
              <FilterSidebar
                filters={filters}
                onFilterChange={handleFilterChange}
                onClearFilters={handleClearFilters}
                isOpen={true}
                onClose={() => {}}
              />
            </div>

            {/* Main Content */}
            <div className="flex-1 min-w-0">
              {/* Controls Bar */}
              <div className="flex items-center justify-between mb-6 bg-card border border-border rounded-lg p-4">
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-muted-foreground">
                    {sortedJobs?.length} jobs found
                  </span>
                  
                  {/* Mobile Filter Button */}
                  <Button
                    variant="outline"
                    size="sm"
                    className="lg:hidden"
                    onClick={() => setIsFilterOpen(true)}
                    iconName="Filter"
                    iconPosition="left"
                  >
                    Filters
                  </Button>
                </div>

                <div className="flex items-center space-x-3">
                  {/* Sort Dropdown */}
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e?.target?.value)}
                    className="px-3 py-2 border border-border rounded-md bg-input text-foreground text-sm"
                  >
                    <option value="relevance">Most Relevant</option>
                    <option value="hourlyRate">Highest Pay</option>
                    <option value="skillMatch">Best Match</option>
                    <option value="deadline">Deadline</option>
                  </select>

                  {/* View Toggle */}
                  <div className="flex border border-border rounded-md overflow-hidden">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-2 ${viewMode === 'grid' ? 'bg-primary text-primary-foreground' : 'bg-card text-muted-foreground hover:text-foreground'}`}
                    >
                      <Icon name="Grid3X3" size={16} />
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={`p-2 ${viewMode === 'list' ? 'bg-primary text-primary-foreground' : 'bg-card text-muted-foreground hover:text-foreground'}`}
                    >
                      <Icon name="List" size={16} />
                    </button>
                  </div>

                  {/* Map Toggle */}
                  <Button
                    variant={isMapVisible ? "default" : "outline"}
                    size="sm"
                    onClick={() => setIsMapVisible(!isMapVisible)}
                    iconName="Map"
                    iconPosition="left"
                  >
                    Map
                  </Button>

                  {/* Saved Jobs */}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsSavedPanelOpen(true)}
                    iconName="Bookmark"
                    iconPosition="left"
                  >
                    Saved ({savedJobs?.length})
                  </Button>
                </div>
              </div>

              {/* Map View */}
              {isMapVisible && (
                <div className="mb-8">
                  <MapView
                    jobs={sortedJobs}
                    isVisible={isMapVisible}
                    onToggle={() => setIsMapVisible(false)}
                  />
                </div>
              )}

              <div className="flex gap-8">
                {/* Job Results */}
                <div className="flex-1">
                  {sortedJobs?.length === 0 ? (
                    <div className="text-center py-16 bg-card border border-border rounded-lg">
                      <Icon name="Search" size={64} className="text-muted-foreground mx-auto mb-4" />
                      <h3 className="font-heading font-semibold text-xl text-foreground mb-2">
                        No jobs found
                      </h3>
                      <p className="text-muted-foreground mb-6">
                        Try adjusting your filters or search terms
                      </p>
                      <Button onClick={handleClearFilters}>
                        Clear All Filters
                      </Button>
                    </div>
                  ) : (
                    <div className={`grid gap-6 ${
                      viewMode === 'grid' ?'grid-cols-1' :'grid-cols-1'
                    }`}>
                      {sortedJobs?.map((job) => (
                        <JobCard
                          key={job?.id}
                          job={job}
                          onSave={handleSaveJob}
                          onApply={handleApply}
                          isSaved={isJobSaved(job?.id)}
                        />
                      ))}
                    </div>
                  )}

                  {/* Load More */}
                  {sortedJobs?.length > 0 && (
                    <div className="text-center mt-8">
                      <Button variant="outline" size="lg">
                        Load More Jobs
                      </Button>
                    </div>
                  )}
                </div>

                {/* Smart Recommendations */}
                <div className="hidden xl:block w-80 flex-shrink-0">
                  <SmartRecommendations
                    recommendations={mockRecommendations}
                    onApplyRecommendation={handleApplyRecommendation}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Mobile Filter Sidebar */}
      <FilterSidebar
        filters={filters}
        onFilterChange={handleFilterChange}
        onClearFilters={handleClearFilters}
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
      />
      {/* Saved Jobs Panel */}
      <SavedJobsPanel
        savedJobs={savedJobs}
        onRemoveSaved={handleRemoveSaved}
        onApply={handleApply}
        isOpen={isSavedPanelOpen}
        onToggle={() => setIsSavedPanelOpen(!isSavedPanelOpen)}
      />
    </div>
  );
};

export default JobDiscoveryEngine;