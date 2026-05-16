import { useState } from "react";




export default function SkeletonButtons() {
  const [scrollWidth] = useState(window.innerWidth > 768 ? window.innerWidth > 1100 ? 15 : 10 : 6);

  return (
    <div className="flex gap-x-4 py-5 bg-gray-200">
      {Array.from({ length: scrollWidth }).map((_, i) => (
       
            <div key={i} className="animate-pulse bg-white rounded-xl shadow-md overflow-hidden">
                <div className="p-3 space-y-3 flex items-center justify-center">
                    <div className="h-4 bg-gray-200 rounded w-20"></div>
                </div>

            </div>
        ))}
    </div>
  );
}