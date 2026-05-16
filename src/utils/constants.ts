
export const LABLES_BUTTONS = {
  CONFIRM_BUTTON_LOGIN: "تأكيد",
  CLOSE_BUTTON: "الغاء",
  CONFIRM_BUTTON_OTHER: "إزالة",
};

export const MESSAGES = {
      // تحذيرات
  CONFIRM_DELETE_PRODUCT: 'هل أنت متأكد من حذف هذا المنتج؟',
  CONFIRM_MESSAGE_LOGOUT: '!إذ تم تسجيل الخروج ستفقد جميع بياناتك',
  CONFIRM_LOGOUT: 'هل تريد تسجيل الخروج؟',
  CONFIRM_MESSAGES_TITLE_FAVORETE: "إزالة من المفضلة",
  CONFIRM_MESSAGES_FAVORETE: "هل أنت متأكد أنك تريد إزالة هذا المنتج من المفضلة؟",
  CONFIRM_MESSAGES_SHOPPING: "إزالة من السلة",
  CONFIRM_DELETE_PRODUCT_SHOPPING: "هل أنت متأكد من  حذف هذا المنتج من السلة ؟",

  // اخطاء
  ERROR_MESSAGE_LOGIN: "يرجى تسجيل الدخول أولاً",
  ERROR_UNAUTHORIZED: 'غير مصرح لك بالوصول',
  ERROR_MESSAGE_UNAUTHORIZED: 'يجب تسجيل الدخول أولاً للوصول إلى هذه الصفحة. الرجاء تسجيل الدخول والمحاولة مرة أخرى.',
  ERROR_EMPTY_CART: 'السلة فارغة',
  ERROR_MESSAGE_EMPTY_CART: 'لم تقم بشراء أي منتج بعد. استعرض المنتجات وقم بشراء ما يعجبك!',
  ERROR_EMPTY_FAVORETE: 'المفضلة فارغة',
  ERROR_MESSAGE_EMPTY_FAVORETE: 'لم تقم بإضافة أي منتج إلى المفضلة بعد. استعرض المنتجات وأضف ما يعجبك!',

  // نجاح
  SUCCESS_LOGIN: 'تم تسجيل الدخول بنجاح',
  SUCCESS_LOGOUT: 'تم تسجيل الخروج بنجاح',
  SUCCESS_DELETE_PRODUCT: 'تم حذف المنتج بنجاح',
  SUCCESS_SAVE_PRODUCT: 'تم حفظ المنتج بنجاح',
  SUCCESS_DELETE_PRODUCT_FAVORETE: "تم حذف المنتج من المفضلة بنجاح",
  SUCCESS_ADD_PRODUCT_FAVORETE: "تم اضافة المنتج الى المفضلة بنجاح",
  SUCCESS_REQUEST_PRODUCT: "تم إرسال طلب المنتج بنجاح",
  SUCCESS_DELETE_PRODUCT_SHOPPING: "تم حذف المنتج من السلة بنجاح",
};

// export const SALE_STATUS = {
//   PENDING: 'pending',
//   COMPLETED: 'completed',
//   CANCELLED: 'cancelled',
// };

// export const SALE_STATUS_LABELS = {
//   pending: 'قيد الانتظار',
//   completed: 'مكتملة',
//   cancelled: 'ملغاة',
// };

export const COLORS = {
  primary: '#0ea5e9',
  success: '#10b981',
  error: '#ef4444',
  warning: '#f59e0b',
  info: '#3b82f6',
  dark: '#1f2937',
  light: '#f9fafb',
  yellow: "bg-yellow-600"
};


export const LINK_HEADER = [
  {id: 1, name: "الرئيسية", path: "/", lable: "home"},
  {id: 2, name: "من محن؟", path: "/about", lable: "about"},
  {id: 3, name: "إتصل بنا", path: "/contact", lable: "contact"},
];