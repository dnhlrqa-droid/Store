import React, { useRef, useState } from 'react';
import { useAppSelector } from '../store/hooks/Hooks';
import type { RootState } from '../store/Store';
import SkeletonButtons from './SkeletonButtons';
import { useCategoryContext } from '../context/CategorysFilterProjects';
import { COLORS } from '../utils/constants';

const CategoryNavbar = () => {
   const { data, status } = useAppSelector((state: RootState) => state.products);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const {buttonCategory, setButtonCategory} = useCategoryContext();

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsMouseDown(true);
    if(!scrollRef.current) return;
    
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  };

  const handleMouseLeaveOrUp = () => {
    setIsMouseDown(false);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isMouseDown) return;
    e.preventDefault();
    if(!scrollRef.current) return;
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 2; // رقم 2 هو سرعة السحب
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  const CategiryFilter = Array.from(new Set(data.map(c => c.category)));

  if(status === "loading"){
    return <SkeletonButtons />;
  }

  return (
    <div className="w-full bg-gray-100 p-4">
            <div
                ref={scrollRef}
                onMouseDown={handleMouseDown}
                onMouseLeave={handleMouseLeaveOrUp}
                onMouseUp={handleMouseLeaveOrUp}
                onMouseMove={handleMouseMove}
                className={`
                flex overflow-x-auto no-scrollbar gap-8 p-2 md:items-center md:justify-center
                cursor-grab md:cursor-auto select-none whitespace-nowrap 
                
                `}
            >
                    <>
                        <button onClick={() => setButtonCategory("all")}
                        className={`px-6 py-2  rounded-lg shadow-sm hover:${COLORS.yellow} transition-colors cursor-pointer
                          ${buttonCategory === "all" ? COLORS.yellow : ""}  
                        `}>
                            all  
                        </button>
                      
                      {CategiryFilter.map((category, indx) => (
                        <button onClick={() => setButtonCategory(category || "all")}
                            key={indx} 
                            className={`px-6 py-2  rounded-lg shadow-sm hover:${COLORS.yellow} transition-colors cursor-pointer
                              ${buttonCategory === category ? COLORS.yellow : ""}  
                            `}
                        >
                        {category}
                        </button>
                      ))}
                    </>
               
           </div>
        
    </div>
  );
};

export default CategoryNavbar;