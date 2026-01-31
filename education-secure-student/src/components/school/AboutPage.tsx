import React from 'react';
import { 
  GraduationCap, 
  Building2, 
  Target, 
  Eye, 
  History,
  Users,
  Globe,
  Award,
  BookOpen,
  Heart
} from 'lucide-react';

const AboutPage: React.FC = () => {
  const values = [
    {
      icon: Award,
      title: 'Excellence',
      description: 'We pursue the highest standards in everything we do, from academics to character development.',
    },
    {
      icon: Heart,
      title: 'Integrity',
      description: 'We uphold honesty, ethics, and accountability in all our actions and decisions.',
    },
    {
      icon: Users,
      title: 'Community',
      description: 'We foster a supportive environment where every member feels valued and respected.',
    },
    {
      icon: Globe,
      title: 'Global Citizenship',
      description: 'We prepare students to be responsible, engaged citizens of the world.',
    },
    {
      icon: BookOpen,
      title: 'Lifelong Learning',
      description: 'We instill a passion for continuous growth and intellectual curiosity.',
    },
    {
      icon: Target,
      title: 'Innovation',
      description: 'We embrace creativity and forward-thinking approaches to education.',
    },
  ];

  const milestones = [
    { year: '2015', event: 'Deskon Education Group founded with a vision for innovative education' },
    { year: '2017', event: 'Deskon Senior High School established as flagship institution' },
    { year: '2019', event: 'International accreditation achieved' },
    { year: '2021', event: 'Expanded to five specialized academic pathways' },
    { year: '2023', event: 'Launched digital learning platform and Internet Identity integration' },
    { year: '2025', event: 'Celebrating 50+ global partnerships and growing community' },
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
              <Building2 className="w-4 h-4" />
              About Deskon
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Building Futures Through Excellence in Education
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Deskon Senior High School is more than an institution—it's a community dedicated to 
              nurturing the next generation of leaders, innovators, and global citizens.
            </p>
          </div>
        </div>
      </section>

      {/* School Identity Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-[#1a2332] mb-6">
                Our Identity
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Deskon Senior High School stands as a beacon of academic excellence and holistic development. 
                We believe that education is the foundation upon which individuals build meaningful lives 
                and contribute positively to society.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Our approach combines rigorous academic standards with character development, 
                preparing students not just for examinations, but for life's challenges and opportunities.
              </p>
              <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                <div className="flex items-center gap-3 mb-3">
                  <History className="w-6 h-6 text-[#d4af37]" />
                  <h3 className="font-semibold text-[#1a2332]">The Name "Deskon"</h3>
                </div>
                <p className="text-gray-600">
                  The name "Deskon" derives from "Desk" and "On" symbolizing the continuous pursuit of 
                  knowledge and the commitment to staying engaged with learning. It represents our belief 
                  that education is an ongoing journey, not a destination. A symbol of learning that is always active, accessible, and structured wherever the learner is located.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://d64gsuwffb70l.cloudfront.net/69589c6ee969fe270773d2bd_1767415159652_7d682abb.png"
                alt="Deskon Library"
                className="rounded-2xl shadow-lg"
              />
              <div className="absolute -bottom-6 -right-6 bg-[#1a2332] rounded-xl p-6 shadow-lg hidden lg:block">
                <GraduationCap className="w-8 h-8 text-[#d4af37] mb-2" />
                <p className="text-white font-semibold">Est. 2017</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Parent Organization Section */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#1a2332] mb-4">
              Deskon Education Group
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              A global education and technology company advancing digital learning systems, committed to transforming education across the globe.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 lg:p-12 shadow-sm border border-gray-100">
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <p className="text-gray-600 text-lg leading-relaxed mb-6">
                  Deskon Education Group is a forward-thinking educational organization dedicated to 
                  reimagining how students learn and grow. Founded on the principles of innovation, 
                  accessibility, and excellence, the group operates multiple educational initiatives 
                  designed to meet the diverse needs of learners worldwide.
                </p>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Through strategic partnerships, cutting-edge technology integration, and a commitment 
                  to pedagogical excellence, Deskon Education Group continues to expand its impact, 
                  reaching students across different regions and backgrounds.
                </p>
              </div>
              <div className="space-y-4">
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-3xl font-bold text-[#d4af37]">3+</p>
                  <p className="text-gray-600 text-sm">Educational Institutions</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-3xl font-bold text-[#d4af37]">10K+</p>
                  <p className="text-gray-600 text-sm">Students Served</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-3xl font-bold text-[#d4af37]">50+</p>
                  <p className="text-gray-600 text-sm">Global Partners</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Mission */}
            <div className="bg-gradient-to-br from-[#1a2332] to-[#2d3a4f] rounded-2xl p-8 lg:p-10">
              <div className="w-14 h-14 bg-[#d4af37] rounded-xl flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-[#1a2332]" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Our Mission</h3>
              <p className="text-gray-300 text-lg leading-relaxed">
                To provide a transformative educational experience through structured digital delivery aligned with recognized academic standards, that empowers students with 
                knowledge, critical thinking skills, and ethical values, preparing them to become 
                responsible leaders who contribute positively to their communities and the world. 
              </p>
              <ul className="mt-6 space-y-3">
                {['Deliver excellence in education', 'Foster critical thinking', 'Build character and integrity', 'Prepare global citizens'].map((item, index) => (
                  <li key={index} className="flex items-center gap-3 text-gray-300">
                    <div className="w-2 h-2 bg-[#d4af37] rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Vision */}
            <div className="bg-gray-50 rounded-2xl p-8 lg:p-10 border border-gray-100">
              <div className="w-14 h-14 bg-[#1a2332] rounded-xl flex items-center justify-center mb-6">
                <Eye className="w-7 h-7 text-[#d4af37]" />
              </div>
              <h3 className="text-2xl font-bold text-[#1a2332] mb-4">Our Vision</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                To be a globally recognized institution of academic excellence, known for producing 
                graduates who are innovative thinkers, ethical leaders, and agents of positive change 
                in an ever-evolving world.
              </p>
              <ul className="mt-6 space-y-3">
                {['Global recognition for excellence', 'Innovation in education', 'Ethical leadership development', 'Positive societal impact'].map((item, index) => (
                  <li key={index} className="flex items-center gap-3 text-gray-600">
                    <div className="w-2 h-2 bg-[#d4af37] rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#1a2332] mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do at Deskon Senior High School.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-[#1a2332] to-[#2d3a4f] rounded-lg flex items-center justify-center mb-4">
                  <value.icon className="w-6 h-6 text-[#d4af37]" />
                </div>
                <h3 className="text-lg font-semibold text-[#1a2332] mb-2">{value.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#1a2332] mb-4">
              Our Journey
            </h2>
            <p className="text-lg text-gray-600">
              Key milestones in the Deskon story.
            </p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 transform lg:-translate-x-1/2" />

            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`relative flex items-start gap-6 ${
                    index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-4 lg:left-1/2 w-4 h-4 bg-[#d4af37] rounded-full transform -translate-x-1/2 mt-1.5 z-10" />
                  
                  {/* Content */}
                  <div className={`ml-12 lg:ml-0 lg:w-1/2 ${index % 2 === 0 ? 'lg:pr-12 lg:text-right' : 'lg:pl-12'}`}>
                    <div className="bg-gray-50 rounded-xl p-5 border border-gray-100">
                      <span className="inline-block px-3 py-1 bg-[#d4af37] text-[#1a2332] text-sm font-semibold rounded-full mb-2">
                        {milestone.year}
                      </span>
                      <p className="text-gray-700">{milestone.event}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
