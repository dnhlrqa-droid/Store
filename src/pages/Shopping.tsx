
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrash, faCalendarAlt, faShoppingBag, faEye, faCheckCircle, faTruck, faClock, faCircleCheck, faTrashAlt, } from '@fortawesome/free-solid-svg-icons';


// Types //
import type { DataOrder, Order } from '../types/Types';

// Redux
import { useAppDispatch, useAppSelector } from '../store/hooks/Hooks';
import type { RootState } from '../store/Store';
import { reamoveOrderHistory } from '../store/reducer/OrdersHistoryReducer';
import { useDialog } from '../context/DialogContext';
import { useToast } from '../context/ToastContext';

// React Router Dom
import UnauthorizedPage from '../errors/ProtectedRoute';

//
import { MESSAGES, LABLES_BUTTONS } from '../utils/constants';


function OrdersPage() {
  const purchasedProjucts: DataOrder[] = useAppSelector((state: RootState) => state.ordersHistory.Shopping);
  const token = useAppSelector((state: RootState) => state.authSlice.token);
  const dispatch = useAppDispatch();
  const {openDialog} = useDialog();
  const {openToast, closeToast} = useToast();
   

  if(!token){
    return (
       <UnauthorizedPage 
        title = {`${MESSAGES.ERROR_UNAUTHORIZED}`}
        message = {`${MESSAGES.ERROR_MESSAGE_UNAUTHORIZED}`}
        showHomeButton={false}
        showLoginButton={true}
        />
      )
  }

  if(purchasedProjucts.length === 0){
    return (
       <UnauthorizedPage 
        title = {`${MESSAGES.ERROR_EMPTY_CART}`}
        message = {`${MESSAGES.ERROR_MESSAGE_EMPTY_CART}`}
        showHomeButton={true}
        showLoginButton={false}
        />
      )
  }

  const getStatusIcon = (status: DataOrder['status']) => {
    switch (status) {
      case 'completed':
        return <FontAwesomeIcon icon={faCheckCircle} className="text-green-500" />;
      case 'shipped':
        return <FontAwesomeIcon icon={faTruck} className="text-blue-500" />;
      case 'pending':
        return <FontAwesomeIcon icon={faClock} className="text-orange-500" />;
      case 'cancelled':
        return <FontAwesomeIcon icon={faShoppingBag} className="text-red-500" />;
      default:
        return null;
    }
  };

  const getStatusText = (status: Order['status']) => {
    switch (status) {
      case 'completed':
        return 'مكتمل';
      case 'shipped':
        return 'تم الشحن';
      case 'pending':
        return 'قيد المعالجة';
      case 'cancelled':
        return 'ملغي';
    }
  };

  const handleRemoveOrderHistory = (id: number) => {
    openDialog({
      title: MESSAGES.CONFIRM_MESSAGES_SHOPPING,
      message: MESSAGES.CONFIRM_DELETE_PRODUCT_SHOPPING,
      confirmText: LABLES_BUTTONS.CONFIRM_BUTTON_OTHER,
      closeText: LABLES_BUTTONS.CLOSE_BUTTON,
      icon: <FontAwesomeIcon icon={faTrashAlt} className='text-red-800' />,
      onConfirm: () => {
       dispatch(reamoveOrderHistory(id));
       openToast({
        message:MESSAGES.SUCCESS_DELETE_PRODUCT_SHOPPING,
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
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 py-8 px-4 sm:px-6 lg:px-8 font-sans" dir="rtl">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">طلباتي</h1>
          <p className="text-gray-600">سجل الطلبات السابقة والحالية</p>
        </div>

        {/* Orders List */}
        <div className="space-y-6">
          {purchasedProjucts.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-2xl shadow-xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:scale-[1.02]"
            >
              {/* Order Header */}
              <div className="bg-gray-50 p-4 flex flex-wrap items-center justify-between gap-4 border-b border-gray-200">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <FontAwesomeIcon icon={faShoppingBag} className="text-indigo-500" />
                    <span className="font-semibold text-gray-800">رقم الطلب: {order.id}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <FontAwesomeIcon icon={faCalendarAlt} />
                    <span>{new Date(order.date).toLocaleDateString('ar-EG')}</span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium
                        ${order.status === 'completed' ? 'bg-green-100 text-green-700' : ''}
                        ${order.status === 'shipped' ? 'bg-blue-100 text-blue-700' : ''}
                        ${order.status === 'pending' ? 'bg-orange-100 text-orange-700' : ''}
                        ${order.status === 'cancelled' ? 'bg-red-100 text-red-700' : ''}
                    `}>
                        {getStatusIcon(order.status)}
                        <span>{getStatusText(order.status)}</span>
                  </div>
                  <button
                    onClick={() => handleRemoveOrderHistory(order.id)}
                    className="p-2 text-gray-400 hover:text-red-500 transition-colors duration-200 cursor-pointer"
                    aria-label="حذف الطلب"
                    title='"حذف الطلب'
                  >
                    <FontAwesomeIcon icon={faTrash} />
                  </button>
                </div>
              </div>

              {/* Order Items */}
              <div className="p-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex gap-4 items-center">
                      {/* Product image placeholder */}
                        <img className={`w-16 h-16 rounded-xl shrink-0 object-contain`} src={item.thumbnail} alt={item.name} loading='lazy'/>
                      <div className="grow">
                        <h3 className="font-medium text-gray-800">{item.name}</h3>
                        <div className="flex justify-between items-center mt-1">
                          <span className="text-sm text-gray-600">الكمية: {item.quantity}</span>
                          <span className="text-indigo-600 font-semibold">${item.price?.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Order Footer */}
                <div className="mt-4 pt-4 border-t border-gray-200 flex flex-wrap items-center justify-between gap-4">
                  <div className="text-gray-600">
                    الإجمالي: <span className="font-bold text-gray-800">${order.total.toFixed(2)}</span>
                  </div>
                  <button className="flex items-center gap-2 text-indigo-600 hover:text-indigo-800 transition-colors duration-200 cursor-pointer">
                    <FontAwesomeIcon icon={faEye} />
                    <span>عرض التفاصيل</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OrdersPage;