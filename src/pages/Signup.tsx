// import React, { useState } from 'react';

// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faEnvelope, faLock, faEye, faEyeSlash, faUser } from '@fortawesome/free-solid-svg-icons';
// import { faFacebook, faGoogle } from '@fortawesome/free-brands-svg-icons';
// import { Link } from 'react-router-dom';

// // Types
// import type { DataUser } from '../types/Types';



// function Signup() {
//   const [dataFormUser, setDataFormUser] = useState<DataUser>({
//     name:"",
//     email:"",
//     password:"",
//     confirmPassword:"",
//     role:"user"
//   });
//   const [agree, setAgree] = useState(false);
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);

//   // التحقق من تطابق كلمة المرور
//   const passwordsMatch = dataFormUser?.password === dataFormUser?.confirmPassword;
//   const isPasswordValid = dataFormUser.password.length >= 6; 

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!passwordsMatch) {
//       return;
//     }
//     if (!isPasswordValid) {
//       return;
//     }
//      alert("")
//   };

//   const handleChanges = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const {name, value} = e.target;
//     if(!dataFormUser)return;
//     setDataFormUser({
//         ...dataFormUser, [name]: value,
//     });
//   };

//   return (
//     <div className="min-h-screen bg-linear-to-br from-indigo-100 via-purple-50 to-pink-100 flex items-center justify-center p-4">
//       <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 space-y-6">
//         {/* العنوان */}
//         <div className="text-center">
//           <h2 className="text-3xl font-bold text-gray-800">إنشاء حساب جديد</h2>
//           <p className="text-gray-500 mt-2">انضم إلينا بسهولة</p>
//         </div>

//         {/* النموذج */}
//         <form onSubmit={handleSubmit} className="space-y-5">
//           {/* الاسم الكامل */}
//           <div>
//             <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
//               الاسم الكامل
//             </label>
//             <div className="relative">
//               <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
//                  <FontAwesomeIcon icon={faUser}/>
//               </span>
//               <input
//                 type="text"
//                 id="name"
//                 name="name"
//                 value={dataFormUser?.name}
//                 onChange={(e) => handleChanges(e)}
//                 className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-400 focus:border-transparent outline-none transition duration-200"
//                 placeholder="محمد أحمد"
//                 required
//               />
//             </div>
//           </div>

//           {/* البريد الإلكتروني */}
//           <div>
//             <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
//               البريد الإلكتروني
//             </label>
//             <div className="relative">
//               <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
//                 <FontAwesomeIcon icon={faEnvelope}/>
//               </span>
//               <input
//                 type="email"
//                 id="email"
//                 name="email"
//                 value={dataFormUser?.email}
//                 onChange={(e) => handleChanges(e)}
//                 className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-400 focus:border-transparent outline-none transition duration-200"
//                 placeholder="name@example.com"
//                 required
//               />
//             </div>
//           </div>

//           {/* كلمة المرور */}
//           <div>
//             <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
//               كلمة المرور
//             </label>
//             <div className="relative">
//               <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
//                 <FontAwesomeIcon icon={faLock}/>
//               </span>
//               <input
//                 type={showPassword ? 'text' : 'password'}
//                 id="password"
//                 name="password"
//                 value={dataFormUser?.password}
//                 onChange={(e) => handleChanges(e)}
//                 className={`w-full pl-10 pr-12 py-3 rounded-lg border ${
//                   dataFormUser?.password && !isPasswordValid ? 'border-red-500' : 'border-gray-300'
//                 } focus:ring-2 focus:ring-indigo-400 focus:border-transparent outline-none transition duration-200`}
//                 placeholder="••••••••"
//                 required
//                 minLength={6}
//               />
//               <button
//                 type="button"
//                 onClick={() => setShowPassword(!showPassword)}
//                 className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-600 focus:outline-none"
//               >
//                 {showPassword ? <FontAwesomeIcon icon={faEyeSlash}/> : <FontAwesomeIcon icon={faEye}/>}
//               </button>
//             </div>
//             {dataFormUser?.password && !isPasswordValid && (
//               <p className="text-red-500 text-xs mt-1">يجب أن تكون كلمة المرور 6 أحرف على الأقل</p>
//             )}
//           </div>

//           {/* تأكيد كلمة المرور */}
//           <div>
//             <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">
//               تأكيد كلمة المرور
//             </label>
//             <div className="relative">
//               <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
//                 <FontAwesomeIcon icon={faLock}/>
//               </span>
//               <input
//                 type={showConfirmPassword ? 'text' : 'password'}
//                 id="confirmPassword"
//                 name="confirmPassword"
//                 value={dataFormUser?.confirmPassword}
//                 onChange={(e) => handleChanges(e)}
//                 className={`w-full pl-10 pr-12 py-3 rounded-lg border ${
//                   dataFormUser?.confirmPassword && !passwordsMatch ? 'border-red-500' : 'border-gray-300'
//                 } focus:ring-2 focus:ring-indigo-400 focus:border-transparent outline-none transition duration-200`}
//                 placeholder="••••••••"
//                 required
//               />
//               <button
//                 type="button"
//                 onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//                 className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-600 focus:outline-none"
//               >
//                 {showConfirmPassword ?  <FontAwesomeIcon icon={faEyeSlash}/> : <FontAwesomeIcon icon={faEye}/>}
//               </button>
//             </div>
//             {dataFormUser?.confirmPassword && !passwordsMatch && (
//               <p className="text-red-500 text-xs mt-1">كلمتا المرور غير متطابقتين</p>
//             )}
//           </div>

//           {/* الموافقة على الشروط */}
//           <label className="flex items-start gap-2 text-sm text-gray-600 cursor-pointer">
//             <input
//               type="checkbox"
//               checked={agree}
//               onChange={(e) => setAgree(e.target.checked)}
//               className="mt-1 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
//               required
//             />
//             <span>
//               أوافق على{' '}
//               <a href="#" className="text-indigo-600 hover:underline">الشروط والأحكام</a>{' '}
//               و{' '}
//               <a href="#" className="text-indigo-600 hover:underline">سياسة الخصوصية</a>
//             </span>
//           </label>

//           {/* زر إنشاء الحساب */}
//           <button
//             type="submit"
//              disabled={!passwordsMatch || !isPasswordValid || !agree}
//             className={`w-full py-3 rounded-lg font-semibold shadow-lg transition duration-200 transform active:scale-95 ${
//               passwordsMatch && isPasswordValid && agree
//                 ? 'bg-linear-to-r from-indigo-600 to-purple-600 text-white hover:shadow-xl hover:from-indigo-700 hover:to-purple-700 cursor-pointer'
//                 : 'bg-gray-300 text-gray-500 cursor-not-allowed'
//             }`}
//           >
//             إنشاء حساب
//           </button>
//         </form>
//          {/* خيارات التواصل الاجتماعي */}
//         <div className="relative">
//           <div className="absolute inset-0 flex items-center">
//             <div className="w-full border-t border-gray-300"></div>
//           </div>
//           <div className="relative flex justify-center text-sm">
//             <span className="px-2 bg-white text-gray-500">أو سجل باستخدام</span>
//           </div>
//         </div>

//         <div className="grid grid-cols-2 gap-3">
//           <button className="flex items-center justify-center gap-2 bg-white border border-gray-300 rounded-lg px-4 py-2 text-gray-700 hover:bg-gray-50 transition duration-200">
//             <FontAwesomeIcon icon={faGoogle}/>
//             <span>Google</span>
//           </button>
//           <button className="flex items-center justify-center gap-2 bg-white border border-gray-300 rounded-lg px-4 py-2 text-gray-700 hover:bg-gray-50 transition duration-200">
//            <FontAwesomeIcon icon={faFacebook} className="text-blue-600"/>
//             <span>Facebook</span>
//           </button>
//         </div>

//         {/* رابط تسجيل الدخول */}
//         <div className="text-center text-sm text-gray-600 flex items-center justify-center">
//           <Link to="/Login">
//                 <p className="text-indigo-600 font-semibold hover:text-indigo-800 hover:underline transition">
//                     تسجيل الدخول
//                 </p>
//           </Link>
//           لديك حساب بالفعل؟{' '}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Signup;