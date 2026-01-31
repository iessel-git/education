import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { X, Shield, Fingerprint, Loader2 } from 'lucide-react';

const AuthModal: React.FC = () => {
  const { isAuthModalOpen, closeAuthModal, login, pendingAction } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [step, setStep] = useState<'intro' | 'authenticating' | 'success'>('intro');

  if (!isAuthModalOpen) return null;

  const handleAuthenticate = async () => {
    setIsLoading(true);
    setStep('authenticating');
    
    // Simulate Internet Identity authentication
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setStep('success');
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Create mock authenticated user
    login({
      id: 'user-' + Math.random().toString(36).substr(2, 9),
      principal: '2vxsx-fae-' + Math.random().toString(36).substr(2, 20),
      name: 'Authenticated User',
      role: 'student',
    });
    
    setIsLoading(false);
    setStep('intro');
  };

  const handleClose = () => {
    if (!isLoading) {
      closeAuthModal();
      setStep('intro');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={handleClose}
      />
      
      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#1a2332] to-[#2d3a4f] px-6 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#d4af37] rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-[#1a2332]" />
              </div>
              <div>
                <h2 className="text-white font-semibold text-lg">Secure Authentication</h2>
                <p className="text-gray-300 text-sm">Internet Identity</p>
              </div>
            </div>
            <button
              onClick={handleClose}
              disabled={isLoading}
              className="text-gray-400 hover:text-white transition-colors disabled:opacity-50"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        {/* Content */}
        <div className="p-6">
          {step === 'intro' && (
            <>
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-[#1a2332] to-[#2d3a4f] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Fingerprint className="w-10 h-10 text-[#d4af37]" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {pendingAction === 'apply' ? 'Apply for Admission' : 'Enter Class Portal'}
                </h3>
                <p className="text-gray-600 text-sm">
                  {pendingAction === 'apply' 
                    ? 'Authenticate with Internet Identity to submit your application securely.'
                    : 'Authenticate with Internet Identity to access your class resources.'}
                </p>
              </div>
              
              <div className="bg-gray-50 rounded-xl p-4 mb-6">
                <h4 className="font-medium text-gray-900 mb-2 text-sm">Why Internet Identity?</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-[#d4af37] rounded-full mt-1.5 flex-shrink-0" />
                    <span>Secure, decentralized authentication</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-[#d4af37] rounded-full mt-1.5 flex-shrink-0" />
                    <span>No passwords to remember or manage</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-[#d4af37] rounded-full mt-1.5 flex-shrink-0" />
                    <span>Privacy-preserving identity verification</span>
                  </li>
                </ul>
              </div>
              
              <button
                onClick={handleAuthenticate}
                className="w-full bg-gradient-to-r from-[#1a2332] to-[#2d3a4f] text-white py-3 px-4 rounded-xl font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
              >
                <Fingerprint className="w-5 h-5" />
                Authenticate with Internet Identity
              </button>
              
              <p className="text-center text-xs text-gray-500 mt-4">
                By authenticating, you agree to our Terms of Use and Privacy Policy.
              </p>
            </>
          )}
          
          {step === 'authenticating' && (
            <div className="text-center py-8">
              <div className="w-20 h-20 bg-gradient-to-br from-[#1a2332] to-[#2d3a4f] rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                <Loader2 className="w-10 h-10 text-[#d4af37] animate-spin" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Authenticating...</h3>
              <p className="text-gray-600 text-sm">
                Please wait while we verify your identity.
              </p>
            </div>
          )}
          
          {step === 'success' && (
            <div className="text-center py-8">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Authentication Successful</h3>
              <p className="text-gray-600 text-sm">
                Redirecting you now...
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
