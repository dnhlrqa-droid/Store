

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faExclamationTriangle, faRedo } from '@fortawesome/free-solid-svg-icons';

export default function ErrorComponent({errorMessage,}: {errorMessage: string;}) {


  return (
    <div className="flex items-center justify-center min-h-screen bg-linear-to-br from-red-50 via-white to-red-50 p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden transform transition-transform ">
        <div className="px-8 py-12">
          <div className="flex flex-col items-center">
            <FontAwesomeIcon
              icon={faExclamationTriangle}
              className="text-red-600 w-24 h-24 mb-6 scale-200"
            />
            <h1 className="text-2xl font-extrabold text-red-700 mb-2">
              حدث خطأ  
            </h1>
            <p className="text-gray-600 mb-8">
              {errorMessage || 'حدث خطأ أثناء تحميل المحتوى، الرجاء المحاولة لاحقاً.'}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white rounded-full shadow-md focus:outline-none
               focus:ring-2 focus:ring-indigo-300 transition-colors cursor-pointer"
            >
              <FontAwesomeIcon icon={faRedo} />
              إعادة المحاولة
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}