import { faExclamationTriangle, faLock, faSignInAlt } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React from 'react';
import { useNavigate } from 'react-router-dom';


interface UnauthorizedPageProps {
  title?: string;
  message?: string;
  showLoginButton?: boolean;
  loginUrl?: string;
  onLoginClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  showHomeButton?: boolean;
  homeUrl?: string;
  onHomeClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

function UnauthorizedPage({
  title,
  message,
  showLoginButton,
  loginUrl = '/login',
  onLoginClick,
  showHomeButton,
  homeUrl = '/',
  onHomeClick,
}: UnauthorizedPageProps) {

  const navigate = useNavigate();

  const handleLoginClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (onLoginClick) {
      onLoginClick(e);
    } else {
      navigate(loginUrl);
    }
  };

  const handleHomeClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (onHomeClick) {
      onHomeClick(e);
    } else {
      navigate(homeUrl);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-red-50 to-orange-100 dark:from-gray-900 dark:to-gray-800 p-4">
      <div className="max-w-md w-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-gray-200 dark:border-gray-700">
        {/* أيقونات متحركة */}
        <div className="flex justify-center mb-6 space-x-4">
          {showHomeButton ? "" : <FontAwesomeIcon icon={faLock} className="text-5xl text-red-500 animate-pulse" />}
          <FontAwesomeIcon icon={faExclamationTriangle} className="text-5xl text-yellow-500 animate-bounce" />
          {showHomeButton ? "" : <FontAwesomeIcon icon={faSignInAlt} className="text-5xl text-blue-500 animate-[spin_3s_linear_infinite]" />}
        </div>

        {/* العنوان والرسالة */}
        <h1 className="text-3xl font-bold text-center text-gray-800 dark:text-white mb-2">
          {title}
        </h1>
        <p className="text-center text-gray-600 dark:text-gray-300 mb-6">
          {message}
        </p>

        {/* الأزرار */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {showLoginButton && (
            <button
              onClick={handleLoginClick}
              className="px-6 py-3 bg-linear-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-lg shadow-md hover:from-blue-600
               hover:to-indigo-700 transition duration-300 transform hover:scale-105 focus:outline-none focus:ring-2
                focus:ring-blue-500 focus:ring-offset-2 cursor-pointer"
            >
              تسجيل الدخول
            </button>
          )}
          {showHomeButton && (
            <button
              onClick={handleHomeClick}
              className="px-6 py-3 bg-gray-500 hover:bg-gray-600 text-white font-semibold rounded-lg shadow-md transition duration-300 transform
               hover:scale-105 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 cursor-pointer"
            >
              العودة للرئيسية
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default UnauthorizedPage;