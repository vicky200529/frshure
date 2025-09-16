import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import WelcomeCard from './components/WelcomeCard';
import QuickStats from './components/QuickStats';
import RecommendedJobs from './components/RecommendedJobs';
import SkillProgress from './components/SkillProgress';
import GrowthTimeline from './components/GrowthTimeline';
import QuickActions from './components/QuickActions';
import NotificationCenter from './components/NotificationCenter';
import AnalyticsWidget from './components/AnalyticsWidget';
import MobileBottomNav from './components/MobileBottomNav';

const StudentDashboard = () => {
  const [availabilityStatus, setAvailabilityStatus] = useState('available');

  // Mock data
  const userData = {
    name: "Priya Sharma",
    weeklyEarnings: 12500,
    earningsGrowth: 15.2
  };

  const quickStats = {
    activeApplications: 8,
    profileViews: 142,
    skillMatchRate: 87,
    responseRate: 65
  };

  const recommendedJobs = [
    {
      id: 1,
      title: "Frontend Developer Intern",
      company: "TechStart Solutions",
      companyLogo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop",
      hourlyRate: 450,
      type: "Part-time",
      location: "Bangalore",
      distance: "2.5 km",
      skillMatch: 92,
      skills: ["React", "JavaScript", "CSS", "HTML", "Git"],
      postedTime: "2 hours ago"
    },
    {
      id: 2,
      title: "UI/UX Design Assistant",
      company: "Creative Digital Agency",
      companyLogo: "https://images.unsplash.com/photo-1572021335469-31706a17aaef?w=100&h=100&fit=crop",
      hourlyRate: 380,
      type: "Freelance",
      location: "Remote",
      distance: "Remote",
      skillMatch: 85,
      skills: ["Figma", "Adobe XD", "Prototyping", "User Research"],
      postedTime: "5 hours ago"
    },
    {
      id: 3,
      title: "Content Writer",
      company: "Digital Marketing Hub",
      companyLogo: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=100&h=100&fit=crop",
      hourlyRate: 320,
      type: "Part-time",
      location: "Mumbai",
      distance: "4.1 km",
      skillMatch: 78,
      skills: ["Content Writing", "SEO", "Social Media", "Research"],
      postedTime: "1 day ago"
    }
  ];

  const skillsData = [
    {
      id: 1,
      name: "React Development",
      category: "Technical",
      progress: 85,
      level: 3,
      color: "blue",
      nextMilestone: "Complete Advanced Hooks Course"
    },
    {
      id: 2,
      name: "UI/UX Design",
      category: "Design",
      progress: 72,
      level: 2,
      color: "purple",
      nextMilestone: "Design System Fundamentals"
    },
    {
      id: 3,
      name: "Digital Marketing",
      category: "Marketing",
      progress: 68,
      level: 2,
      color: "green",
      nextMilestone: "Google Analytics Certification"
    },
    {
      id: 4,
      name: "Communication",
      category: "Communication",
      progress: 90,
      level: 4,
      color: "orange",
      nextMilestone: "Public Speaking Workshop"
    }
  ];

  const growthMilestones = [
    {
      id: 1,
      type: "achievement",
      title: "First ₹10,000 Earned!",
      description: "Congratulations on reaching your first earnings milestone",
      date: "2 days ago",
      reward: "₹500 Bonus",
      badge: "Achiever Badge"
    },
    {
      id: 2,
      type: "job_completed",
      title: "Website Redesign Project",
      description: "Successfully completed UI redesign for local restaurant",
      date: "1 week ago",
      reward: "₹3,200"
    },
    {
      id: 3,
      type: "skill_earned",
      title: "React Certification",
      description: "Earned React Developer certification from TechAcademy",
      date: "2 weeks ago",
      badge: "React Expert"
    },
    {
      id: 4,
      type: "profile_update",
      title: "Profile Enhancement",
      description: "Added portfolio projects and updated skills section",
      date: "3 weeks ago"
    }
  ];

  const notifications = [
    {
      id: 1,
      type: "application_update",
      title: "Application Status Update",
      message: "Your application for Frontend Developer role has been shortlisted!",
      time: "10 min ago",
      read: false,
      action: "View Details"
    },
    {
      id: 2,
      type: "new_match",
      title: "New Job Match",
      message: "3 new jobs match your skills and preferences",
      time: "2 hours ago",
      read: false,
      action: "View Jobs"
    },
    {
      id: 3,
      type: "achievement",
      title: "Skill Badge Earned",
      message: "You\'ve earned the \'JavaScript Expert\' badge!",
      time: "1 day ago",
      read: true
    },
    {
      id: 4,
      type: "reminder",
      title: "Profile Reminder",
      message: "Update your availability status for better job matches",
      time: "2 days ago",
      read: true
    }
  ];

  const weeklyAnalytics = [
    { day: 'Mon', earnings: 800, applications: 2 },
    { day: 'Tue', earnings: 1200, applications: 3 },
    { day: 'Wed', earnings: 950, applications: 1 },
    { day: 'Thu', earnings: 1800, applications: 4 },
    { day: 'Fri', earnings: 2200, applications: 2 },
    { day: 'Sat', earnings: 1500, applications: 1 },
    { day: 'Sun', earnings: 900, applications: 0 }
  ];

  const performanceMetrics = {
    applicationsSent: 13,
    responseRate: 65,
    weeklyEarnings: 9350
  };

  const handleUpdateAvailability = () => {
    setAvailabilityStatus(prev => prev === 'available' ? 'limited' : 'available');
  };

  useEffect(() => {
    // Scroll to top on component mount
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>Student Dashboard - FRSHURE | Track Your Career Growth</title>
        <meta name="description" content="Monitor your job applications, track earnings, develop skills, and grow your career with FRSHURE's comprehensive student dashboard." />
        <meta name="keywords" content="student dashboard, job tracking, career growth, skill development, earnings tracker" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        {/* Main Content */}
        <main className="lg:pt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            {/* Welcome Section */}
            <div className="mb-8">
              <WelcomeCard 
                userName={userData?.name}
                weeklyEarnings={userData?.weeklyEarnings}
                earningsGrowth={userData?.earningsGrowth}
              />
            </div>

            {/* Quick Stats */}
            <div className="mb-8">
              <QuickStats stats={quickStats} />
            </div>

            {/* Main Dashboard Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
              {/* Left Column - Jobs and Actions */}
              <div className="lg:col-span-2 space-y-8">
                <RecommendedJobs jobs={recommendedJobs} />
                <QuickActions 
                  availabilityStatus={availabilityStatus}
                  onUpdateAvailability={handleUpdateAvailability}
                />
              </div>

              {/* Right Column - Progress and Notifications */}
              <div className="space-y-8">
                <SkillProgress skills={skillsData} />
                <NotificationCenter notifications={notifications} />
              </div>
            </div>

            {/* Bottom Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20 lg:mb-8">
              <GrowthTimeline milestones={growthMilestones} />
              <AnalyticsWidget 
                weeklyData={weeklyAnalytics}
                performanceMetrics={performanceMetrics}
              />
            </div>
          </div>
        </main>

        {/* Mobile Bottom Navigation */}
        <MobileBottomNav />
      </div>
    </>
  );
};

export default StudentDashboard;