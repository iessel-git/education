import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { 
  BookOpen, 
  Calendar, 
  FileText, 
  MessageSquare,
  Bell,
  Clock,
  ChevronRight,
  Video,
  Download,
  CheckCircle,
  LogOut,
  GraduationCap,
  Home
} from 'lucide-react';

interface EnterClassPageProps {
  onNavigate: (page: string) => void;
}

const EnterClassPage: React.FC<EnterClassPageProps> = ({ onNavigate }) => {
  const { user, isAuthenticated, logout } = useAuth();

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <p className="text-gray-600">Please authenticate to access this page.</p>
        </div>
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    onNavigate('home');
  };

  const quickActions = [
    { icon: Video, label: 'Join Live Class', color: 'from-blue-500 to-cyan-500' },
    { icon: FileText, label: 'View Assignments', color: 'from-emerald-500 to-teal-500' },
    { icon: Calendar, label: 'Class Schedule', color: 'from-purple-500 to-pink-500' },
    { icon: MessageSquare, label: 'Discussion Forum', color: 'from-orange-500 to-red-500' },
  ];

  const upcomingClasses = [
    { subject: 'Physics', time: '9:00 AM', teacher: 'Dr. Adebayo', room: 'Virtual Room A' },
    { subject: 'Mathematics', time: '11:00 AM', teacher: 'Mrs. Okonkwo', room: 'Virtual Room B' },
    { subject: 'Chemistry', time: '2:00 PM', teacher: 'Mr. Ibrahim', room: 'Virtual Room C' },
  ];

  const recentAnnouncements = [
    { title: 'Mid-Term Examinations Schedule Released', date: 'Jan 2, 2026', priority: 'high' },
    { title: 'Science Fair Registration Now Open', date: 'Jan 1, 2026', priority: 'normal' },
    { title: 'Library Hours Extended for Exam Period', date: 'Dec 30, 2025', priority: 'normal' },
  ];

  const assignments = [
    { subject: 'Physics', title: 'Wave Motion Problem Set', due: 'Jan 5, 2026', status: 'pending' },
    { subject: 'Mathematics', title: 'Calculus Practice', due: 'Jan 4, 2026', status: 'submitted' },
    { subject: 'Chemistry', title: 'Lab Report: Titration', due: 'Jan 6, 2026', status: 'pending' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation Bar */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#1a2332] to-[#2d3a4f] rounded-lg flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-[#d4af37]" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-[#1a2332]">Deskon</h1>
                <p className="text-xs text-gray-500 -mt-0.5">Class Portal</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => onNavigate('home')}
                className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-[#1a2332] hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Home className="w-4 h-4" />
                <span className="hidden sm:inline text-sm font-medium">Home</span>
              </button>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline text-sm font-medium">Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="bg-gradient-to-r from-[#1a2332] to-[#2d3a4f] py-8 lg:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <p className="text-[#d4af37] text-sm font-medium mb-1">Welcome back,</p>
              <h1 className="text-2xl lg:text-3xl font-bold text-white">{user?.name}</h1>
              <p className="text-gray-400 text-sm mt-1">Science Pathway • Year 2</p>
            </div>
            <div className="flex items-center gap-4">
              <button className="relative p-3 bg-white/10 rounded-xl hover:bg-white/20 transition-colors">
                <Bell className="w-5 h-5 text-white" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
              </button>
              <div className="bg-white/10 rounded-xl px-4 py-2">
                <p className="text-xs text-gray-400">Current Term</p>
                <p className="text-white font-medium">First Term 2025/2026</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Quick Actions */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {quickActions.map((action, index) => (
            <button
              key={index}
              className="bg-white rounded-xl p-4 lg:p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100 text-left"
            >
              <div className={`w-12 h-12 bg-gradient-to-br ${action.color} rounded-xl flex items-center justify-center mb-3`}>
                <action.icon className="w-6 h-6 text-white" />
              </div>
              <p className="font-medium text-[#1a2332]">{action.label}</p>
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Today's Classes */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-[#1a2332]">Today's Classes</h2>
                <button className="text-[#d4af37] text-sm font-medium hover:underline">View Full Schedule</button>
              </div>
              <div className="space-y-4">
                {upcomingClasses.map((cls, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-xl"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-[#1a2332] rounded-xl flex items-center justify-center">
                        <BookOpen className="w-6 h-6 text-[#d4af37]" />
                      </div>
                      <div>
                        <h3 className="font-medium text-[#1a2332]">{cls.subject}</h3>
                        <p className="text-sm text-gray-500">{cls.teacher} • {cls.room}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-[#1a2332]">
                        <Clock className="w-4 h-4" />
                        <span className="font-medium">{cls.time}</span>
                      </div>
                      <button className="mt-1 text-xs text-[#d4af37] font-medium hover:underline">
                        Join Class
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Assignments */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-[#1a2332]">Pending Assignments</h2>
                <button className="text-[#d4af37] text-sm font-medium hover:underline">View All</button>
              </div>
              <div className="space-y-4">
                {assignments.map((assignment, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-xl"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        assignment.status === 'submitted' ? 'bg-green-100' : 'bg-amber-100'
                      }`}>
                        {assignment.status === 'submitted' ? (
                          <CheckCircle className="w-5 h-5 text-green-600" />
                        ) : (
                          <FileText className="w-5 h-5 text-amber-600" />
                        )}
                      </div>
                      <div>
                        <h3 className="font-medium text-[#1a2332]">{assignment.title}</h3>
                        <p className="text-sm text-gray-500">{assignment.subject}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">Due: {assignment.due}</p>
                      <span className={`text-xs font-medium ${
                        assignment.status === 'submitted' ? 'text-green-600' : 'text-amber-600'
                      }`}>
                        {assignment.status === 'submitted' ? 'Submitted' : 'Pending'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Resources */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-lg font-semibold text-[#1a2332] mb-6">Learning Resources</h2>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { title: 'Physics Textbook', type: 'PDF', size: '15.2 MB' },
                  { title: 'Chemistry Lab Manual', type: 'PDF', size: '8.7 MB' },
                  { title: 'Math Formula Sheet', type: 'PDF', size: '2.1 MB' },
                  { title: 'Biology Notes', type: 'PDF', size: '12.4 MB' },
                ].map((resource, index) => (
                  <button
                    key={index}
                    className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-left"
                  >
                    <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                      <FileText className="w-5 h-5 text-red-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-[#1a2332] truncate">{resource.title}</p>
                      <p className="text-xs text-gray-500">{resource.type} • {resource.size}</p>
                    </div>
                    <Download className="w-4 h-4 text-gray-400" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Announcements */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-[#1a2332]">Announcements</h2>
                <Bell className="w-5 h-5 text-gray-400" />
              </div>
              <div className="space-y-4">
                {recentAnnouncements.map((announcement, index) => (
                  <div
                    key={index}
                    className="p-3 bg-gray-50 rounded-xl cursor-pointer hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-start gap-2">
                      {announcement.priority === 'high' && (
                        <span className="w-2 h-2 bg-red-500 rounded-full mt-1.5 flex-shrink-0" />
                      )}
                      <div>
                        <p className="font-medium text-[#1a2332] text-sm">{announcement.title}</p>
                        <p className="text-xs text-gray-500 mt-1">{announcement.date}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Academic Progress */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-lg font-semibold text-[#1a2332] mb-6">Academic Progress</h2>
              <div className="space-y-4">
                {[
                  { subject: 'Physics', score: 85, grade: 'A' },
                  { subject: 'Mathematics', score: 78, grade: 'B' },
                  { subject: 'Chemistry', score: 82, grade: 'A' },
                  { subject: 'Biology', score: 75, grade: 'B' },
                ].map((subject, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-[#1a2332]">{subject.subject}</span>
                      <span className="text-sm text-gray-600">{subject.score}% ({subject.grade})</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-[#d4af37] h-2 rounded-full transition-all"
                        style={{ width: `${subject.score}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-6 py-2 text-[#d4af37] text-sm font-medium hover:underline flex items-center justify-center gap-1">
                View Full Report
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Stats */}
            <div className="bg-gradient-to-br from-[#1a2332] to-[#2d3a4f] rounded-2xl p-6">
              <h2 className="text-lg font-semibold text-white mb-6">This Term</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/10 rounded-xl p-4 text-center">
                  <p className="text-2xl font-bold text-[#d4af37]">92%</p>
                  <p className="text-xs text-gray-300">Attendance</p>
                </div>
                <div className="bg-white/10 rounded-xl p-4 text-center">
                  <p className="text-2xl font-bold text-[#d4af37]">8/10</p>
                  <p className="text-xs text-gray-300">Assignments</p>
                </div>
                <div className="bg-white/10 rounded-xl p-4 text-center">
                  <p className="text-2xl font-bold text-[#d4af37]">80%</p>
                  <p className="text-xs text-gray-300">Avg. Score</p>
                </div>
                <div className="bg-white/10 rounded-xl p-4 text-center">
                  <p className="text-2xl font-bold text-[#d4af37]">5th</p>
                  <p className="text-xs text-gray-300">Class Rank</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnterClassPage;
