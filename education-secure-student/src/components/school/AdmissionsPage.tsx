import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { 
  FileText, 
  CheckCircle, 
  Clock, 
  Award,
  ArrowRight,
  Users,
  GraduationCap,
  ClipboardList,
  Send,
  Shield,
  Calendar,
  AlertCircle,
  Search
} from 'lucide-react';

interface AdmissionsPageProps {
  onNavigate: (page: string) => void;
}

const AdmissionsPage: React.FC<AdmissionsPageProps> = ({ onNavigate }) => {
  const { isAuthenticated, openAuthModal } = useAuth();

  const handleApply = () => {
    if (isAuthenticated) {
      onNavigate('apply');
    } else {
      openAuthModal('apply');
    }
  };

  const eligibilityCriteria = [
    {
      icon: GraduationCap,
      title: 'Educational Background',
      description: 'Successful completion of Junior Secondary School (JSS3) or equivalent education.',
    },
    {
      icon: Calendar,
      title: 'Age Requirement',
      description: 'Applicants should be between 14-18 years of age at the time of admission.',
    },
    {
      icon: FileText,
      title: 'Academic Records',
      description: 'Minimum average of 50% in core subjects including English and Mathematics.',
    },
    {
      icon: Users,
      title: 'Character Reference',
      description: 'Letter of recommendation from previous school or community leader.',
    },
  ];

  const admissionPathways = [
    {
      title: 'Standard Admission',
      description: 'For students transitioning from Junior Secondary School with complete academic records.',
      requirements: ['JSS3 Certificate', 'Academic Transcripts', 'Birth Certificate', 'Passport Photos'],
      timeline: '4-6 weeks processing',
    },
    {
      title: 'Transfer Admission',
      description: 'For students transferring from other Senior Secondary Schools.',
      requirements: ['Current School Records', 'Transfer Letter', 'Previous Results', 'Good Standing Certificate'],
      timeline: '2-4 weeks processing',
    },
    {
      title: 'International Admission',
      description: 'For students from international schools or foreign educational systems.',
      requirements: ['Credential Evaluation', 'Academic Transcripts', 'English Proficiency', 'Visa Documentation'],
      timeline: '6-8 weeks processing',
    },
  ];

  const applicationSteps = [
    {
      step: 1,
      title: 'Create Account',
      description: 'Authenticate with Internet Identity to create your secure application account.',
      icon: Shield,
    },
    {
      step: 2,
      title: 'Complete Application',
      description: 'Fill out the online application form with your personal and academic information.',
      icon: ClipboardList,
    },
    {
      step: 3,
      title: 'Upload Documents',
      description: 'Submit required documents including transcripts, certificates, and photos.',
      icon: FileText,
    },
    {
      step: 4,
      title: 'Pay Application Fee',
      description: 'Complete the application fee payment through our secure payment portal.',
      icon: Award,
    },
    {
      step: 5,
      title: 'Entrance Assessment',
      description: 'Complete the online entrance assessment to evaluate your academic readiness.',
      icon: GraduationCap,
    },
    {
      step: 6,
      title: 'Receive Decision',
      description: 'Receive your admission decision via email and your application portal.',
      icon: Send,
    },
  ];

  const certifications = [
    {
      title: 'Senior Secondary Certificate',
      description: 'Nationally recognized qualification upon successful completion of the program.',
      icon: Award,
    },
    {
      title: 'Pathway Specialization',
      description: 'Additional certification in your chosen academic pathway.',
      icon: GraduationCap,
    },
    {
      title: 'Digital Credentials',
      description: 'Blockchain-verified digital certificates for enhanced security and portability.',
      icon: Shield,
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
              <FileText className="w-4 h-4" />
              Admissions
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Begin Your Journey at Deskon
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed mb-8">
              Take the first step towards academic excellence. Learn about our admission requirements, 
              process, and how to apply for the upcoming academic year.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={handleApply}
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#d4af37] text-[#1a2332] font-semibold rounded-xl hover:bg-[#c4a030] transition-all hover:scale-105 shadow-lg"
              >
                Apply for Admission
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => onNavigate('application-status')}
                className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-all border border-white/30"
              >
                <Search className="w-5 h-5" />
                Track Application
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Eligibility Criteria Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#1a2332] mb-4">
              Eligibility Criteria
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Review the basic requirements to ensure you qualify for admission to Deskon Senior High School.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {eligibilityCriteria.map((criteria, index) => (
              <div
                key={index}
                className="flex gap-4 bg-gray-50 rounded-xl p-6 border border-gray-100"
              >
                <div className="w-12 h-12 bg-[#1a2332] rounded-xl flex items-center justify-center flex-shrink-0">
                  <criteria.icon className="w-6 h-6 text-[#d4af37]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#1a2332] mb-2">{criteria.title}</h3>
                  <p className="text-gray-600 text-sm">{criteria.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 bg-amber-50 border border-amber-200 rounded-xl p-6">
            <div className="flex items-start gap-4">
              <AlertCircle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-amber-800 mb-1">Important Note</h4>
                <p className="text-amber-700 text-sm">
                  Meeting the eligibility criteria does not guarantee admission. All applications are 
                  reviewed holistically, considering academic performance, character references, and 
                  entrance assessment results.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Admission Pathways Section */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#1a2332] mb-4">
              Admission Pathways
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Choose the admission pathway that best fits your educational background.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {admissionPathways.map((pathway, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow"
              >
                <h3 className="text-xl font-bold text-[#1a2332] mb-3">{pathway.title}</h3>
                <p className="text-gray-600 mb-6">{pathway.description}</p>
                
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-700 mb-3">Requirements:</h4>
                  <ul className="space-y-2">
                    {pathway.requirements.map((req, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                        <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center gap-2 text-sm bg-gray-50 rounded-lg px-4 py-2">
                  <Clock className="w-4 h-4 text-[#d4af37]" />
                  <span className="text-gray-700">{pathway.timeline}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Process Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#1a2332] mb-4">
              Application Process
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Follow these steps to complete your application for admission.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {applicationSteps.map((step, index) => (
              <div
                key={index}
                className="relative bg-gray-50 rounded-xl p-6 border border-gray-100"
              >
                <div className="absolute -top-3 -left-3 w-8 h-8 bg-[#d4af37] rounded-full flex items-center justify-center text-[#1a2332] font-bold text-sm">
                  {step.step}
                </div>
                <div className="w-12 h-12 bg-[#1a2332] rounded-xl flex items-center justify-center mb-4 mt-2">
                  <step.icon className="w-6 h-6 text-[#d4af37]" />
                </div>
                <h3 className="font-semibold text-[#1a2332] mb-2">{step.title}</h3>
                <p className="text-gray-600 text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-[#1a2332] to-[#2d3a4f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Certifications & Qualifications
            </h2>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Upon successful completion, students receive recognized certifications.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20"
              >
                <div className="w-12 h-12 bg-[#d4af37] rounded-xl flex items-center justify-center mb-4">
                  <cert.icon className="w-6 h-6 text-[#1a2332]" />
                </div>
                <h3 className="font-semibold text-white mb-2">{cert.title}</h3>
                <p className="text-gray-300 text-sm">{cert.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-[#1a2332] mb-4">
            Ready to Apply?
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Start your application today and take the first step towards joining the Deskon community.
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
              onClick={() => onNavigate('application-status')}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-[#1a2332] font-semibold rounded-xl hover:bg-gray-100 transition-all border border-gray-200"
            >
              <Search className="w-5 h-5" />
              Track Application Status
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-[#1a2332] font-semibold rounded-xl hover:bg-gray-100 transition-all border border-gray-200"
            >
              Contact Admissions
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AdmissionsPage;
