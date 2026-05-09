
import { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faCreditCard, 
  faLock, 
  faCheckCircle, 
  faSpinner
} from '@fortawesome/free-solid-svg-icons';
import { 
  faCcVisa, 
  faCcMastercard, 
  faPaypal 
} from '@fortawesome/free-brands-svg-icons';

//  Redux
import { useAppDispatch, useAppSelector } from '../store/hooks/Hooks';
import type { RootState } from '../store/Store';
import { addOrdersHistory } from '../store/reducer/OrdersHistoryReducer';

// React Router dom
import { useNavigate } from 'react-router-dom';

// Types
import type { DataOrder } from '../types/Types';
// Castem Hooks
import { useToast } from '../context/ToastContext';
import UnauthorizedPage from '../errors/ProtectedRoute';
import { MESSAGES } from '../utils/constants';



function PaymentPage() {
  const cartItems = useAppSelector((state: RootState) => state.orders.items); 
  const order = useAppSelector((state: RootState) => state.orders); 
  const token = useAppSelector((state: RootState) => state.authSlice.token); 

  const [selectedMethod, setSelectedMethod] = useState<'card' | 'paypal'>('card');
  const [prooCmode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [isDiscountApplied, setIsDiscountApplied] = useState(false);
  const [loadingButton, setLoadingButton] = useState<boolean>(false);
  const dispatch = useAppDispatch();
  const Navigate = useNavigate();
  const {openToast, closeToast} = useToast();

  const shipping = 10;
  const total = order.total - (order.total * discount / 100) + shipping ; 

  useEffect(() => {
      if(cartItems.length <= 0){
        Navigate("/");
      }
  }, [cartItems.length]);


      if(!token){
        return <UnauthorizedPage 
        title = {`${MESSAGES.ERROR_UNAUTHORIZED}`}
        message = {`${MESSAGES.ERROR_MESSAGE_UNAUTHORIZED}`}
        showHomeButton={false}
        showLoginButton={true}
        />
      }

  

  const handleApplyDiscount = () => {
    if(prooCmode.trim() === "fcb"){
      setDiscount(10);
      setIsDiscountApplied(true);
    }
  };
  
  const handleBuyProjuct = () => {
    const newOrder:DataOrder = order 
    dispatch(addOrdersHistory(newOrder));
    setLoadingButton(true);
    const timer = setTimeout(() => {
      openToast({
        message:MESSAGES.SUCCESS_REQUEST_PRODUCT,
        type: "success",
        icon: <FontAwesomeIcon icon={faCreditCard} />
       });
      setLoadingButton(false)
      Navigate("/");
        const timeOut = setTimeout(() => {
          closeToast();
        },3000);
          return () => clearTimeout(timeOut);
    },3000);

    return () => clearTimeout(timer);
  };

      
  return (
    <div dir="rtl" className="min-h-screen bg-linear-to-br from-zinc-950 via-zinc-900 to-zinc-950 text-white py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* الهيدر */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-5xl font-bold tracking-tight">الدفع الآمن</h1>
            <p className="text-zinc-400 mt-2">أكمل عملية الشراء بكل ثقة</p>
          </div>
          <div className="flex items-center gap-3 text-sm text-emerald-400">
            <FontAwesomeIcon icon={faLock} className="text-xl" />
            <span>مدعوم بـ SSL 256-bit</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* ملخص الطلب - اليسار */}
          <div className="lg:col-span-5 bg-zinc-900/70 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-zinc-800">
            <h2 className="text-3xl font-semibold mb-8 flex items-center gap-3">
              ملخص الطلب
            </h2>

            {/* المنتجات */}
            <div className="space-y-6 mb-8 ">
              {cartItems.map((item) => (
                <div key={item.id} className="flex gap-5 items-center transition-all hover:scale-[1.02]">
                  <img 
                    src={item.thumbnail} 
                    alt={item.name}
                    className="w-20 h-20 rounded-2xl object-cover shadow-md"
                  />
                  <div className="flex-1">
                    <p className="font-medium text-lg">{item.name}</p>
                    <p className="text-zinc-400 text-sm">الكمية: {item.quantity}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">
                       سعر المنتج:
                      <span className='text-emerald-400'> {item.price}$ </span>
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-zinc-700 pt-6 space-y-4">
              <div className="flex justify-between text-lg">
                <span className="text-zinc-400">المجموع الفرعي</span>
                <span>${order.total.toFixed(2)}</span>
              </div>

              {discount > 0 && (
                <div className="flex justify-between text-lg text-emerald-400 transition-all duration-300">
                  <span>الخصم (كود مُطبَّق)</span>
                  <span>-${discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-lg">
                <span className="text-zinc-400">الشحن</span>
                <span className="text-emerald-400">
                  {shipping > 0 ? `$${shipping}` : "مجاني"}
                </span>
              </div>

              <div className="pt-4 border-t border-zinc-700 flex justify-between text-3xl font-bold">
                <span>الإجمالي</span>
                <span className="text-emerald-400">${total.toFixed(2)}</span>
              </div>
            </div>

            {/* حقل الخصم */}
            <div className="mt-10">
              <label id='cobune' className="block text-sm font-medium text-zinc-400 mb-3">هل لديك كود خصم؟</label>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  name='cobune'
                  type="text"
                  value={prooCmode}
                  onChange={(e) => setPromoCode(e.target.value.toLowerCase())}
                  placeholder="أدخل كود الخصم (مثال: SAVE20)"
                  className="flex-1 bg-zinc-800 border border-zinc-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 rounded-2xl
                   px-6 py-4 text-lg outline-none transition-all duration-300 placeholder:text-zinc-500"
                />
                <button
                  onClick={handleApplyDiscount}
                  className="bg-linear-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 px-10 rounded-2xl font-semibold
                   text-lg transition-all active:scale-95 shadow-lg py-3 sm:py-0 cursor-pointer"
                >
                  تطبيق
                </button>
              </div>

              {isDiscountApplied && (
                <div className="mt-4 flex items-center gap-3 text-emerald-400 bg-emerald-900/30 px-5 py-3 rounded-2xl text-sm transition-all duration-500">
                  <FontAwesomeIcon icon={faCheckCircle} className="text-2xl" />
                  تم تطبيق الخصم بنجاح! 🎉  
                </div>
              )}
            </div>
          </div>

          {/* طرق الدفع - اليمين */}
          <div className="lg:col-span-7 bg-zinc-900/70 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-zinc-800">
            <h2 className="text-3xl font-semibold mb-8">اختر طريقة الدفع</h2>

            {/* خيارات الدفع */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
              {/* بطاقة ائتمان */}
              <button
                onClick={() => setSelectedMethod('card')}
                className={`group p-8 rounded-3xl border-2 transition-all duration-300 flex flex-col items-center gap-6 hover:shadow-xl ${selectedMethod === 'card' 
                  ? 'border-indigo-500 bg-zinc-800/80 scale-[1.03]' 
                  : 'border-transparent bg-zinc-800 hover:border-zinc-600'}`}
              >
                <div className="flex gap-8 text-6xl">
                  <FontAwesomeIcon icon={faCcVisa} className="text-[#1A1F71] group-hover:scale-110 transition" />
                  <FontAwesomeIcon icon={faCcMastercard} className="text-[#EB001B] group-hover:scale-110 transition" />
                </div>
                <div className="text-center">
                  <p className="font-semibold text-2xl">بطاقة ائتمان / مدين</p>
                  <p className="text-zinc-400 text-sm mt-1">Visa • MasterCard</p>
                </div>
              </button>

              {/* PayPal */}
              <button
                onClick={() => setSelectedMethod('paypal')}
                className={`group p-8 rounded-3xl border-2 transition-all duration-300 flex flex-col items-center gap-6 hover:shadow-xl ${selectedMethod === 'paypal' 
                  ? 'border-indigo-500 bg-zinc-800/80 scale-[1.03]' 
                  : 'border-transparent bg-zinc-800 hover:border-zinc-600'}`}
              >
                <FontAwesomeIcon icon={faPaypal} className="text-[#003087] text-8xl group-hover:scale-110 transition" />

                <div className="text-center">
                  <p className="font-semibold text-2xl">PayPal</p>
                  <p className="text-emerald-400 text-sm mt-1">الأسرع والأكثر أماناً</p>
                </div>
              </button>
            </div>

            {/* نموذج البطاقة */}
            {selectedMethod === 'card' && (
              <div className="space-y-8 transition-all duration-500">
                <div>
                  <label id='number-card' className="text-sm font-medium text-zinc-400 block mb-2">رقم البطاقة</label>
                  <div className="relative">
                    <input
                      name='number-card'
                      type="text"
                      placeholder="1234 5678 9012 3456"
                      className="w-full bg-zinc-800 border border-zinc-700 rounded-2xl px-6 py-5 text-xl tracking-widest focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 outline-none transition-all"
                    />
                    <FontAwesomeIcon 
                      icon={faCreditCard} 
                      className="absolute left-6 top-1/2 -translate-y-1/2 text-2xl text-zinc-400" 
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label id='username' className="text-sm font-medium text-zinc-400 block mb-2">اسم حامل البطاقة</label>
                    <input
                      name='username'
                      type="text"
                      placeholder="محمد أحمد"
                      className="w-full bg-zinc-800 border border-zinc-700 rounded-2xl px-6 py-5 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 outline-none transition-all"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label id='date' className="text-sm font-medium text-zinc-400 block mb-2">تاريخ الانتهاء</label>
                      <input
                        name='date'
                        type="text"
                        placeholder="12/28"
                        className="w-full bg-zinc-800 border border-zinc-700 rounded-2xl px-6 py-5 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label id='number-code' className="text-sm font-medium text-zinc-400 block mb-2">CVV</label>
                      <input
                        name='number-code'
                        type="text"
                        placeholder="123"
                        className="w-full bg-zinc-800 border border-zinc-700 rounded-2xl px-6 py-5 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 outline-none transition-all"
                      />
                    </div>
                  </div>
                </div>
                  {loadingButton ?
                   <button className="w-full bg-linear-to-r from-yellow-600 via-orange-400 to-amber-500 py-7 rounded-3xl text-2xl font-bold flex
                     items-center justify-center gap-4 transition-all shadow-2xl mt-6 cursor-not-allowed">
                        <FontAwesomeIcon className=' animate-spin' icon={faSpinner} />
                      جاري الدفع...
                   </button>
                   :
                   <button onClick={handleBuyProjuct} className="w-full bg-linear-to-r from-indigo-600 via-violet-600 to-indigo-600 hover:brightness-110 py-7 rounded-3xl text-2xl font-bold flex
                   items-center justify-center gap-4 transition-all active:scale-[0.985] shadow-2xl mt-6 cursor-pointer">
                    ادفع الآن ${total.toFixed(2)}
                    <FontAwesomeIcon icon={faLock} className="text-xl" />
                   </button>
                }
              </div>
            )}

            {/* PayPal UI */}
            {selectedMethod === 'paypal' && (
              <div className="flex flex-col items-center justify-center py-20 text-center transition-all duration-500">
                <div className="mb-10">
                  <FontAwesomeIcon icon={faPaypal} className="text-[#003087] text-[160px] drop-shadow-2xl" />
                </div>
                <h3 className="text-4xl font-semibold mb-4">ادفع بـ PayPal</h3>
                <p className="max-w-md text-zinc-400 text-xl leading-relaxed mb-12">
                  سيتم نقلك إلى موقع PayPal الآمن لإتمام عملية الدفع بكل سهولة
                </p>
                <button className="bg-[#003087] hover:bg-[#00246b] text-white px-20 py-7 rounded-3xl text-2xl font-bold flex items-center gap-4 transition-all active:scale-95 shadow-2xl">
                  <FontAwesomeIcon icon={faPaypal} className="text-3xl" />
                  المتابعة إلى PayPal
                </button>
              </div>
            )}

            {/* ملاحظة الأمان */}
            <div className="mt-16 text-center text-xs text-zinc-500 flex items-center justify-center gap-2">
              <FontAwesomeIcon icon={faLock} />
              <span>جميع المدفوعات محمية ومشفرة • لا نحفظ بيانات بطاقتك</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;