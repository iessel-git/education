import React from 'react';
import { Shield, FileText, Scale, Lock, ArrowLeft } from 'lucide-react';

interface PolicyPageProps {
  type: 'privacy-policy' | 'terms-of-use' | 'academic-integrity' | 'data-protection';
  onNavigate: (page: string) => void;
}

const PolicyPages: React.FC<PolicyPageProps> = ({ type, onNavigate }) => {
  const policies = {
    'privacy-policy': {
      icon: Shield,
      title: 'Privacy Policy',
      lastUpdated: 'January 1, 2026',
      sections: [
        {
          title: '1. Information We Collect',
          content: `We collect information you provide directly to us, including:
          
• Personal identification information (name, email address, phone number, date of birth)
• Academic records and transcripts
• Authentication data through Internet Identity
• Communication preferences and correspondence
• Usage data and interaction with our platform

We also automatically collect certain information when you use our services, including device information, log data, and cookies.`
        },
        {
          title: '2. How We Use Your Information',
          content: `We use the information we collect to:

• Process and manage your application for admission
• Provide access to educational resources and class portals
• Communicate with you about your academic progress
• Send important announcements and updates
• Improve our services and user experience
• Comply with legal obligations and protect our rights`
        },
        {
          title: '3. Information Sharing',
          content: `We do not sell, trade, or rent your personal information to third parties. We may share your information with:

• Educational partners and accreditation bodies
• Service providers who assist in our operations
• Legal authorities when required by law
• Parent organization (Deskon Education Group) for administrative purposes`
        },
        {
          title: '4. Data Security',
          content: `We implement appropriate security measures to protect your personal information, including:

• Encryption of data in transit and at rest
• Secure authentication through Internet Identity
• Regular security audits and assessments
• Access controls and employee training
• Incident response procedures`
        },
        {
          title: '5. Your Rights',
          content: `You have the right to:

• Access your personal information
• Request correction of inaccurate data
• Request deletion of your data (subject to legal requirements)
• Opt-out of marketing communications
• Export your data in a portable format`
        },
        {
          title: '6. Contact Us',
          content: `For privacy-related inquiries, please contact us at:

Email: privacy@deskon.edu
Address: 123 Education Lane, Academic City, AC 12345`
        }
      ]
    },
    'terms-of-use': {
      icon: FileText,
      title: 'Terms of Use',
      lastUpdated: 'January 1, 2026',
      sections: [
        {
          title: '1. Acceptance of Terms',
          content: `By accessing and using the Deskon Senior High School website and services, you agree to be bound by these Terms of Use. If you do not agree to these terms, please do not use our services.`
        },
        {
          title: '2. User Accounts',
          content: `• You must authenticate using Internet Identity to access protected areas
• You are responsible for maintaining the security of your authentication credentials
• You must provide accurate and complete information
• You may not share your account access with others
• We reserve the right to suspend or terminate accounts that violate these terms`
        },
        {
          title: '3. Acceptable Use',
          content: `You agree to use our services only for lawful purposes and in accordance with these terms. You may not:

• Use the services for any illegal or unauthorized purpose
• Attempt to gain unauthorized access to any part of the services
• Interfere with or disrupt the services or servers
• Upload malicious code or content
• Impersonate any person or entity
• Violate any applicable laws or regulations`
        },
        {
          title: '4. Intellectual Property',
          content: `All content on this website, including text, graphics, logos, images, and software, is the property of Deskon Education Group or its content suppliers and is protected by intellectual property laws. You may not reproduce, distribute, or create derivative works without our express written permission.`
        },
        {
          title: '5. Limitation of Liability',
          content: `Deskon Senior High School and Deskon Education Group shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of our services. Our total liability shall not exceed the amount paid by you, if any, for accessing our services.`
        },
        {
          title: '6. Modifications',
          content: `We reserve the right to modify these terms at any time. We will notify users of significant changes through our website or email. Your continued use of the services after changes constitutes acceptance of the modified terms.`
        }
      ]
    },
    'academic-integrity': {
      icon: Scale,
      title: 'Academic Integrity Policy',
      lastUpdated: 'January 1, 2026',
      sections: [
        {
          title: '1. Commitment to Integrity',
          content: `Deskon Senior High School is committed to maintaining the highest standards of academic integrity. All members of our community—students, faculty, and staff—are expected to uphold these standards in all academic endeavors.`
        },
        {
          title: '2. Definition of Academic Misconduct',
          content: `Academic misconduct includes, but is not limited to:

• Plagiarism: Presenting another's work as your own without proper attribution
• Cheating: Using unauthorized materials or assistance during examinations
• Fabrication: Falsifying data, citations, or information
• Facilitation: Helping another student commit academic misconduct
• Multiple Submission: Submitting the same work for multiple assignments without permission
• Unauthorized Collaboration: Working with others when individual work is required`
        },
        {
          title: '3. Consequences of Violations',
          content: `Violations of academic integrity may result in:

First Offense:
• Warning and mandatory academic integrity training
• Zero grade on the assignment
• Notation in student record

Second Offense:
• Failing grade for the course
• Academic probation
• Parental notification

Severe or Repeated Violations:
• Suspension or expulsion
• Revocation of certificates or awards
• Permanent notation on academic record`
        },
        {
          title: '4. Reporting Procedures',
          content: `Any member of the school community may report suspected academic misconduct to:

• The course instructor
• The Academic Integrity Committee
• The Dean of Students

All reports will be investigated thoroughly and confidentially. The accused student will have the opportunity to respond to allegations.`
        },
        {
          title: '5. Appeals Process',
          content: `Students found responsible for academic misconduct may appeal the decision within 10 business days. Appeals must be submitted in writing to the Academic Appeals Board and must include:

• Grounds for appeal
• Supporting evidence
• Requested outcome

The Appeals Board's decision is final.`
        },
        {
          title: '6. Prevention and Education',
          content: `We are committed to preventing academic misconduct through:

• Clear communication of expectations
• Academic integrity workshops
• Proper citation training
• Proctoring systems for online assessments
• Regular policy reviews and updates`
        }
      ]
    },
    'data-protection': {
      icon: Lock,
      title: 'Data Protection & Compliance',
      lastUpdated: 'January 1, 2026',
      sections: [
        {
          title: '1. Our Commitment',
          content: `Deskon Senior High School is committed to protecting the personal data of all students, parents, faculty, and staff. We comply with applicable data protection laws and regulations, including GDPR principles and local data protection requirements.`
        },
        {
          title: '2. Data Processing Principles',
          content: `We process personal data in accordance with the following principles:

• Lawfulness, fairness, and transparency
• Purpose limitation
• Data minimization
• Accuracy
• Storage limitation
• Integrity and confidentiality
• Accountability`
        },
        {
          title: '3. Legal Basis for Processing',
          content: `We process personal data based on one or more of the following legal bases:

• Consent: When you have given explicit consent
• Contract: When necessary to fulfill our educational services
• Legal Obligation: When required by law
• Legitimate Interest: When necessary for our legitimate educational purposes`
        },
        {
          title: '4. Data Retention',
          content: `We retain personal data for as long as necessary to fulfill the purposes for which it was collected:

• Student academic records: Permanently (for transcript purposes)
• Application data (unsuccessful): 2 years
• Communication records: 5 years
• Financial records: 7 years
• Authentication logs: 1 year`
        },
        {
          title: '5. International Data Transfers',
          content: `When we transfer personal data outside your country of residence, we ensure appropriate safeguards are in place, including:

• Standard contractual clauses
• Adequacy decisions
• Binding corporate rules
• Explicit consent for specific transfers`
        },
        {
          title: '6. Data Protection Officer',
          content: `For data protection inquiries or to exercise your rights, contact our Data Protection Officer:

Email: dpo@deskon.edu
Phone: +1 (555) 123-4567
Address: 123 Education Lane, Academic City, AC 12345

We will respond to all requests within 30 days.`
        }
      ]
    }
  };

  const policy = policies[type];
  const PolicyIcon = policy.icon;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#1a2332] to-[#2d3a4f] py-12 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </button>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-[#d4af37] rounded-xl flex items-center justify-center">
              <PolicyIcon className="w-7 h-7 text-[#1a2332]" />
            </div>
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold text-white">{policy.title}</h1>
              <p className="text-gray-400 text-sm mt-1">Last updated: {policy.lastUpdated}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 lg:p-10">
            <div className="prose prose-gray max-w-none">
              {policy.sections.map((section, index) => (
                <div key={index} className="mb-8 last:mb-0">
                  <h2 className="text-xl font-semibold text-[#1a2332] mb-4">{section.title}</h2>
                  <div className="text-gray-600 whitespace-pre-line leading-relaxed">
                    {section.content}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-8 text-center">
          <p className="text-gray-500 text-sm">
            If you have any questions about this policy, please contact us at{' '}
            <a href="mailto:info@deskon.edu" className="text-[#d4af37] hover:underline">
              info@deskon.edu
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default PolicyPages;
