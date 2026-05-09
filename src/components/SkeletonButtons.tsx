



export default function SkeletonButtons() {
  return (
    <div className="flex gap-x-4 py-5 bg-gray-200">
      {Array.from({ length: 15 }).map((_, i) => (
       
            <div key={i} className="animate-pulse bg-white rounded-xl shadow-md overflow-hidden">
                <div className="p-3 space-y-3 flex items-center justify-center">
                    <div className="h-4 bg-gray-200 rounded w-20"></div>
                </div>

            </div>
        ))}
    </div>
  );
}