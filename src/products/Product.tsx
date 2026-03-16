

import React, { useMemo } from "react";

import {useAppDispatch, useAppSelector} from "../store/hooks/Hooks"
import { fetchProducts } from "../store/reducer/Reducer";
import { useEffect } from "react";
import type { RootState } from "../store/Store";

// components
import SkeletonGrid from "../skeleton-cards/SkeletonCards";
import ErrorComponent from "../errors/Errorcomponent";
import { Link } from "react-router-dom";
import { useSearch } from "../context/SearchContext";



export default function Product(): React.ReactNode {

    const { data, status, error } = useAppSelector((state: RootState) => state.products);
    const dispatch = useAppDispatch();
    const {searchInput} = useSearch();

    useEffect(() => {
         dispatch(fetchProducts())
    }, [dispatch]);

       
    const projuctsSearch = useMemo(() =>{
        if(!data)return [];
        if(!searchInput)return data;
        return data.filter(prod => prod.category?.toLowerCase().includes(searchInput))
           
    }, [data, searchInput]);

      
    if(status === "loading"){
        return (
              <SkeletonGrid />
    )};
    if(status === "failed"){
            return (
               <ErrorComponent errorMessage={error || "حدث خطأ غير معروف"} />
    )};

    const displayData = projuctsSearch.length <= 0 ? data : projuctsSearch;
    return (
        <section dir="rtl" className="p-6 bg-gray-50">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-2xl font-semibold text-gray-800 mb-6">المنتجات</h2>
                 
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                   { displayData.map((p) => (
                        <Link  key={p.id} to={`InfoProjuct/${p.id}`}>
                            <article
                                className="break-inside-avoid mb-6 bg-white rounded-2xl shadow-md overflow-hidden transform hover:-translate-y-1 hover:shadow-xl transition duration-300
                                ">
                                <div className="min-h-44 bg-gray-100 overflow-hidden">
                                    <img
                                        src={p.image || ""}
                                        alt={p.category}
                                        className="w-full h-full"
                                        loading="lazy"
                                    />
                                </div>

                                <div className="p-4">
                                    <h3 className="text-xs sm:text-md md:text-lg font-medium text-gray-900">{p.category}</h3>
                                    <p className="text-sm text-gray-600 mt-2">{p.title}</p>
                                    <div className="mt-4 flex items-center justify-between">
                                        <span className="text-sm font-semibold text-indigo-700">عرض التفاصيل....</span>
                                    </div>
                                </div>
                            </article>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}