import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock,
  Send,
  MessageSquare,
  HelpCircle,
  FileQuestion,
  GraduationCap,
  Wrench,
  Users,
  CheckCircle,
  Loader2
} from 'lucide-react';

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    category: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const inquiryCategories = [
    {
      id: 'general',
      icon: HelpCircle,
      title: 'General Inquiries',
      description: 'Questions about the school, programs, or general information.',
      email: 'info@deskon.edu',
    },
    {
      id: 'admissions',
      icon: GraduationCap,
      title: 'Admissions',
      description: 'Questions about application process, requirements, or enrollment.',
      email: 'info@deskon.edu',
    },
    {
      id: 'academics',
      icon: FileQuestion,
      title: 'Academic Affairs',
      description: 'Questions about curriculum, pathways, or academic policies.',
      email: 'info@deskon.edu',
    },
    {
      id: 'technical',
      icon: Wrench,
      title: 'Technical Support',
      description: 'Issues with the portal, login, or technical difficulties.',
      email: 'support@deskon.edu',
    },
    {
      id: 'student-services',
      icon: Users,
      title: 'Student Services',
      description: 'Questions about student life, activities, or support services.',
      email: 'info@deskon.edu',
    },
    {
      id: 'feedback',
      icon: MessageSquare,
      title: 'Feedback & Suggestions',
      description: 'Share your feedback or suggestions for improvement.',
      email: 'info@deskon.edu',
    },
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({ name: '', email: '', category: '', subject: '', message: '' });
    
    // Reset success message after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email Us',
      primary: 'info@deskon.edu',
      secondary: 'support@deskon.edu',
    },
    {
      icon: Phone,
      title: 'Call Us',
      primary: '+1 (555) 123-4567',
      secondary: 'Mon-Fri, 8AM-5PM',
    },
    {
      icon: MapPin,
      title: 'Visit Us',
      primary: '123 Education Lane',
      secondary: 'Academic City, AC 12345',
    },
    {
      icon: Clock,
      title: 'Office Hours',
      primary: 'Monday - Friday',
      secondary: '8:00 AM - 5:00 PM',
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
              <Mail className="w-4 h-4" />
              Contact Us
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Get in Touch
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Have questions? We're here to help. Reach out to us through any of the channels below 
              or fill out the contact form.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-xl p-6 text-center border border-gray-100 hover:border-[#d4af37] transition-colors"
              >
                <div className="w-14 h-14 bg-[#1a2332] rounded-xl flex items-center justify-center mx-auto mb-4">
                  <info.icon className="w-7 h-7 text-[#d4af37]" />
                </div>
                <h3 className="font-semibold text-[#1a2332] mb-2">{info.title}</h3>
                <p className="text-gray-800 font-medium">{info.primary}</p>
                <p className="text-gray-500 text-sm">{info.secondary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry Categories Section */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#1a2332] mb-4">
              Inquiry Categories
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Select the category that best matches your inquiry for faster assistance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {inquiryCategories.map((category) => (
              <div
                key={category.id}
                className="bg-white rounded-xl p-6 border border-gray-100 hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-[#1a2332] to-[#2d3a4f] rounded-xl flex items-center justify-center mb-4">
                  <category.icon className="w-6 h-6 text-[#d4af37]" />
                </div>
                <h3 className="font-semibold text-[#1a2332] mb-2">{category.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{category.description}</p>
                <a
                  href={`mailto:${category.email}`}
                  className="inline-flex items-center gap-2 text-[#d4af37] hover:text-[#c4a030] text-sm font-medium"
                >
                  <Mail className="w-4 h-4" />
                  {category.email}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#1a2332] mb-4">
              Send Us a Message
            </h2>
            <p className="text-lg text-gray-600">
              Fill out the form below and we'll get back to you as soon as possible.
            </p>
          </div>

          {isSubmitted ? (
            <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-green-800 mb-2">Message Sent Successfully!</h3>
              <p className="text-green-700">
                Thank you for contacting us. We'll respond to your inquiry within 1-2 business days.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-gray-50 rounded-2xl p-6 lg:p-10 border border-gray-100">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20 outline-none transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20 outline-none transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
                    Inquiry Category *
                  </label>
                  <select
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20 outline-none transition-colors bg-white"
                  >
                    <option value="">Select a category</option>
                    {inquiryCategories.map((cat) => (
                      <option key={cat.id} value={cat.id}>{cat.title}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20 outline-none transition-colors"
                    placeholder="Brief subject of your inquiry"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20 outline-none transition-colors resize-none"
                  placeholder="Please describe your inquiry in detail..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full md:w-auto px-8 py-4 bg-[#d4af37] text-[#1a2332] font-semibold rounded-xl hover:bg-[#c4a030] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* FAQ Preview Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-[#1a2332] to-[#2d3a4f]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-gray-300">
              Quick answers to common questions.
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                question: 'What are the admission requirements?',
                answer: 'Applicants must have completed Junior Secondary School (JSS3) with a minimum average of 50% in core subjects. Visit our Admissions page for detailed requirements.',
              },
              {
                question: 'How do I access the class portal?',
                answer: 'Click "Enter Class" in the navigation menu and authenticate with your Internet Identity. Only registered students and faculty can access the portal.',
              },
              {
                question: 'What academic pathways are available?',
                answer: 'We offer five pathways: Science, Business, Arts, Home Economics, and Visual Arts. Each pathway is designed to prepare students for specific career fields.',
              },
              {
                question: 'How can I get technical support?',
                answer: 'For technical issues, email support@deskon.edu or select "Technical Support" in the contact form. Our team responds within 24 hours.',
              },
            ].map((faq, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20"
              >
                <h3 className="font-semibold text-white mb-2">{faq.question}</h3>
                <p className="text-gray-300 text-sm">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
