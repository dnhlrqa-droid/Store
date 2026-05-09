
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faBars, faStore, faTimes } from '@fortawesome/free-solid-svg-icons';
import Footer from '../pages/Footer';
import { useState } from 'react';

export default function Home() {

   const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
   const [switchIconButton, setSwitchIconButton] = useState<boolean>(false);
        

  // تبديل حالة القائمة
  const toggleMenu = () => setIsMenuOpen((prev) => !prev);

  return (
    <main dir="rtl" className=" min-h-screen bg-linear-to-b from-slate-100 via-[#efeff0] to-gray-100 text-slate-900">
      <div className="container mx-auto px-4 py-8 h-screen">
        <header className="flex items-center justify-between px-5  bg-gray-500  rounded-lg text-white"> 
          <img className='w-15 h-15 ' src="/img/logo-1.png" alt="شعار المتجر" />

          <div className="flex items-center justify-center lg:w-[60%] w-full">
          
            <nav className="hidden md:flex items-center gap-4 ">
              <Link to="/" className="px-3 py-1.5 rounded-md hover:bg-slate-800/60 transition text-lg hover:text-gray-100">الرئيسية</Link>
              <Link to="/about" className="px-3 py-1.5 rounded-md hover:bg-slate-800/60 transition text-lg hover:text-gray-100">من نحن</Link>
              <Link to="/contact" className="px-3 py-1.5 rounded-md hover:bg-slate-800/60 transition text-lg hover:text-gray-100">اتصل بنا</Link>
            </nav>
            
                 <nav className="md:hidden">
                    <ul className={`flex flex-col items-start justify-start z-50 absolute top-17 right-0 bg-[#15233e] w-full py-4 px-6 gap-4 
                       transform ${isMenuOpen ? 'translate-y-0  opacity-100' : '-translate-y-55 opacity-0'} transition-all duration-400`}>
                        <Link to="/" className="px-3 py-1.5 rounded-md hover:bg-slate-800/60 transition">الرئيسية</Link>
                        <Link to="/about" className="px-3 py-1.5 rounded-md hover:bg-slate-800/60 transition">من نحن</Link>
                        <Link to="/contact" className="px-3 py-1.5 rounded-md hover:bg-slate-800/60 transition">اتصل بنا</Link>
                    </ul>
               </nav>

          </div>
          <button
            onClick={toggleMenu}
            className="md:hidden text-gray-600 hover:text-indigo-600 focus:outline-none transition-colors text-2xl cursor-pointer 
            
            "
            aria-label={isMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
          >
            {isMenuOpen ? (
              <FontAwesomeIcon icon={faTimes} className="w-6 h-6" />
            ) : (
              <FontAwesomeIcon icon={faBars} className="w-6 h-6" />
            )}
          </button>
        </header>

        <section className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center -z-10">
          <div className="order-2 md:order-1">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 leading-tight">
              متجر إلكتروني عصري للمنتجات المميزة
            </h2>
            <p className="text-slate-900 mb-6 max-w-xl">
              نقدم مجموعة واسعة من المنتجات عالية الجودة — إلكترونيات، ملابس، إكسسوارات والمزيد. تجربة سريعة، دفع آمن، وخدمة عملاء ودودة.
            </p>

            <div className="flex items-center gap-4">
              <Link onMouseMove={() => setSwitchIconButton(true)}
                onMouseOut={() => setSwitchIconButton(false)}
                to="/HomeProdects/?page=1"
                className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 active:scale-95 transition text-white px-5 py-3 
                rounded-lg shadow-lg relative"
              >
                  <FontAwesomeIcon icon={faStore} className={`w-5 h-5 absolute top-4 right-3 ${switchIconButton ? "scale-0 opacity-0 " : "scale-100 opacity-100 "}
                   transition-all duration-300`} /> 
                     
                  <FontAwesomeIcon icon={faArrowLeft} className={`w-5 h-5 ${!switchIconButton ? "scale-0 opacity-0" : "scale-100 opacity-100 "} 
                  transition-all duration-300`} />
                تصفح المنتجات
              </Link>
            </div>
          </div>

          <div className="order-1 md:order-2 flex justify-center md:justify-end">
            <div className="w-full max-w-md rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/5">
              <img
                src="/img/logo.png"
                alt="صورة المتجر"
                className="w-full h-auto object-cover bg-slate-400"
              />
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </main>
  );
}