

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {faStar, faMinus, faHeart, faPlus,faShoppingCart, faCircleCheck, faSpinner, faCircleExclamation, faArrowLeft } from '@fortawesome/free-solid-svg-icons';

/// Hooks
import { useEffect, useState } from 'react';
// React Router Dom
import { useNavigate, useParams } from 'react-router-dom';
// Redux 
import { useAppDispatch, useAppSelector } from '../store/hooks/Hooks';
import type { RootState } from '../store/Store';
import ErrorComponent from '../errors/Errorcomponent';
import SkeletonGrid from '../components/SkeletonCards';
import { fetchProducts } from '../store/reducer/Reducer';
import { addFavorite } from '../store/reducer/FavoritesSlice';
import { useToast } from '../context/ToastContext';
import { addOrder } from '../store/reducer/OrderReducer';

// Types
import type { DataItems } from '../types/Types';

import { MESSAGES } from '../utils/constants';



export default function InfoProjuct() {
    const [qty, setQty] = useState<number>(1);
    const [showIcon, setShowIcon] = useState<boolean>(false);
    const [loadingButton, setLoadingButton] = useState<boolean>(false);
    const { data, status, error } = useAppSelector((state: RootState) => state.products);
    const myFavorite = useAppSelector((state: RootState) => state.favorites.favorites);
    const token = useAppSelector((state: RootState) => state.authSlice.token);
    const {id} = useParams();
    const dispatch = useAppDispatch();
    const {openToast, closeToast} = useToast();
    const navigate = useNavigate();
    
   

    useEffect(() => {
        if (!data.length) {
            dispatch(fetchProducts({page: 1}));
        }
    }, [dispatch, data.length]);
 
    if(!id) return null;
    const numericId = Number(id);
    if(Number.isNaN(numericId)) return <div>Invalid Projuct Id</div>;
    const product = data.find((p) => p.id === numericId);
    if(status === "loading") return <SkeletonGrid />;
    if(status === "failed") return <ErrorComponent errorMessage={error || "حدث خطأ غير معروف"} />;
    if (!product) return null;
    

    function decrease() {
        setQty((q) => Math.max(1, q - 1));
    };

    function increase() {
        if (product) {
            setQty((q) => Math.min((product.stock ?? 10), q + 1));
        }
    };

    function handleAddToCart(id: number) {
         dispatch(addFavorite(id));
         if(!token){
            openToast({
            message: MESSAGES.ERROR_MESSAGE_LOGIN,
            type: "error",
            icon: <FontAwesomeIcon icon={faCircleExclamation} />
         });
         }else if(token){
             openToast({
                message: MESSAGES.SUCCESS_ADD_PRODUCT_FAVORETE,
                type: "success",
                icon: <FontAwesomeIcon icon={faHeart} />
             });
         }
         const timeOut = setTimeout(() => {
            closeToast();
         }, 3000);

        return () => clearTimeout(timeOut);
    };

    function handleBuyNow() {
        const items: DataItems = 
            { id: product?.id, name: product?.category, price: product?.price, quantity: qty, thumbnail: product?.thumbnail }
        
        dispatch(addOrder(items));
        setLoadingButton(true);
        const timer = setTimeout(() => {
            setLoadingButton(false);
            
            navigate("/PaymentPage");
        },3000);

        return () => clearTimeout(timer);
    };

    const isFavorite = myFavorite.find((item) => item === Number(id));

    return (
        <div className="max-w-5xl mx-auto p-6">
            <div className="bg-white shadow-lg rounded-2xl overflow-hidden md:flex">
                <div className="md:w-1/2 relative bg-gray-50 flex items-center justify-center">
                    <img
                        src={product.thumbnail}
                        alt="Product Image"
                        className="w-full h-80 md:h-full md:max-h-130 object-contain"
                    />
                    <button
                        className={`absolute top-4 right-4 p-3 rounded-full shadow-md transition-colors duration-150 focus:outline-none 
                            ${ isFavorite && token ? "bg-pink-50 text-pink-600" : "bg-gray-500 text-pink-50"}`}
                    >
                        <FontAwesomeIcon icon={faHeart} className="w-5 h-5" />
                    </button>
                </div>

                <div className="md:w-2/2 p-6 flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-md sm:text-lg md:text-xl lg:text-2xl font-semibold text-gray-900">{product.title}</h2>
                            <p className="text-sm text-gray-500 mt-1">{product.category}</p>
                        </div>
                        <div className="text-right">
                            <div className="text-md sm:text-lg md:text-xl lg:text-2xl font-bold text-indigo-600">${product.price.toFixed(2)}</div>
                            <div className="text-sm text-gray-500">{product.stock} in stock</div>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 text-sm text-yellow-500">
                        <FontAwesomeIcon icon={faStar} />
                        <span className="font-medium text-gray-900">{product.rating}</span>
                        <span className="text-gray-400">({product.reviews.length} reviews)</span>
                    </div>

                    <p className="text-gray-700 leading-relaxed">{product.description}</p>

                    <div className="flex flex-col lg:flex-row items-center gap-4 mt-4">
                        <div className="flex items-center rounded-lg border border-gray-200 overflow-hidden">
                            <button
                                onClick={decrease}
                                className="px-3 py-2 bg-white active:bg-gray-50 hover:bg-gray-50 disabled:opacity-50 cursor-pointer"
                                aria-label="Decrease quantity"
                            >
                                <FontAwesomeIcon icon={faMinus} />
                            </button>
                            <div className="px-6 py-2 font-medium">{qty}</div>
                            <button
                                disabled={qty >= (product.stock ?? 9999)}
                                onClick={increase}
                                className="px-3 py-2 active:bg-gray-50 hover:bg-gray-50 bg-white cursor-pointer"
                                aria-label="Increase quantity"
                            >
                                <FontAwesomeIcon icon={faPlus} />
                            </button>
                        </div>

                        {isFavorite && token ?
                         <button className="flex items-center gap-2 px-4 py-2 bg-emerald-700 text-white rounded-lg shadow-md ">
                            <FontAwesomeIcon icon={faCircleCheck} />
                            تمت الاضافة
                         </button>
                            : 
                         <button
                            onClick={ () => handleAddToCart(product.id)}
                            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-700 text-white rounded-lg shadow-md focus:outline-none cursor-pointer"
                         >
                            <FontAwesomeIcon icon={faShoppingCart} />
                            أضف إلى السلة
                         </button>
                        }
                        { loadingButton ?
                         <button className="flex items-center gap-2 px-4 py-2 bg-amber-500 text-white rounded-lg shadow-md cursor-not-allowed">
                          <FontAwesomeIcon className=' animate-spin' icon={faSpinner} />
                           تحميل...
                         </button>
                          :
                        <button
                            onClick={() => handleBuyNow()}
                            className="px-4 py-2 border border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-200 active:bg-indigo-200 cursor-pointer"
                        >
                            شراء الآن
                        </button>
                        }
                    </div>

                    <div className="mt-4 text-sm text-gray-500">
                        <p>
                            <strong className="text-gray-700">Free returns</strong> within 30 days. Fast delivery
                            options available.
                        </p>
                    </div>
                </div>
            </div>
            <div className='flex items-center justify-center mt-5'>
                <button
                 onMouseMove={() => setShowIcon(true)}
                 onMouseLeave={() => setShowIcon(false)}
                 onClick={() => navigate(-1)}
                    className={`bg-white py-1.5  relative rounded-md text-black text-xl font-semibold cursor-pointer border
                     border-gray-600 active:scale-90 transition-all duration-300  hover:bg-indigo-600 hover:text-gray-50
                      flex items-center justify-center overflow-hidden ${!showIcon ? "w-23" : "w-30"}
                     `}
                    type="button"
                    >
                        <FontAwesomeIcon className={`pt-1 transition-all duration-300 transform ${showIcon ? "opacity-100 -translate-x-1" 
                        : "opacity-0 absolute  text-white translate-x-5"}`} 
                        icon={faArrowLeft} />
                    <p className="translate-x-2 mb-1">رجوع</p>
               </button>
                
            </div>
        </div>
    );
}