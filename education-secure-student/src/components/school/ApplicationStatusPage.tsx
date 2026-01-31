import React, { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabase';
import { 
  Search, 
  Clock, 
  CheckCircle, 
  XCircle, 
  AlertCircle,
  FileText,
  GraduationCap,
  Home,
  Loader2,
  RefreshCw,
  Calendar,
  User,
  Mail,
  Building
} from 'lucide-react';

interface ApplicationStatusPageProps {
  onNavigate: (page: string) => void;
}

interface Application {
  id: string;
  referenceNumber: string;
  status: string;
  statusLabel: string;
  adminNotes: string | null;
  reviewedAt: string | null;
  submittedAt: string;
  previousSchool: string;
  preferredPathway: string;
  applicant: {
    firstName: string;
    lastName: string;
    email: string;
  } | null;
  documents: {
    type: string;
    verified: boolean;
    fileName: string | null;
  }[];
}

const ApplicationStatusPage: React.FC<ApplicationStatusPageProps> = ({ onNavigate }) => {
  const { user, isAuthenticated } = useAuth();
  const [searchMode, setSearchMode] = useState<'reference' | 'account'>('account');
  const [referenceNumber, setReferenceNumber] = useState('');
  const [applications, setApplications] = useState<Application[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    if (isAuthenticated && user?.principal) {
      fetchApplicationsByPrincipal();
    }
  }, [isAuthenticated, user]);

  const fetchApplicationsByPrincipal = async () => {
    if (!user?.principal) return;
    
    setIsLoading(true);
    setError(null);
    
    try {
      const { data, error: fetchError } = await supabase.functions.invoke('get-application-status', {
        body: { principalId: user.principal }
      });

      if (fetchError) throw fetchError;
      
      setApplications(data.applications || []);
      setHasSearched(true);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch applications');
    } finally {
      setIsLoading(false);
    }
  };

  const searchByReference = async () => {
    if (!referenceNumber.trim()) {
      setError('Please enter a reference number');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const { data, error: fetchError } = await supabase.functions.invoke('get-application-status', {
        body: { referenceNumber: referenceNumber.trim().toUpperCase() }
      });

      if (fetchError) throw fetchError;
      
      setApplications(data.applications || []);
      setHasSearched(true);
      
      if (data.applications?.length === 0) {
        setError('No application found with this reference number');
      }
    } catch (err: any) {
      setError(err.message || 'Failed to search application');
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="w-6 h-6 text-green-500" />;
      case 'rejected':
        return <XCircle className="w-6 h-6 text-red-500" />;
      case 'under_review':
        return <AlertCircle className="w-6 h-6 text-blue-500" />;
      case 'waitlisted':
        return <Clock className="w-6 h-6 text-amber-500" />;
      default:
        return <Clock className="w-6 h-6 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'rejected':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'under_review':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'waitlisted':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation Bar */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#1a2332] to-[#2d3a4f] rounded-lg flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-[#d4af37]" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-[#1a2332]">Deskon</h1>
                <p className="text-xs text-gray-500 -mt-0.5">Application Status</p>
              </div>
            </div>
            <button
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-[#1a2332] hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Home className="w-4 h-4" />
              <span className="hidden sm:inline text-sm font-medium">Home</span>
            </button>
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="bg-gradient-to-r from-[#1a2332] to-[#2d3a4f] py-8 lg:py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl lg:text-3xl font-bold text-white">Track Your Application</h1>
          <p className="text-gray-300 mt-2">Check the status of your admission application</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Options */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-8">
          <div className="flex gap-4 mb-6">
            <button
              onClick={() => setSearchMode('account')}
              className={`flex-1 py-3 px-4 rounded-xl font-medium transition-colors ${
                searchMode === 'account'
                  ? 'bg-[#1a2332] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              My Applications
            </button>
            <button
              onClick={() => setSearchMode('reference')}
              className={`flex-1 py-3 px-4 rounded-xl font-medium transition-colors ${
                searchMode === 'reference'
                  ? 'bg-[#1a2332] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Search by Reference
            </button>
          </div>

          {searchMode === 'reference' ? (
            <div className="flex gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={referenceNumber}
                  onChange={(e) => setReferenceNumber(e.target.value.toUpperCase())}
                  placeholder="Enter reference number (e.g., DSK-2026-XXXXXXXX)"
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20 outline-none"
                />
              </div>
              <button
                onClick={searchByReference}
                disabled={isLoading}
                className="px-6 py-3 bg-[#d4af37] text-[#1a2332] font-semibold rounded-xl hover:bg-[#c4a030] transition-colors disabled:opacity-50"
              >
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Search'}
              </button>
            </div>
          ) : (
            <div className="text-center">
              {isAuthenticated ? (
                <div className="flex items-center justify-center gap-3">
                  <p className="text-gray-600">Showing applications for your account</p>
                  <button
                    onClick={fetchApplicationsByPrincipal}
                    disabled={isLoading}
                    className="p-2 text-[#d4af37] hover:bg-[#d4af37]/10 rounded-lg transition-colors"
                  >
                    <RefreshCw className={`w-5 h-5 ${isLoading ? 'animate-spin' : ''}`} />
                  </button>
                </div>
              ) : (
                <p className="text-gray-600">Please sign in to view your applications</p>
              )}
            </div>
          )}
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-red-600" />
              <p className="text-red-800">{error}</p>
            </div>
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="text-center py-12">
            <Loader2 className="w-10 h-10 text-[#d4af37] animate-spin mx-auto mb-4" />
            <p className="text-gray-600">Loading applications...</p>
          </div>
        )}

        {/* Applications List */}
        {!isLoading && hasSearched && applications.length === 0 && !error && (
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center">
            <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-[#1a2332] mb-2">No Applications Found</h3>
            <p className="text-gray-600 mb-6">
              {searchMode === 'account' 
                ? "You haven't submitted any applications yet."
                : "No application found with this reference number."}
            </p>
            <button
              onClick={() => onNavigate('admissions')}
              className="px-6 py-3 bg-[#d4af37] text-[#1a2332] font-semibold rounded-xl hover:bg-[#c4a030] transition-colors"
            >
              Apply Now
            </button>
          </div>
        )}

        {!isLoading && applications.length > 0 && (
          <div className="space-y-6">
            {applications.map((app) => (
              <div
                key={app.id}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
              >
                {/* Application Header */}
                <div className="p-6 border-b border-gray-100">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        {getStatusIcon(app.status)}
                        <h3 className="text-lg font-semibold text-[#1a2332]">
                          {app.referenceNumber}
                        </h3>
                      </div>
                      <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(app.status)}`}>
                        {app.statusLabel}
                      </span>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500">Submitted</p>
                      <p className="text-sm font-medium text-[#1a2332]">
                        {formatDate(app.submittedAt)}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Application Details */}
                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {app.applicant && (
                      <div className="space-y-3">
                        <h4 className="font-medium text-[#1a2332] flex items-center gap-2">
                          <User className="w-4 h-4 text-[#d4af37]" />
                          Applicant Information
                        </h4>
                        <div className="bg-gray-50 rounded-xl p-4 space-y-2">
                          <p className="text-sm">
                            <span className="text-gray-500">Name:</span>{' '}
                            <span className="font-medium">{app.applicant.firstName} {app.applicant.lastName}</span>
                          </p>
                          <p className="text-sm flex items-center gap-2">
                            <Mail className="w-4 h-4 text-gray-400" />
                            {app.applicant.email}
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="space-y-3">
                      <h4 className="font-medium text-[#1a2332] flex items-center gap-2">
                        <Building className="w-4 h-4 text-[#d4af37]" />
                        Academic Information
                      </h4>
                      <div className="bg-gray-50 rounded-xl p-4 space-y-2">
                        <p className="text-sm">
                          <span className="text-gray-500">Previous School:</span>{' '}
                          <span className="font-medium">{app.previousSchool || 'N/A'}</span>
                        </p>
                        <p className="text-sm">
                          <span className="text-gray-500">Preferred Pathway:</span>{' '}
                          <span className="font-medium capitalize">{app.preferredPathway || 'N/A'}</span>
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Admin Notes */}
                  {app.adminNotes && (
                    <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-4">
                      <h4 className="font-medium text-blue-800 mb-2">Admissions Office Notes</h4>
                      <p className="text-blue-700 text-sm">{app.adminNotes}</p>
                      {app.reviewedAt && (
                        <p className="text-blue-600 text-xs mt-2">
                          Reviewed on {formatDate(app.reviewedAt)}
                        </p>
                      )}
                    </div>
                  )}

                  {/* Status Timeline */}
                  <div className="mt-6">
                    <h4 className="font-medium text-[#1a2332] mb-4 flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#d4af37]" />
                      Application Timeline
                    </h4>
                    <div className="relative pl-6 border-l-2 border-gray-200 space-y-4">
                      <div className="relative">
                        <div className="absolute -left-[25px] w-4 h-4 bg-green-500 rounded-full border-2 border-white" />
                        <p className="text-sm font-medium text-[#1a2332]">Application Submitted</p>
                        <p className="text-xs text-gray-500">{formatDate(app.submittedAt)}</p>
                      </div>
                      {app.status !== 'pending' && (
                        <div className="relative">
                          <div className={`absolute -left-[25px] w-4 h-4 rounded-full border-2 border-white ${
                            app.status === 'approved' ? 'bg-green-500' :
                            app.status === 'rejected' ? 'bg-red-500' :
                            app.status === 'under_review' ? 'bg-blue-500' :
                            'bg-amber-500'
                          }`} />
                          <p className="text-sm font-medium text-[#1a2332]">{app.statusLabel}</p>
                          {app.reviewedAt && (
                            <p className="text-xs text-gray-500">{formatDate(app.reviewedAt)}</p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ApplicationStatusPage;
