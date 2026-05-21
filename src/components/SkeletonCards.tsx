





function SkeletonCard() {
   
  return (
    <div className="animate-pulse bg-white rounded-2xl shadow-md overflow-hidden mt-10">
      
      <div className="bg-gray-200 h-44 w-full" />

      <div className="p-4 space-y-3">
        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
        <div className="h-3 bg-gray-200 rounded w-full"></div>
        <div className="h-3 bg-gray-200 rounded w-5/6"></div>
      </div>

    </div>
  );
}

export default function SkeletonGrid() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-5">
      {Array.from({ length: 12 }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}