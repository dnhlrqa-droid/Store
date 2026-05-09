import React, { useEffect, useState } from 'react';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faLock, faEye, faEyeSlash, faSpinner } from '@fortawesome/free-solid-svg-icons';
import { faFacebook, faGoogle } from '@fortawesome/free-brands-svg-icons';
import { useNavigate } from 'react-router-dom';


// Redux 
import { loginUser } from '../store/reducer/authReducer';
import { useAppDispatch, useAppSelector } from '../store/hooks/Hooks';
import type { RootState } from '../store/Store';
import { useToast } from '../context/ToastContext';
import { MESSAGES } from '../utils/constants';



function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useAppDispatch();
  const { error, loading } = useAppSelector((state: RootState) => state.authSlice);
  const {openToast, closeToast} = useToast();
  const navigate = useNavigate();
  const token = useAppSelector((state: RootState) => state.authSlice.token);


   useEffect(() => {
        if(loading === "failed"){
          openToast({
            message: error,
            type: "error",
            icon: <FontAwesomeIcon icon={faEnvelope} />
            });
             const nevTimeOut = setTimeout(() =>  closeToast(), 2000);
              return () => clearTimeout(nevTimeOut);
        } else if(loading === "succeeded"){
         
          openToast({
            message: MESSAGES.SUCCESS_LOGIN,
            type: "success",
            icon: <FontAwesomeIcon icon={faEnvelope} />
            });
           const nevTimeOut = setTimeout(() => {navigate("/"); closeToast()}, 2000);
           return () => clearTimeout(nevTimeOut);
        };
   }, [loading, error]);
  

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if(!remember)return;
    const dataUser = {
       username: email,
      password: password,
    };
    dispatch(loginUser(dataUser));
  };
useEffect(() => {
 try {
   if(token){
       navigate("/");
   }
 }catch(e) {
  console.error("Error checking token:", e);
 }
},[token, navigate])


  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-100 via-purple-50 to-pink-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 space-y-6">
        {/* العنوان */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-800">مرحباً بعودتك</h2>
          <p className="text-gray-500 mt-2">سجل دخولك للمتابعة</p>
        </div>

        {/* النموذج */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* البريد الإلكتروني */}
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">
             الاسم
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                <FontAwesomeIcon icon={faEnvelope}/>
              </span>
              <input
                type="username"
                id="username"
                name="username"
                value={email.trim()}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-400 focus:border-transparent outline-none transition duration-200"
                placeholder="user name"
                
              />
            </div>
          </div>

          {/* كلمة المرور */}
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
              كلمة المرور
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                 <FontAwesomeIcon icon={faLock}/>
              </span>
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                name="password"
                value={password.trim()}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-12 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-400 focus:border-transparent outline-none transition duration-200"
                placeholder="••••••••"
                
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-600 focus:outline-none"
              >
                {showPassword ?  <FontAwesomeIcon icon={faEyeSlash} />:  <FontAwesomeIcon icon={faEye}/>}
              </button>
            </div>
          </div>

          {/* خيارات إضافية */}
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
              />
              تذكرني
            </label>
            <a href="#" className="text-sm text-indigo-600 hover:text-indigo-800 hover:underline transition">
              نسيت كلمة المرور؟
            </a>
          </div>
            {loading === "loading" ?
             <button className="w-full bg-linear-to-r from-yellow-600 via-orange-400 to-amber-500 py-3 rounded-lg text-lg font-semibold flex
                     items-center justify-center gap-4 transition-all shadow-2xl  cursor-not-allowed">
                        <FontAwesomeIcon className=' animate-spin' icon={faSpinner} />
                      جاري تسجيل الدخول...
             </button>
               :
              <button
                type="submit"
                className="w-full bg-linear-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl
                hover:from-indigo-700 hover:to-purple-700 transition duration-200 transform active:scale-95 cursor-pointer"
              >
                تسجيل الدخول
              </button>
            }
        </form>

        {/* خيارات التواصل الاجتماعي */}
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-gray-500">أو تابع باستخدام</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button className="flex items-center justify-center gap-2 bg-white border border-gray-300 rounded-lg px-4 py-2 text-gray-700
            hover:bg-gray-100 transition duration-200 cursor-pointer ">
             <FontAwesomeIcon icon={faGoogle} className="text-blue-800 "/>
            <span>Google</span>
          </button>
          <button className="flex items-center justify-center gap-2 bg-white border border-gray-300 rounded-lg px-4 py-2 text-gray-700
           hover:bg-gray-100 transition duration-200 cursor-pointer">
             <FontAwesomeIcon icon={faFacebook} className="text-blue-600"/>
            <span>Facebook</span>
          </button>
        </div>
        <div className='bg-[#5425a3ad] rounded-md p-2'>
           <p><span className='text-white'>name: </span>emilys</p>
           <p><span className='text-white'>email: </span>emily.johnson@x.dummyjson.com</p>
           <p><span className='text-white'>password: </span>emilyspass</p>
        </div>

        {/* رابط التسجيل */}
        {/* <div className="flex items-center justify-center text-sm text-gray-600">
          <Link to="/Signup">
              <p className="text-indigo-600 font-semibold hover:text-indigo-800 hover:underline transition">
                إنشاء حساب جديد
              </p>
          </Link>
          ليس لديك حساب؟{' '}
        </div> */}
      </div>
    </div>
  );
};

export default Login;