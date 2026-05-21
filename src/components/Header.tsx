
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom'; 
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faSearch,
  faTrashAlt,
  faCircleCheck,
  faUser
} from '@fortawesome/free-solid-svg-icons';
import { useAppDispatch, useAppSelector } from '../store/hooks/Hooks';
import type { RootState } from '../store/Store';
import { logout } from '../store/reducer/authReducer';
import { useDialog } from '../context/DialogContext';
import { useToast } from '../context/ToastContext';
import UserMenu from './UserMenu';
import { useSearch } from '../context/SearchContext';
import { authUser } from '../store/reducer/authReducer';
//
import { LABELS_BUTTONS, MESSAGES } from '../utils/constants';


function Header() {

  const {token, user, loading} = useAppSelector((state: RootState) => state.authSlice);
  const dispatch = useAppDispatch();
  const {openDialog} = useDialog();
  const {openToast, closeToast} = useToast();
  const {setSearchInput, searchInput} = useSearch();
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if(!user && token){
      dispatch(authUser());
    }
  }, [token, dispatch, user])

  const handleLogout = () => {
   openDialog({
      title: MESSAGES.CONFIRM_LOGOUT,
      message: MESSAGES.CONFIRM_MESSAGE_LOGOUT,
      confirmText: LABELS_BUTTONS.CONFIRM_BUTTON_LOGIN,
      closeText: LABELS_BUTTONS.CLOSE_BUTTON,
      icon: <FontAwesomeIcon icon={faTrashAlt} className='text-red-800' />,
      onConfirm: () => {
       dispatch(logout());
       openToast({
        message:MESSAGES.SUCCESS_LOGOUT,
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
        <div className='flex flex-row-reverse items-center w-40 lg:w-auto '>
            <button className=' lg:flex flex-row-reverse items-center  lg:w-50'>
              <Link
                to="/HomeProdects"
                className="text-2xl font-bold text-indigo-600 tracking-tight hover:text-indigo-700 transition-colors"
              >
                متجري
              </Link>
            </button>
            <div className="w-full overflow-hidden ">
              <Link to="/">
                    <img className='w-13 h-13 md:w-15 md:h-15' src="/img/logo-1.png" alt="شعار المتجر" />
              </Link>
            </div>
        </div>

        {/* حقل بحث لأجهزة الكمبيوتر (يظهر من md فصاعداً) */}
        <div className="hidden md:flex flex-1 max-w-xl mx-8">
          <div className="relative w-full">
            <input
              name='search'
              type="text"
              placeholder="ابحث عن منتجات... عن طريق الاسم"
              value={searchInput.trim().toLowerCase()}
              onChange={(e) => setSearchInput(e.target.value)}
              className="w-full border border-gray-200 rounded-full py-2.5 px-5 pr-12 focus:outline-none focus:border-indigo-400 focus:ring-1
               focus:ring-indigo-200 transition-shadow"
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
          { loading === "loading" && (
            <div className='border border-gray-500 rounded-full overflow-hidden w-10 h-10 bg-gray-300 animate-pulse flex items-center justify-center' >
              <FontAwesomeIcon className='text-xl text-gray-700' icon={faUser} />
            </div>
          )}
              {token && user && (
                  <UserMenu 
                    lastName={user.lastName}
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
        </div>
      </div>

      {/* حقل بحث للجوال */}
      <div className="md:hidden px-4 pb-4">
          <div className="relative w-full">
          <input
            name='search'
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
    </header>
  );
};

export default Header;