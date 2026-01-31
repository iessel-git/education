import React, { useState } from 'react';
import { 
  BookOpen, 
  Beaker, 
  Briefcase, 
  Palette, 
  ChefHat, 
  PenTool,
  CheckCircle,
  GraduationCap,
  Clock,
  FileText,
  Award
} from 'lucide-react';

const AcademicsPage: React.FC = () => {
  const [activePathway, setActivePathway] = useState('science');

  const pathways = [
    {
      id: 'science',
      icon: Beaker,
      title: 'Science Pathway',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600',
      image: 'https://d64gsuwffb70l.cloudfront.net/69589c6ee969fe270773d2bd_1767415022413_2bd6d04c.jpg',
      description: 'Prepare for careers in medicine, engineering, research, and technology through rigorous scientific study.',
      subjects: ['Physics', 'Chemistry', 'Biology', 'Advanced Mathematics', 'Computer Science', 'Environmental Science'],
      careers: ['Medical Doctor', 'Engineer', 'Research Scientist', 'Pharmacist', 'Data Scientist', 'Biotechnologist'],
      duration: '3 Years',
      certification: 'Senior Secondary Certificate (Science)',
    },
    {
      id: 'business',
      icon: Briefcase,
      title: 'Business Pathway',
      color: 'from-emerald-500 to-teal-500',
      bgColor: 'bg-emerald-50',
      textColor: 'text-emerald-600',
      image: 'https://d64gsuwffb70l.cloudfront.net/69589c6ee969fe270773d2bd_1767415043749_49248f15.png',
      description: 'Develop entrepreneurial skills and business acumen for careers in commerce, finance, and management.',
      subjects: ['Economics', 'Accounting', 'Business Management', 'Marketing', 'Financial Literacy', 'Business Law'],
      careers: ['Entrepreneur', 'Accountant', 'Financial Analyst', 'Marketing Manager', 'Business Consultant', 'Banker'],
      duration: '3 Years',
      certification: 'Senior Secondary Certificate (Business)',
    },
    {
      id: 'arts',
      icon: Palette,
      title: 'Arts Pathway',
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-600',
      image: 'https://d64gsuwffb70l.cloudfront.net/69589c6ee969fe270773d2bd_1767415077362_9f65b908.png',
      description: 'Explore humanities, literature, and social sciences for careers in education, law, and creative fields.',
      subjects: ['Literature', 'History', 'Geography', 'Government', 'Foreign Languages', 'Philosophy'],
      careers: ['Lawyer', 'Journalist', 'Teacher', 'Diplomat', 'Social Worker', 'Historian'],
      duration: '3 Years',
      certification: 'Senior Secondary Certificate (Arts)',
    },
    {
      id: 'home-economics',
      icon: ChefHat,
      title: 'Home Economics Pathway',
      color: 'from-orange-500 to-red-500',
      bgColor: 'bg-orange-50',
      textColor: 'text-orange-600',
      image: 'https://d64gsuwffb70l.cloudfront.net/69589c6ee969fe270773d2bd_1767415093826_3b4d3ebf.jpg',
      description: 'Master culinary arts, nutrition, and hospitality management for careers in the service industry.',
      subjects: ['Food & Nutrition', 'Culinary Arts', 'Hospitality Management', 'Textile Science', 'Interior Design', 'Event Planning'],
      careers: ['Chef', 'Nutritionist', 'Hotel Manager', 'Event Planner', 'Food Scientist', 'Interior Designer'],
      duration: '3 Years',
      certification: 'Senior Secondary Certificate (Home Economics)',
    },
    {
      id: 'visual-arts',
      icon: PenTool,
      title: 'Visual Arts Pathway',
      color: 'from-indigo-500 to-violet-500',
      bgColor: 'bg-indigo-50',
      textColor: 'text-indigo-600',
      image: 'https://d64gsuwffb70l.cloudfront.net/69589c6ee969fe270773d2bd_1767415112812_54a92747.jpg',
      description: 'Develop creative and technical skills in design, digital media, and fine arts for creative careers.',
      subjects: ['Graphic Design', 'Digital Media', 'Fine Arts', 'Photography', 'Animation', 'Art History'],
      careers: ['Graphic Designer', 'Animator', 'Photographer', 'Art Director', 'UX Designer', 'Illustrator'],
      duration: '3 Years',
      certification: 'Senior Secondary Certificate (Visual Arts)',
    },
  ];

  const currentPathway = pathways.find(p => p.id === activePathway) || pathways[0];

  const assessmentMethods = [
    {
      icon: FileText,
      title: 'Continuous Assessment',
      description: 'Regular quizzes, assignments, and class participation evaluated throughout the term.',
      weight: '40%',
    },
    {
      icon: BookOpen,
      title: 'Mid-Term Examinations',
      description: 'Comprehensive assessments conducted at the midpoint of each academic term.',
      weight: '20%',
    },
    {
      icon: GraduationCap,
      title: 'Final Examinations',
      description: 'End-of-term examinations covering all material taught during the academic period.',
      weight: '30%',
    },
    {
      icon: Award,
      title: 'Projects & Practicals',
      description: 'Hands-on projects, laboratory work, and practical demonstrations of skills.',
      weight: '10%',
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
              <BookOpen className="w-4 h-4" />
              Academics
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Comprehensive Academic Programs
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Explore our diverse academic pathways designed to nurture your talents and prepare you 
              for success in your chosen field.
            </p>
          </div>
        </div>
      </section>

      {/* Core Curriculum Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#1a2332] mb-4">
              Core Curriculum
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              All students complete a foundational curriculum alongside their specialized pathway studies.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
            {['English Language', 'Mathematics', 'Civic Education', 'Information Technology', 
              'Physical Education', 'Religious Studies', 'French/Local Language', 'General Science', 'Introduction to Artificial Intelligence & Digital Literacy'].map((subject, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-xl p-4 lg:p-6 text-center border border-gray-100 hover:border-[#d4af37] transition-colors"
              >
                <div className="w-10 h-10 bg-[#1a2332] rounded-lg flex items-center justify-center mx-auto mb-3">
                  <BookOpen className="w-5 h-5 text-[#d4af37]" />
                </div>
                <p className="font-medium text-[#1a2332] text-sm lg:text-base">{subject}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Pathways Section */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#1a2332] mb-4">
              Academic Pathways
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Choose from five specialized tracks tailored to your interests and career goals.
            </p>
          </div>

          {/* Pathway Tabs */}
          <div className="flex flex-wrap justify-center gap-2 lg:gap-4 mb-12">
            {pathways.map((pathway) => (
              <button
                key={pathway.id}
                onClick={() => setActivePathway(pathway.id)}
                className={`flex items-center gap-2 px-4 lg:px-6 py-3 rounded-xl font-medium transition-all ${
                  activePathway === pathway.id
                    ? `bg-gradient-to-r ${pathway.color} text-white shadow-lg`
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                <pathway.icon className="w-5 h-5" />
                <span className="hidden sm:inline">{pathway.title.replace(' Pathway', '')}</span>
              </button>
            ))}
          </div>

          {/* Pathway Details */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
            <div className="grid lg:grid-cols-2">
              {/* Image */}
              <div className="relative h-64 lg:h-auto">
                <img
                  src={currentPathway.image}
                  alt={currentPathway.title}
                  className="w-full h-full object-cover"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${currentPathway.color} opacity-20`} />
              </div>

              {/* Content */}
              <div className="p-6 lg:p-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-12 h-12 bg-gradient-to-br ${currentPathway.color} rounded-xl flex items-center justify-center`}>
                    <currentPathway.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#1a2332]">{currentPathway.title}</h3>
                </div>

                <p className="text-gray-600 mb-6">{currentPathway.description}</p>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className={`${currentPathway.bgColor} rounded-lg p-4`}>
                    <div className="flex items-center gap-2 mb-1">
                      <Clock className={`w-4 h-4 ${currentPathway.textColor}`} />
                      <span className="text-sm font-medium text-gray-700">Duration</span>
                    </div>
                    <p className={`font-semibold ${currentPathway.textColor}`}>{currentPathway.duration}</p>
                  </div>
                  <div className={`${currentPathway.bgColor} rounded-lg p-4`}>
                    <div className="flex items-center gap-2 mb-1">
                      <Award className={`w-4 h-4 ${currentPathway.textColor}`} />
                      <span className="text-sm font-medium text-gray-700">Certification</span>
                    </div>
                    <p className={`font-semibold ${currentPathway.textColor} text-sm`}>{currentPathway.certification}</p>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold text-[#1a2332] mb-3">Core Subjects</h4>
                  <div className="flex flex-wrap gap-2">
                    {currentPathway.subjects.map((subject, index) => (
                      <span
                        key={index}
                        className={`px-3 py-1 ${currentPathway.bgColor} ${currentPathway.textColor} rounded-full text-sm font-medium`}
                      >
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-[#1a2332] mb-3">Career Opportunities</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {currentPathway.careers.map((career, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <CheckCircle className={`w-4 h-4 ${currentPathway.textColor}`} />
                        <span className="text-gray-600 text-sm">{career}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Assessment Structure Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#1a2332] mb-4">
              Assessment Structure
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our comprehensive assessment methodology ensures fair evaluation of student progress and achievement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {assessmentMethods.map((method, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-xl p-6 border border-gray-100 hover:border-[#d4af37] transition-colors"
              >
                <div className="w-12 h-12 bg-[#1a2332] rounded-xl flex items-center justify-center mb-4">
                  <method.icon className="w-6 h-6 text-[#d4af37]" />
                </div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-[#1a2332]">{method.title}</h3>
                  <span className="text-[#d4af37] font-bold">{method.weight}</span>
                </div>
                <p className="text-gray-600 text-sm">{method.description}</p>
              </div>
            ))}
          </div>

          {/* Grading Scale */}
          <div className="mt-12 bg-gradient-to-br from-[#1a2332] to-[#2d3a4f] rounded-2xl p-8 lg:p-10">
            <h3 className="text-xl font-bold text-white mb-6 text-center">Grading Scale</h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {[
                { grade: 'A', range: '80-100%', label: 'Excellent' },
                { grade: 'B', range: '70-79%', label: 'Very Good' },
                { grade: 'C', range: '60-69%', label: 'Good' },
                { grade: 'D', range: '50-59%', label: 'Pass' },
                { grade: 'F', range: 'Below 50%', label: 'Fail' },
              ].map((item, index) => (
                <div key={index} className="bg-white/10 rounded-xl p-4 text-center">
                  <p className="text-3xl font-bold text-[#d4af37] mb-1">{item.grade}</p>
                  <p className="text-white text-sm font-medium">{item.range}</p>
                  <p className="text-gray-400 text-xs">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AcademicsPage;
