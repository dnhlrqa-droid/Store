
// icons
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart, faTrashAlt, faCircleCheck } from '@fortawesome/free-solid-svg-icons';


// Redux
import type { RootState } from '../store/Store';
import { useAppSelector, useAppDispatch } from '../store/hooks/Hooks';
import {removeFavorite} from '../store/reducer/FavoritesSlice';
import { addSelectPruojuct, removeOrders } from '../store/reducer/OrderReducer';

// castem hook
import { useDialog } from '../context/DialogContext';
import { useToast } from '../context/ToastContext';


// Types //
import type { DataItems, FavoriteItimsUser } from '../types/Types';
// React Router Dom
import { Link, useNavigate } from 'react-router-dom';
// Hooks
import { useEffect, useState } from 'react';
import UnauthorizedPage from '../errors/ProtectedRoute';

// COMPONENTS
import { COLORS, LABLES_BUTTONS, MESSAGES } from '../utils/constants';



function Favorites() {
  const {openDialog} = useDialog();
  const {openToast, closeToast} = useToast();
  const { data } = useAppSelector((state: RootState) => state.products);
  const projuctFevorites = useAppSelector((state: RootState) => state.favorites.favorites);
  const orders = useAppSelector((state: RootState) => state.orders.items);
  const {token, user} = useAppSelector((state: RootState) => state.authSlice);

  const dispatch = useAppDispatch();
  
  const [fixing, setFixing] = useState<boolean>(false);
  const [selectedCards, setSelectedCards] = useState<Set<number>>(new Set());
  const [selectedProjuct, setSelectedProjuct] = useState<DataItems[]>([]);
  
  const navigate = useNavigate();

  useEffect(() => {
    if(!selectedProjuct) return;
    dispatch(addSelectPruojuct(selectedProjuct));
  },[dispatch, selectedProjuct]);
  if(!user) return;
  const Favorite = projuctFevorites.filter((item: FavoriteItimsUser) => item.userId === user.id).map(i => i.itemId);
  const products = data.filter((product) => Favorite.includes(product.id));

  if(!token){
      return (<UnauthorizedPage 
        title = {`${MESSAGES.ERROR_EMPTY_CART}`}
        message = {`${MESSAGES.ERROR_MESSAGE_EMPTY_CART}`}
        showHomeButton={false}
        showLoginButton={true}
        />
      )
  }

  if (!products || products.length === 0) {
    return (<UnauthorizedPage 
        title = {`${MESSAGES.ERROR_EMPTY_FAVORETE}`}
        message = {`${MESSAGES.ERROR_MESSAGE_EMPTY_FAVORETE}`}
        showHomeButton={true}
        showLoginButton={false}
        />
      )
  }


  const handleRemoveFromFavorites = (id: number) => {
    openDialog({
      title: MESSAGES.CONFIRM_MESSAGES_TITLE_FAVORETE,
      message: MESSAGES.CONFIRM_MESSAGES_FAVORETE,
      confirmText: LABLES_BUTTONS.CONFIRM_BUTTON_OTHER,
      closeText: LABLES_BUTTONS.CLOSE_BUTTON,
      icon: <FontAwesomeIcon icon={faTrashAlt} />,
      onConfirm: () => {
       dispatch(removeFavorite(id));
       openToast({
        message:MESSAGES.SUCCESS_DELETE_PRODUCT_FAVORETE,
        type: COLORS.success,
        icon: <FontAwesomeIcon icon={faCircleCheck} />
       });
       const timeOut = setTimeout(() => {
        closeToast();
       },3000);
       return () => clearTimeout(timeOut);
      }
    });
  };

  const initialzeProjucts = () => {
    setFixing(p => !p);
  };

  const BuyProjuctsFixing = () => {
     if(orders.length <= 0)return;
      navigate("/PaymentPage");
  };

  const SelectProjucts = (id: number) => {
     if(!fixing)return;
    const orderItems = data.find((product) => product.id === id);
    const projuctId = selectedProjuct.find((product) => product.id === id);
    
    if (!orderItems) return;
    const newOrder = {
      id: orderItems.id,
      name: orderItems.category,
      price: orderItems.price,
      quantity: 1,
      descrpition: orderItems.description,
      thumbnail:orderItems.thumbnail
    };
   
    if(projuctId) {
       setSelectedProjuct(priv => {
        return priv.filter((product) => product.id !== id);
       });
      }else {
       setSelectedProjuct(priv => [...priv,  newOrder]);
    }
  };

  const handleAddStyleCard = (id: number) => {
    if(!fixing)return;
     setSelectedCards(priv => {
      const newSet = new Set(priv);
      if(newSet.has(id)){
        newSet.delete(id)
      }else {
        newSet.add(id)
      }
      return newSet
     });
  };

  const handleRemoveOrdersFixing = () => {
     dispatch(removeOrders());
     setFixing(p => !p);
  };

  return (
    <div dir='rtl' className="min-h-screen bg-zinc-50 py-10 font-sans relative" >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className='flex flex-col items-center justify-center space-y-2'>
          <div className='flex flex-col items-center justify-between'>
              <p className='text-lg font-bold'>يمكنك تحديد المنتجات التي تريد شرائها</p>
              <p className={`py-1.5 px-3 rounded-2xl bg-emerald-700 text-white transition-all duration-300
               ${orders.length <= 0 ? ' opacity-0 scale-0' : 'opacity-100 scale-100'}
              `}>{orders.length <= 0 ? null : orders.length}</p>
          </div>
          
         <div className=' sm:absolute top-5 right-10'>
          {!fixing ? 
              <button onClick={() => initialzeProjucts()}
                className={` px-1.5 py-1 rounded-sm min-w-15 text-white cursor-pointer transition-all duration-300 flex items-center justify-center
                  bg-blue-600 hover:bg-indigo-700 active:bg-indigo-800
              `}> تحديد 
              </button>
                  :
              <button onClick={() => handleRemoveOrdersFixing()}
              className={` px-1.5 py-1 rounded-sm min-w-15 text-white cursor-pointer transition-all duration-300 flex items-center justify-center
                bg-rose-800 hover:bg-red-700 active:bg-red-800
                `}> إلغاء 
              </button>
          }
           
         </div>
        </div>
        {/* الـ Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-100 rounded-2xl flex items-center justify-center">
              <FontAwesomeIcon icon={faHeart} className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl sm:text-4xl font-bold text-zinc-900 tracking-tight">مفضلتي</h1>
              <p className="text-zinc-500 text-md sm:text-lg">المنتجات التي أحببتها</p>
            </div>
          </div>
          
          <div className="mt-4 flex items-center justify-center md:justify-normal space-x-3 ">
            <div>
                <button onClick={() => BuyProjuctsFixing()}  
                 className={`sm:mt-0 flex items-center gap-2 bg-emerald-600 px-5 py-1.5 rounded-md shadow-sm text-gray-50 
                 transition-all duration-300 hover:bg-emerald-700 active:bg-emerald-800 ${orders.length > 0 ? "cursor-pointer opacity-100" : "cursor-not-allowed opacity-30"}
                `}>شراء
                </button>
            </div>
            <div className=" sm:mt-0 flex items-center gap-2 bg-white px-4 py-2 sm:px-5 sm:py-3 rounded-3xl shadow-sm text-zinc-600">
              <FontAwesomeIcon icon={faHeart} className="w-5 h-5 text-pink-700" />
              <span className="font-medium">{products.length} منتج</span>
            </div>
          </div>
        </div>

        {/* شبكة المنتجات - متجاوبة تماماً */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((product) => (
            <div key={product.id} className={`${fixing ? " p-3 " : "bg-white p-0"} ${selectedCards.has(product.id) ? "bg-emerald-700" : ""} rounded-2xl`}>
                <div onClick={() => {SelectProjucts(product.id); handleAddStyleCard(product.id)}}
                 className="group bg-white rounded-2xl overflow-hidden shadow-md transition-all duration-300"
                >
                  {/* صورة المنتج */}
                  <div className="relative h-55 overflow-hidden">
                    <img
                      src={product.thumbnail}
                      alt={product.title}
                      className="w-full h-[90%] object-contain p-1 transition-transform duration-700"
                    />

                    {/* شارة التصنيف */}
                    <div className="absolute bottom-5 left-5 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-2xl text-xs font-medium text-zinc-700">
                      {product.category}
                    </div>
                  </div>

                  {/* محتوى البطاقة */}
                  <div className="pt-6 px-5 pb-2">
                    <h3 className="font-semibold text-xl text-zinc-900 leading-tight mb-1 line-clamp-2">
                      {product.title}
                    </h3>
                    
                    <div className="flex items-baseline gap-1 mt-4">
                      <span className="text-md md:text-lg font-bold text-emerald-600">
                        ${product.price}
                      </span>
                      <span className="text-sm text-zinc-400">دولار</span>
                    </div>

                    <button onClick={() => handleRemoveFromFavorites(product.id)}
                      className="mt-8 w-50 md:w-60  lg:w-full flex items-center justify-center gap-3 bg-zinc-900 hover:bg-rose-600 active:bg-rose-700
                      text-white font-medium py-4 rounded-2xl transition-all duration-300 shadow-sm hover:shadow-md group/btn cursor-pointer"
                      aria-label="إزالة من المفضلة"
                    >
                      <FontAwesomeIcon icon={faTrashAlt} className="w-5 h-5 transition-transform group-hover/btn:rotate-12" />
                      <span>إزالة من المفضلة</span>
                    </button>

                    <div className=' mt-3'>
                      <Link to={`/InfoProjuct/${product.id}`}>
                        <button className='text-md text-blue-700 font-bold cursor-pointer transition-all duration-300 hover:text-blue-500
                          active:text-blue-500 
                        '>عرض معلومات المنتج....
                        </button>
                      </Link>
                    </div>
                  </div>
                </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Favorites;