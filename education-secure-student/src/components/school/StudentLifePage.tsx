import React from 'react';
import { 
  Users, 
  BookOpen, 
  Shield, 
  Award,
  Eye,
  FileCheck,
  AlertTriangle,
  CheckCircle,
  GraduationCap,
  Clock,
  Monitor,
  Lock,
  Scale,
  Heart
} from 'lucide-react';

const StudentLifePage: React.FC = () => {
  const learningExperiences = [
    {
      icon: Monitor,
      title: 'Blended Learning',
      description: 'Combination of in-person instruction and digital resources for flexible, comprehensive education.',
    },
    {
      icon: Users,
      title: 'Collaborative Projects',
      description: 'Group assignments and team projects that develop communication and teamwork skills.',
    },
    {
      icon: BookOpen,
      title: 'Research Opportunities',
      description: 'Guided research projects that encourage critical thinking and independent inquiry.',
    },
    {
      icon: Award,
      title: 'Competitions & Events',
      description: 'Academic competitions, debates, and events that challenge and inspire students.',
    },
    {
      icon: Heart,
      title: 'Mentorship Programs',
      description: 'One-on-one guidance from faculty mentors for academic and personal development.',
    },
    {
      icon: GraduationCap,
      title: 'Career Counseling',
      description: 'Professional guidance to help students plan their academic and career paths.',
    },
  ];

  const proctoringFeatures = [
    {
      icon: Eye,
      title: 'Live Monitoring',
      description: 'Real-time supervision during online assessments to ensure exam integrity.',
    },
    {
      icon: Lock,
      title: 'Secure Browser',
      description: 'Locked browser environment that prevents access to unauthorized resources.',
    },
    {
      icon: Monitor,
      title: 'Screen Recording',
      description: 'Automated screen capture for post-exam review and verification.',
    },
    {
      icon: Shield,
      title: 'Identity Verification',
      description: 'Internet Identity authentication ensures only authorized students access exams.',
    },
  ];

  const integrityPolicies = [
    {
      title: 'Original Work',
      description: 'All submitted work must be the student\'s own original creation unless properly cited.',
      consequence: 'First offense: Warning and resubmission. Repeat: Academic probation.',
    },
    {
      title: 'Plagiarism',
      description: 'Copying or paraphrasing without proper attribution is strictly prohibited.',
      consequence: 'Zero grade on assignment. Severe cases: Disciplinary hearing.',
    },
    {
      title: 'Exam Integrity',
      description: 'No unauthorized materials, communication, or assistance during examinations.',
      consequence: 'Immediate exam termination. Investigation and potential expulsion.',
    },
    {
      title: 'Collaboration Guidelines',
      description: 'Group work must follow specified guidelines; individual assignments must be independent.',
      consequence: 'All involved parties may receive reduced or zero grades.',
    },
  ];

  const certificates = [
    {
      title: 'Senior Secondary Certificate',
      description: 'Official certificate upon successful completion of the three-year program.',
      icon: GraduationCap,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Pathway Specialization Certificate',
      description: 'Additional certification recognizing expertise in your chosen academic pathway.',
      icon: Award,
      color: 'from-emerald-500 to-teal-500',
    },
    {
      title: 'Academic Excellence Award',
      description: 'Special recognition for students achieving outstanding academic performance.',
      icon: Award,
      color: 'from-purple-500 to-pink-500',
    },
    {
      title: 'Character & Leadership Certificate',
      description: 'Recognition for exemplary character, leadership, and community service.',
      icon: Heart,
      color: 'from-orange-500 to-red-500',
    },
    {
      title: 'Digital Credentials',
      description: 'Blockchain-verified digital certificates for secure, portable credentials.',
      icon: Shield,
      color: 'from-indigo-500 to-violet-500',
    },
    {
      title: 'Co-curricular Achievement',
      description: 'Certificates for excellence in sports, arts, clubs, and extracurricular activities.',
      icon: Users,
      color: 'from-pink-500 to-rose-500',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 bg-gradient-to-br from-[#1a2332] to-[#2d3a4f]">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }} />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-[#d4af37]/20 text-[#d4af37] px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Users className="w-4 h-4" />
              Student Life
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Life at Deskon Senior High School
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Discover the vibrant student experience at Deskon—from innovative learning approaches 
              to academic integrity standards and the certifications that await you.
            </p>
          </div>
        </div>
      </section>

      {/* Learning Experience Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#1a2332] mb-4">
              Learning Experience
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our holistic approach to education goes beyond textbooks, preparing students for real-world success.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {learningExperiences.map((experience, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-xl p-6 border border-gray-100 hover:border-[#d4af37] transition-colors"
              >
                <div className="w-12 h-12 bg-[#1a2332] rounded-xl flex items-center justify-center mb-4">
                  <experience.icon className="w-6 h-6 text-[#d4af37]" />
                </div>
                <h3 className="font-semibold text-[#1a2332] mb-2">{experience.title}</h3>
                <p className="text-gray-600 text-sm">{experience.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Student Life Image Section */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-[#1a2332] mb-6">
                A Supportive Community
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                At Deskon, students are part of a supportive community that values collaboration, 
                respect, and personal growth. Our campus environment fosters meaningful connections 
                between students, faculty, and staff.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                From study groups to extracurricular clubs, there are countless opportunities to 
                engage with peers who share your interests and aspirations.
              </p>
              <ul className="space-y-3">
                {['Peer tutoring and study groups', 'Student clubs and organizations', 'Sports and recreational activities', 'Community service initiatives'].map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-[#d4af37]" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <img
                src="https://d64gsuwffb70l.cloudfront.net/69589c6ee969fe270773d2bd_1767415137012_5fcb92d5.png"
                alt="Students at Deskon"
                className="rounded-2xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Proctoring Systems Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#1a2332] mb-4">
              Proctoring Systems
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our advanced proctoring technology ensures fair and secure assessments for all students.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {proctoringFeatures.map((feature, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-[#1a2332] to-[#2d3a4f] rounded-xl p-6 text-center"
              >
                <div className="w-14 h-14 bg-[#d4af37] rounded-xl flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-7 h-7 text-[#1a2332]" />
                </div>
                <h3 className="font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-300 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 bg-blue-50 border border-blue-200 rounded-xl p-6">
            <div className="flex items-start gap-4">
              <Shield className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-blue-800 mb-1">Privacy Protected</h4>
                <p className="text-blue-700 text-sm">
                  All proctoring data is handled in accordance with our Data Protection Policy. 
                  Recordings are securely stored and automatically deleted after the review period.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Academic Integrity Section */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#1a2332] mb-4">
              Academic Integrity
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Upholding the highest standards of honesty and ethical conduct in all academic pursuits.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {integrityPolicies.map((policy, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <AlertTriangle className="w-5 h-5 text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#1a2332] mb-2">{policy.title}</h3>
                    <p className="text-gray-600 text-sm mb-3">{policy.description}</p>
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-gray-500">
                        <span className="font-medium">Consequence:</span> {policy.consequence}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <div className="inline-flex items-center gap-3 bg-[#1a2332] text-white px-6 py-3 rounded-xl">
              <Scale className="w-5 h-5 text-[#d4af37]" />
              <span className="text-sm">
                All integrity violations are reviewed by the Academic Integrity Committee
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Certificates Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#1a2332] mb-4">
              Certificates & Qualifications
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Recognition and credentials that validate your achievements at Deskon.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificates.map((cert, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-xl p-6 border border-gray-100 hover:shadow-lg transition-shadow"
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${cert.color} rounded-xl flex items-center justify-center mb-4`}>
                  <cert.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-[#1a2332] mb-2">{cert.title}</h3>
                <p className="text-gray-600 text-sm">{cert.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Daily Schedule Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-[#1a2332] to-[#2d3a4f]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Typical School Day
            </h2>
            <p className="text-lg text-gray-300">
              A glimpse into the daily routine at Deskon Senior High School.
            </p>
          </div>

          <div className="space-y-4">
            {[
              { time: '7:30 AM', activity: 'Morning Assembly', description: 'Daily announcements and motivational address' },
              { time: '8:00 AM', activity: 'First Period', description: 'Core subject instruction begins' },
              { time: '10:30 AM', activity: 'Break', description: 'Short break for refreshments' },
              { time: '10:45 AM', activity: 'Second Period', description: 'Pathway-specific subjects' },
              { time: '12:30 PM', activity: 'Lunch Break', description: 'Meal time and social activities' },
              { time: '1:30 PM', activity: 'Third Period', description: 'Electives and practical sessions' },
              { time: '3:30 PM', activity: 'Extracurricular', description: 'Clubs, sports, and activities' },
              { time: '5:00 PM', activity: 'Dismissal', description: 'End of school day' },
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20"
              >
                <div className="w-20 flex-shrink-0">
                  <div className="flex items-center gap-2 text-[#d4af37]">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm font-medium">{item.time}</span>
                  </div>
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-white">{item.activity}</h4>
                  <p className="text-gray-400 text-sm">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default StudentLifePage;
