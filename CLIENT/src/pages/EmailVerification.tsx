import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { FiCheck, FiAlertCircle, FiMail } from 'react-icons/fi';
import authService from '../services/authService';

const EmailVerification = () => {
  const { token } = useParams<{ token: string }>();
  const navigate = useNavigate();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const verifyEmail = async () => {
      // Validate token exists
      if (!token) {
        setStatus('error');
        setMessage('Invalid verification link. Please check your email and try again.');
        return;
      }

      try {
        // Add a small delay to ensure smooth transition
        await new Promise(resolve => setTimeout(resolve, 500));
        
        const response = await authService.verifyEmail(token);
        
        setStatus('success');
        setMessage(response.message || 'Email verified successfully!');
        
        // Redirect to login after 3 seconds
        setTimeout(() => {
          navigate('/login', { state: { verified: true } });
        }, 3000);
      } catch (error: any) {
        console.error('Verification error:', error);
        setStatus('error');
        
        // More specific error messages
        const errorMsg = error.response?.data?.message;
        if (errorMsg?.includes('expired')) {
          setMessage('This verification link has expired. Please request a new one.');
        } else if (errorMsg?.includes('already verified')) {
          setMessage('This email is already verified. You can log in now.');
        } else if (errorMsg?.includes('Invalid')) {
          setMessage('Invalid verification link. Please check your email and try again.');
        } else {
          setMessage(errorMsg || 'Verification failed. Please try again or contact support.');
        }
      }
    };

    verifyEmail();
  }, [token, navigate]);

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-50 via-white to-purple-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Verifying your email...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-50 via-white to-purple-50 px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8">
        {status === 'success' ? (
          <>
            {/* Success State */}
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
                <FiCheck className="w-10 h-10 text-green-600" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-3">Email Verified!</h1>
              <p className="text-gray-600 mb-6">
                {message}
              </p>
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg mb-6">
                <p className="text-sm text-green-800">
                  ✅ Your account is now fully activated
                </p>
                <p className="text-sm text-green-800 mt-1">
                  ✅ You can now upload and share files
                </p>
              </div>
              <p className="text-sm text-gray-500 mb-6">
                Redirecting to login in 3 seconds...
              </p>
              <Link
                to="/login"
                className="inline-block w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                Go to Login
              </Link>
            </div>
          </>
        ) : (
          <>
            {/* Error State */}
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-red-100 rounded-full mb-6">
                <FiAlertCircle className="w-10 h-10 text-red-600" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-3">Verification Failed</h1>
              <p className="text-gray-600 mb-6">
                {message}
              </p>
              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg mb-6">
                <div className="flex items-start gap-2">
                  <FiMail className="w-5 h-5 text-yellow-600 mt-0.5 shrink-0" />
                  <div className="text-left">
                    <p className="text-sm text-yellow-800 font-medium mb-1">
                      Need a new verification link?
                    </p>
                    <p className="text-xs text-yellow-700">
                      Log in and request a new verification email from your dashboard.
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-3">
                <Link
                  to="/login"
                  className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  Go to Login
                </Link>
                <Link
                  to="/register"
                  className="w-full px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
                >
                  Create New Account
                </Link>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default EmailVerification;
