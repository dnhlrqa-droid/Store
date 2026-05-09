
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faFacebookF,
  faInstagram,
  faTiktok,
  faLinkedinIn,
  faCcVisa,
  faCcMastercard,
  faPaypal,
} from '@fortawesome/free-brands-svg-icons';
import {
  faEnvelope,
  faPhoneAlt,
  faMapMarkerAlt,
} from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-12 pb-6 font-sans" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Column 1: Logo & About */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 space-x-reverse">
              <div className="w-10 h-10 bg-linear-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">S</span>
              </div>
              <span className="text-white font-bold text-2xl">ShopWave</span>
            </div>
            <p className="text-sm leading-relaxed">
              متجرك الإلكتروني المفضل للتسوق العصري. نوفر لك أفضل المنتجات بأسعار مناسبة وتجربة تسوق ممتعة.
            </p>
            {/* Social Icons */}
            <div className="flex gap-3 pt-2">
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-indigo-600 transition-colors duration-300 hover:scale-110"
                aria-label="Facebook"
              >
                <FontAwesomeIcon icon={faFacebookF} className="text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-pink-600 transition-colors duration-300 hover:scale-110"
                aria-label="Instagram"
              >
                <FontAwesomeIcon icon={faInstagram} className="text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-black transition-colors duration-300 hover:scale-110"
                aria-label="TikTok"
              >
                <FontAwesomeIcon icon={faTiktok} className="text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors duration-300 hover:scale-110"
                aria-label="LinkedIn"
              >
                <FontAwesomeIcon icon={faLinkedinIn} className="text-white" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h3 className="text-white text-lg font-semibold relative inline-block">
              روابط سريعة
              <span className="absolute bottom-0 right-0 w-12 h-0.5 bg-indigo-500"></span>
            </h3>
            <ul className="space-y-2">
                <Link to="/">
                    <li>
                        <p className="hover:text-indigo-400 transition-colors duration-200 flex items-center gap-2">
                        <span className="text-indigo-400">•</span> الرئيسية
                        </p>
                    </li>
                </Link>
                <Link to="/about">
                    <li>
                        <p className="hover:text-indigo-400 transition-colors duration-200 flex items-center gap-2">
                        <span className="text-indigo-400">•</span> من نحن؟
                        </p>
                    </li>
                </Link>
                <Link to="/contact">
                    <li>
                        <p className="hover:text-indigo-400 transition-colors duration-200 flex items-center gap-2">
                        <span className="text-indigo-400">•</span> اتصل بنا
                        </p>
                    </li>
                </Link>
            </ul>
          </div>


          {/* Column 3: Contact Info */}
          <div className="space-y-4">
            <h3 className="text-white text-lg font-semibold relative inline-block">
              معلومات الاتصال
              <span className="absolute bottom-0 right-0 w-12 h-0.5 bg-indigo-500"></span>
            </h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <FontAwesomeIcon icon={faPhoneAlt} className="text-indigo-400 w-5" />
                <span dir="ltr">+966 123 456 789</span>
              </li>
              <li className="flex items-center gap-3">
                <FontAwesomeIcon icon={faEnvelope} className="text-indigo-400 w-5" />
                <a href="##" className="hover:text-indigo-400 transition-colors">
                  info@shopwave.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FontAwesomeIcon icon={faMapMarkerAlt} className="text-indigo-400 w-5" />
                <span>الرياض، المملكة العربية السعودية</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter & Payments */}
          <div className="space-y-4">
            <h3 className="text-white text-lg font-semibold relative inline-block">
              النشرة البريدية
              <span className="absolute bottom-0 right-0 w-12 h-0.5 bg-indigo-500"></span>
            </h3>
            <p className="text-sm">اشترك الآن ليصلك كل جديد وعروض حصرية</p>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                name='email'
                id='email'
                type="email"
                placeholder="بريدك الإلكتروني"
                className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-indigo-500 text-white text-sm"
              />
              <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors duration-200 
              text-sm font-medium active:bg-indigo-700 ">
                اشتراك
              </button>
            </div>
            {/* Payment methods */}
            <div className="pt-4">
              <h4 className="text-white text-sm font-medium mb-2">طرق الدفع الآمنة</h4>
              <div className="flex gap-3 text-2xl">
                <FontAwesomeIcon icon={faCcVisa} className="text-blue-400" />
                <FontAwesomeIcon icon={faCcMastercard} className="text-orange-400" />
                <FontAwesomeIcon icon={faPaypal} className="text-blue-500" />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 pt-6 mt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-gray-400">
            © {new Date().getFullYear()} ShopWave. جميع الحقوق محفوظة.
          </div>
          <div className="flex gap-6 text-sm">
             <a href="#" className="hover:text-indigo-400 transition-colors">
              سياسة الخصوصية
            </a>
            <a href="#" className="hover:text-indigo-400 transition-colors">
              شروط الاستخدام
            </a>
            <a href="#" className="hover:text-indigo-400 transition-colors">
              الأسئلة الشائعة
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;