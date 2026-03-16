
import React, { useState } from 'react';
import { Link } from 'react-router-dom'; 
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faSearch,
  faBars,
  faTimes,
  faTrashAlt,
  faCircleCheck
} from '@fortawesome/free-solid-svg-icons';
import { useAppDispatch, useAppSelector } from '../store/hooks/Hooks';
import type { RootState } from '../store/Store';
import { logout } from '../store/reducer/UserReducer';
import { useDialog } from '../context/DialogContext';
import { useToast } from '../context/ToastContext';
import UserMenu from './UserMenu';
import { useSearch } from '../context/SearchContext';


interface NavLink {
  name: string;
  path: string;
 icon?: React.ReactNode;  
}

// روابط التنقل الرئيسية
const navLinks: NavLink[] = [
  { name: 'الرئيسية', path: '/' },
  { name: 'من نحن؟', path: '/about' },
  { name: 'اتصل بنا', path: '/contact' },
];


function Header() {

  const {token, user} = useAppSelector((stae: RootState) => stae.authSlice);
  const dispatch = useAppDispatch();
  const {openDialog} = useDialog();
  const {openToast, closeToast} = useToast();
  const {setSearchInput, searchInput} = useSearch();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
 
  // تبديل حالة القائمة
  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
 
  const handleLogout = () => {
   openDialog({
      title: "هل أنت متأكد من  تسجيل الخروج؟",
      message: "!إذ تم تسجيل الخروج ستفقد جميع بياناتك",
      confirmText: "خروج",
      closeText: "إلغاء",
      icon: <FontAwesomeIcon icon={faTrashAlt} className='text-red-800' />,
      onConfirm: () => {
       dispatch(logout());
       openToast({
        message:"تم تسجيل الخروج بنجاح",
        type: "success",
        icon: <FontAwesomeIcon icon={faCircleCheck} />
       });
       const timeOut = setTimeout(() => {
        closeToast();
       },3000);
       return () => clearTimeout(timeOut);
      }
    });
  };


  return (
    <header dir='rtl' className="bg-white shadow-sm sticky top-0 z-40">
      {/* الشريط العلوي: شعار + بحث + أيقونات */}
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* الشعار */}
        <div className=' lg:flex flex-row-reverse items-center  lg:w-50'>
          <Link
            to="/"
            className="text-2xl font-bold text-indigo-600 tracking-tight hover:text-indigo-700 transition-colors"
          >
            متجري
          </Link>
        </div>

        {/* حقل بحث لأجهزة الكمبيوتر (يظهر من md فصاعداً) */}
        <div className="hidden md:flex flex-1 max-w-xl mx-8">
          <div className="relative w-full">
            <input
              name='searsh'
              type="text"
              placeholder="ابحث عن منتجات... عن طريق الاسم"
              value={searchInput.trim().toLowerCase()}
              onChange={(e) => setSearchInput(e.target.value)}
              className="w-full border border-gray-200 rounded-full py-2.5 px-5 pr-12 focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-200 transition-shadow"
            />
            <button
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-indigo-600 transition-colors"
              aria-label="بحث"
            >
              <FontAwesomeIcon icon={faSearch} />
            </button>
          </div>
        </div>

        {/* مجموعة الأيقونات (User, Wishlist, Cart) */}
        <div className="flex items-center gap-5">
              {token && (
                  <UserMenu 
                    userName={user.username}
                    userEmail={user.email}
                    avatar={user.image} 
                    onLogout={() => handleLogout()}
                    />
              )}
        {/* أيقونات سطح المكتب والتابلت */}
           {/* Login */}
            {!token && (
                <Link to="/Login">
                    <button className='text-xl text-emerald-600 hover:text-white transition-all duration-300 cursor-pointer hover:bg-emerald-700
                      px-4 py-1.5 rounded-xl active:scale-90 active:bg-emerald-700 active:text-white
                    '>
                      Login
                    </button>
                </Link>
            )}

          {/* زر القائمة للجوال */}
          <button
            onClick={toggleMenu}
            className="md:hidden text-gray-600 hover:text-indigo-600 focus:outline-none transition-colors text-2xl cursor-pointer"
            aria-label={isMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
          >
            {isMenuOpen ? (
              <FontAwesomeIcon icon={faTimes} className="w-6 h-6" />
            ) : (
              <FontAwesomeIcon icon={faBars} className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* حقل بحث للجوال (يظهر فقط في الشاشات الصغيرة) */}
      <div className="md:hidden px-4 pb-4">
          <div className="relative w-full">
          <input
            name='searsh'
            type="text"
            placeholder="ابحث عن منتجات..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full border border-gray-200 rounded-full py-2.5 px-5 pr-12 focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-200 transition-shadow"
          />
          <button
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-indigo-600 transition-colors"
            aria-label="بحث"
          >
            <FontAwesomeIcon icon={faSearch} />
          </button>
        </div>
      </div>

      {/* شريط التنقل (Navbar) */}
      <nav className="bg-indigo-50 border-t border-indigo-100">
        <div className="container mx-auto px-4">
          {/* روابط سطح المكتب */}
          <ul className="hidden md:flex items-center justify-center gap-8 py-3">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.path}
                  className="text-gray-700 hover:text-indigo-700 font-medium flex items-center gap-1 transition-colors"
                >
                  {link.icon && link.icon}
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* روابط الجوال مع أنيميشن ظهور/اختفاء */}
          <div
            className={`md:hidden absolute w-full right-0 z-40 bg-gray-50 overflow-hidden transition-all duration-300 ease-in-out ${
              isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0' } shadow-md shadow-gray-400
            `}
          >
            <ul className="py-3 pr-2 space-y-3">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className=" text-gray-700 active:text-indigo-700 font-medium py-1.5 flex items-center gap-2 transition-colors"
                    onClick={() => setIsMenuOpen(false)} 
                  >
                    {link.icon && link.icon}
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;