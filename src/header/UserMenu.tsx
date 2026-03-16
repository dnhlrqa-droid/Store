import React, { useState, useRef, useEffect } from 'react';

import { Link } from 'react-router-dom';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {  
  faUser, 
  faCog, 
  faLock, 
  faHeadset, 
  faSignOutAlt, 
  faQuestionCircle, 
  faShieldAlt,
  faHeart,
  faShoppingBag, 
  faUserCircle} from '@fortawesome/free-solid-svg-icons';


interface UserMenuProps {
  userName: string;
  userEmail: string;
  avatar?: string; 
  onLogout?: () => void;
}

const menuItems = [
    {id: 1, label: 'الملف الشخصي', icon: faUser, href: '##' },
    {id: 2, label: 'طلباتي', icon: faShoppingBag, href: 'OrdersPage' },
    {id: 3, label: 'المفضلة', icon: faHeart, href: 'Favorites' },
    {id: 4, label: 'الإعدادات', icon: faCog, href: '##' },
    {id: 5, label: 'الخصوصية', icon: faLock, href: '##' },
    {id: 6, label: 'تواصل مع الدعم', icon: faHeadset, href: '##' },
    {id: 7, label: 'المساعدة', icon: faQuestionCircle, href: '##' },
    {id: 8, label: 'سياسة الخصوصية', icon: faShieldAlt, href: '##' },
];


const UserMenu: React.FC<UserMenuProps> = ({ userName, userEmail, avatar, onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);


  // إغلاق القائمة عند النقر خارجها
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);


  return (
    <div className="relative" ref={menuRef}>
      {/* زر المستخدم */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 bg-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded-full p-1 hover:bg-gray-400 
          transition-colors cursor-pointer"
        aria-label="قائمة المستخدم"
      >
        {avatar ? (
          <img src={avatar} alt={userName} className="w-10 h-10 rounded-full object-cover" loading='lazy' />
        ) : (
          <FontAwesomeIcon icon={faUserCircle} className="text-3xl text-gray-600" />
        )}
      </button>

      {/* القائمة المنسدلة */}
      {isOpen && (
        <div className="absolute left-0 mt-2 w-80 lg:w-100 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-50 transform transition-all duration-200 origin-top-left">
          {/* رأس القائمة: معلومات المستخدم */}
          <div className="px-5 py-4 bg-linear-to-r from-indigo-50 to-purple-50 border-b border-gray-200">
            <div className="flex items-center gap-3">
              {avatar ? (
                <img src={avatar} alt={userName} className="w-12 h-12 rounded-full object-cover border-2 border-white shadow" />
              ) : (
                <FontAwesomeIcon icon={faUserCircle} className="text-4xl text-indigo-400" />
              )}
              <div className="overflow-hidden">
                <p className="font-semibold text-gray-800 truncate">{userName}</p>
                <p className="text-sm text-gray-500 truncate">{userEmail}</p>
              </div>
            </div>
          </div>

          {/* عناصر القائمة */}
          <div className="py-2 ">
            {menuItems.map((item) => (
              <Link
                key={item.id}
                to={item.href}
                className="flex items-center gap-4 px-5 py-3 text-gray-700 hover:bg-indigo-50 transition-colors duration-200 relative"
                onClick={() => setIsOpen(false)}
              >
                <FontAwesomeIcon icon={item.icon} className="text-indigo-500 text-lg" />
                <span className="text-sm font-medium">{item.label}</span>
              </Link>
            ))}
          </div>

          {/* زر تسجيل الخروج */}
          <div className="border-t border-gray-200 py-2">
            <button
              onClick={() => {
                setIsOpen(false);
                 onLogout?.();
              }}
              className="flex items-center gap-4 px-5 py-3 text-gray-700 hover:bg-red-200 transition-colors duration-200 w-full text-left cursor-pointer"
            >
              <FontAwesomeIcon icon={faSignOutAlt} className="text-red-500 text-lg" />
              <span className="text-sm font-medium">تسجيل الخروج</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserMenu;