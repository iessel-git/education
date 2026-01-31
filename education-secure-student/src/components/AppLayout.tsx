import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import Header from '@/components/school/Header';
import Footer from '@/components/school/Footer';
import AuthModal from '@/components/school/AuthModal';

import HomePage from '@/components/school/HomePage';
import AboutPage from '@/components/school/AboutPage';
import AcademicsPage from '@/components/school/AcademicsPage';
import AdmissionsPage from '@/components/school/AdmissionsPage';
import StudentLifePage from '@/components/school/StudentLifePage';
import ContactPage from '@/components/school/ContactPage';
import EnterClassPage from '@/components/school/EnterClassPage';
import ApplyPage from '@/components/school/ApplyPage';
import PolicyPages from '@/components/school/PolicyPages';
import ApplicationStatusPage from '@/components/school/ApplicationStatusPage';

type PageType = 
  | 'home' 
  | 'about' 
  | 'academics' 
  | 'admissions' 
  | 'student-life' 
  | 'contact' 
  | 'enter-class' 
  | 'apply'
  | 'application-status'
  | 'privacy-policy'
  | 'terms-of-use'
  | 'academic-integrity'
  | 'data-protection';

const AppContent: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const { isAuthenticated, pendingAction, isAuthModalOpen } = useAuth();

  // Handle navigation after authentication
  useEffect(() => {
    if (isAuthenticated && pendingAction && !isAuthModalOpen) {
      if (pendingAction === 'apply') {
        setCurrentPage('apply');
      } else if (pendingAction === 'enterClass') {
        setCurrentPage('enter-class');
      }
    }
  }, [isAuthenticated, pendingAction, isAuthModalOpen]);

  const handleNavigate = (page: string) => {
    setCurrentPage(page as PageType);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Determine if we should show header/footer
  const showHeaderFooter = !['enter-class', 'apply', 'application-status'].includes(currentPage);
  const isPolicyPage = ['privacy-policy', 'terms-of-use', 'academic-integrity', 'data-protection'].includes(currentPage);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      case 'about':
        return <AboutPage />;
      case 'academics':
        return <AcademicsPage />;
      case 'admissions':
        return <AdmissionsPage onNavigate={handleNavigate} />;
      case 'student-life':
        return <StudentLifePage />;
      case 'contact':
        return <ContactPage />;
      case 'enter-class':
        return <EnterClassPage onNavigate={handleNavigate} />;
      case 'apply':
        return <ApplyPage onNavigate={handleNavigate} />;
      case 'application-status':
        return <ApplicationStatusPage onNavigate={handleNavigate} />;
      case 'privacy-policy':
      case 'terms-of-use':
      case 'academic-integrity':
      case 'data-protection':
        return <PolicyPages type={currentPage} onNavigate={handleNavigate} />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {showHeaderFooter && !isPolicyPage && (
        <Header currentPage={currentPage} onNavigate={handleNavigate} />
      )}
      
      <main>
        {renderPage()}
      </main>
      
      {showHeaderFooter && !isPolicyPage && (
        <Footer onNavigate={handleNavigate} />
      )}
      
      <AuthModal />
    </div>
  );
};

const AppLayout: React.FC = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default AppLayout;
