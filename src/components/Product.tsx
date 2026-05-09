import { useMemo, useRef, useState, useCallback } from "react";
 
import { useAppDispatch, useAppSelector } from "../store/hooks/Hooks";
import { fetchProducts } from "../store/reducer/Reducer";
import { useEffect } from "react";
import type { RootState } from "../store/Store";
 
// components
import SkeletonGrid from "./SkeletonCards";
import ErrorComponent from "../errors/Errorcomponent";
import { Link, useSearchParams } from "react-router-dom";
import { useSearch } from "../context/SearchContext";
import { useCategoryContext } from "../context/CategorysFilterProjects";
import { faArrowLeft, faArrowRight, faFaceFrown } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

// 
import {OrbitProgress} from "react-loading-indicators"

 
export default function Product() {
      const [searchParams, setSearchParams] = useSearchParams();
      const page = Number(searchParams.get("page")) || 1;

  const { data, status, error, hasMore, currentPage } = useAppSelector((state: RootState) => state.products);
  const dispatch = useAppDispatch();
  const { searchInput } = useSearch();
  const {buttonCategory} = useCategoryContext();
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const loaderRef = useRef(null);
  const lastLoadedPageRef = useRef(1);


  useEffect(() => {
    // منع الطلبات المتكررة - تحقق من أن الصفحة المطلوبة لم تتم معالجتها
    if (currentPage !== page && status !== "loading") {
      dispatch(fetchProducts({ page: page, isInitial: page === 1 }));
    }
  }, [page, dispatch, currentPage, status]);

  useEffect(() => {
     const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
     };
     window.addEventListener("resize", handleResize);
     return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
      if(!isMobile || status === "loading" || !hasMore) return;
      
      const observer = new IntersectionObserver((entries) => {
        if(entries[0].isIntersecting && !isLoadingMore && hasMore) {
            setIsLoadingMore(true);
            const nextPage = page + 1;
            setSearchParams(prev => {
              prev.set("page", String(nextPage));
              return prev;
            });
        }
      }, {threshold: 0.8});
     
      const currentLoader = loaderRef.current;
      if (currentLoader){ observer.observe(currentLoader)}

      return () => {
        if(currentLoader) { observer.unobserve(currentLoader)}
        observer.disconnect();
      }
  }, [isMobile, status, page, setSearchParams, hasMore, isLoadingMore]);

  useEffect(() => {
    if (status === "succeeded") {
      setIsLoadingMore(false);
      lastLoadedPageRef.current = currentPage;
    }
  }, [status, currentPage])
 

  const filteredProducts = useMemo(() => {
    if (!data || data.length === 0) return [];
    if (!searchInput) return data;
    return data.filter((prod) =>
        prod.category?.toLowerCase().includes(searchInput.toLowerCase()) ||
        prod.title?.toLowerCase().includes(searchInput.toLowerCase())
      );
    }, [data, searchInput]);
    
    const CategoryFiltred = useMemo(() => {
      return filteredProducts.filter(c => 
        buttonCategory === "all" ? true : c.category === buttonCategory
      )
      
    }, [buttonCategory, filteredProducts]);

    const handleNextPage = useCallback(() => {
    if(page < 10 && status !== "loading") {
        setSearchParams(prev => {
            prev.set("page", String(page + 1));
            return prev;
        });
    }
  }, [page, setSearchParams, status]);

  const handlePrevPage = useCallback(() => {
     if(page > 1 && status !== "loading") {
         setSearchParams(prev => {
            prev.set("page", String(page - 1));
            return prev;
        });
     }
  }, [page, setSearchParams, status]);


  if (status === "loading") {
    return <SkeletonGrid />;
  }
 
  if (status === "failed") {
    return <ErrorComponent errorMessage={error || "حدث خطأ غير معروف"} />;
  }

  return (
    <section dir="rtl" className="p-6 bg-gray-50">
      <div className="max-w-8xl mx-auto">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">المنتجات</h2>
          {CategoryFiltred.length === 0 && (
            <div className="flex flex-col items-center justify-center py-5">
              <FontAwesomeIcon icon={faFaceFrown} className="text-5xl text-gray-400" />
             <p className=" text-gray-500 col-span-full">لا توجد منتجات تطابق بحثك</p>
           </div>
          )}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
           {
            CategoryFiltred.map((p) => 
              <Link key={p.id} to={`InfoProjuct/${p.id}`}>
                <article className="break-inside-avoid mb-6 bg-white rounded-2xl shadow-md overflow-hidden transform hover:-translate-y-1 
                hover:shadow-xl transition duration-300">
                  <div className="min-h-44 bg-gray-100 overflow-hidden">
                    <img
                      src={p.thumbnail || ""}
                      alt={p.category}
                      className="w-full h-full"
                      loading="lazy"
                    />
                  </div>
   
                  <div className="p-4">
                    <h3 className="text-xs sm:text-md md:text-lg font-medium text-gray-900">
                      {p.category}
                    </h3>
                    <p className="text-sm text-gray-600 mt-2">{p.title}</p>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-sm font-semibold text-indigo-700">
                        عرض التفاصيل....
                      </span>
                   </div>
                   </div>
                </article>
              </Link>
            )}
        </div>
      </div>
      {isMobile && (
       <div ref={loaderRef} className="h-20 flex justify-center items-center mt-4">
          {( isLoadingMore) && <OrbitProgress size="small" color={["#32cd32", "#327fcd", "#cd32cd", "#cd8032"]} />}
          {!hasMore && data.length > 0 && <p className="text-red-800">لا توجد منتجات إضافية</p>}
        </div>
      )}
       {!isMobile && (
        <div className="hidden md:flex flex-row items-center justify-center">
          <div className="h-10 bg-[#eae5e5d1] py-2 flex items-center justify-around w-[35%] mt-6 rounded-2xl">
            <button 
              onClick={handleNextPage}
              disabled={ page >= 10}
              className={`p-2 text-3xl cursor-pointer transition-all duration-300 transform hover:translate-x-1 hover:text-indigo-800
                disabled:cursor-default ${page >= 10 ? "opacity-0" : "opacity-100"}`}>
                <FontAwesomeIcon icon={faArrowRight} />
            </button>
              <span className="mx-4 text-white bg-indigo-800 rounded-full py-1.5 px-4 font-semibold">{page}</span>
            <button 
              onClick={handlePrevPage}
              disabled={ page <= 1}
              className={`p-2 text-3xl cursor-pointer transition-all duration-300 transform hover:-translate-x-1 hover:text-indigo-800
                disabled:cursor-default ${page <= 1 ? "opacity-0" : "opacity-100"}`}>
                <FontAwesomeIcon  icon={faArrowLeft} />
            </button>
          </div>
       </div>
       )}
    </section>
  );
}

