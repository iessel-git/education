import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { 
  GraduationCap, 
  Globe, 
  Users, 
  Award, 
  BookOpen, 
  Lightbulb,
  ArrowRight,
  CheckCircle,
  Beaker,
  Briefcase,
  Palette,
  ChefHat,
  PenTool
} from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const { isAuthenticated, openAuthModal } = useAuth();

  const handleApply = () => {
    if (isAuthenticated) {
      onNavigate('apply');
    } else {
      openAuthModal('apply');
    }
  };

  const handleEnterClass = () => {
    if (isAuthenticated) {
      onNavigate('enter-class');
    } else {
      openAuthModal('enterClass');
    }
  };

  const whyDeskonFeatures = [
    {
      icon: GraduationCap,
      title: 'Academic Excellence',
      description: 'Rigorous curriculum designed to prepare students for higher education and career success.',
    },
    {
      icon: Globe,
      title: 'Global Perspective',
      description: 'International standards and cross-cultural learning experiences for global citizenship.',
    },
    {
      icon: Users,
      title: 'Expert Faculty',
      description: 'Dedicated educators with advanced degrees and real-world experience.',
    },
    {
      icon: Award,
      title: 'Recognized Certifications',
      description: 'Industry-recognized qualifications and internationally accepted credentials.',
    },
    {
      icon: BookOpen,
      title: 'Diverse Pathways',
      description: 'Five specialized academic tracks tailored to individual interests and goals.',
    },
    {
      icon: Lightbulb,
      title: 'Innovation Focus',
      description: 'Modern facilities and technology-enhanced learning environments.',
    },
  ];

  const academicPathways = [
    {
      icon: Beaker,
      title: 'Science',
      description: 'Physics, Chemistry, Biology, and Mathematics for future scientists and healthcare professionals.',
      image: 'https://d64gsuwffb70l.cloudfront.net/69589c6ee969fe270773d2bd_1767415022413_2bd6d04c.jpg',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Briefcase,
      title: 'Business',
      description: 'Economics, Accounting, and Management for future entrepreneurs and business leaders.',
      image: 'https://d64gsuwffb70l.cloudfront.net/69589c6ee969fe270773d2bd_1767415043749_49248f15.png',
      color: 'from-emerald-500 to-teal-500',
    },
    {
      icon: Palette,
      title: 'Arts',
      description: 'Literature, History, and Languages for creative minds and cultural advocates.',
      image: 'https://d64gsuwffb70l.cloudfront.net/69589c6ee969fe270773d2bd_1767415077362_9f65b908.png',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: ChefHat,
      title: 'Home Economics',
      description: 'Culinary arts, nutrition, and hospitality management for service industry careers.',
      image: 'https://d64gsuwffb70l.cloudfront.net/69589c6ee969fe270773d2bd_1767415093826_3b4d3ebf.jpg',
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: PenTool,
      title: 'Visual Arts',
      description: 'Graphic design, digital media, and fine arts for creative professionals.',
      image: 'https://d64gsuwffb70l.cloudfront.net/69589c6ee969fe270773d2bd_1767415112812_54a92747.jpg',
      color: 'from-indigo-500 to-violet-500',
    },
  ];

  const stats = [
    { value: '95%', label: 'Graduation Rate' },
    { value: '85%', label: 'University Placement' },
    { value: '50+', label: 'Partner Institutions' },
    { value: '20:1', label: 'Student-Teacher Ratio' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[600px] lg:min-h-[700px] flex items-center">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://d64gsuwffb70l.cloudfront.net/69589c6ee969fe270773d2bd_1767415007320_dda3e047.png"
            alt="Deskon Senior High School Campus"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1a2332]/95 via-[#1a2332]/80 to-[#1a2332]/40" />
        </div>

        {/* Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-[#d4af37]/20 text-[#d4af37] px-4 py-2 rounded-full text-sm font-medium mb-6">
              <GraduationCap className="w-4 h-4" />
              Deskon Education Group
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Shaping Tomorrow's
              <span className="text-[#d4af37] block">Global Leaders</span>
            </h1>
            
            <p className="text-lg lg:text-xl text-gray-300 mb-8 leading-relaxed">
              At Deskon Senior High School, we empower students with knowledge, skills, and values 
              to excel in a rapidly changing global landscape. Join us in building a brighter future.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={handleApply}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#d4af37] text-[#1a2332] font-semibold rounded-xl hover:bg-[#c4a030] transition-all hover:scale-105 shadow-lg"
              >
                Apply for Admission
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={handleEnterClass}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-all border border-white/30"
              >
                Enter Class
              </button>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="absolute bottom-0 left-0 right-0 bg-white/10 backdrop-blur-md border-t border-white/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <p className="text-2xl lg:text-3xl font-bold text-[#d4af37]">{stat.value}</p>
                  <p className="text-sm text-white/80">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Deskon Section */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#1a2332] mb-4">
              Why Choose Deskon?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover what makes Deskon Senior High School the premier choice for academic excellence and personal growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {whyDeskonFeatures.map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm hover:shadow-lg transition-shadow border border-gray-100"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-[#1a2332] to-[#2d3a4f] rounded-xl flex items-center justify-center mb-5">
                  <feature.icon className="w-7 h-7 text-[#d4af37]" />
                </div>
                <h3 className="text-xl font-semibold text-[#1a2332] mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Pathways Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#1a2332] mb-4">
              Academic Pathways
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Choose from five specialized tracks designed to align with your interests, strengths, and career aspirations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {academicPathways.map((pathway, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl bg-white shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={pathway.image}
                    alt={`${pathway.title} Pathway`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${pathway.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`} />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`w-10 h-10 bg-gradient-to-br ${pathway.color} rounded-lg flex items-center justify-center`}>
                      <pathway.icon className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-[#1a2332]">{pathway.title}</h3>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">{pathway.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <button
              onClick={() => onNavigate('academics')}
              className="inline-flex items-center gap-2 px-6 py-3 text-[#1a2332] font-medium border-2 border-[#1a2332] rounded-xl hover:bg-[#1a2332] hover:text-white transition-colors"
            >
              Explore All Pathways
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Global Vision Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-[#1a2332] to-[#2d3a4f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-[#d4af37]/20 text-[#d4af37] px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Globe className="w-4 h-4" />
                Our Global Vision
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
                Preparing Students for a Connected World
              </h2>
              <p className="text-gray-300 text-lg leading-relaxed mb-8">
                At Deskon, we believe education transcends borders. Our curriculum integrates international 
                perspectives, cross-cultural competencies, and global awareness to prepare students for 
                success in an interconnected world.
              </p>
              
              <ul className="space-y-4">
                {[
                  'International curriculum standards and best practices',
                  'Partnerships with universities worldwide',
                  'Cross-cultural exchange programs',
                  'Globally recognized certifications',
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#d4af37] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative">
              <img
                src="https://d64gsuwffb70l.cloudfront.net/69589c6ee969fe270773d2bd_1767415137012_5fcb92d5.png"
                alt="Students at Deskon"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-[#d4af37] rounded-xl p-6 shadow-lg">
                <p className="text-3xl font-bold text-[#1a2332]">50+</p>
                <p className="text-sm text-[#1a2332]/80">Partner Institutions Worldwide</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-[#1a2332] mb-4">
            Ready to Begin Your Journey?
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Take the first step towards academic excellence and personal growth. 
            Apply today and become part of the Deskon community.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleApply}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#d4af37] text-[#1a2332] font-semibold rounded-xl hover:bg-[#c4a030] transition-all hover:scale-105 shadow-lg"
            >
              Apply for Admission
              <ArrowRight className="w-5 h-5" />
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-[#1a2332] font-semibold rounded-xl hover:bg-gray-100 transition-all border border-gray-200"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
