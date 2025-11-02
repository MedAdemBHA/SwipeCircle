export const ProductCardSkeleton = () => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg animate-pulse">
      {/* Image skeleton */}
      <div className="h-56 bg-gray-300"></div>
      
      {/* Content skeleton */}
      <div className="p-4 space-y-3">
        {/* Category */}
        <div className="h-3 bg-gray-300 rounded w-1/4"></div>
        
        {/* Title */}
        <div className="h-5 bg-gray-300 rounded w-3/4"></div>
        
        {/* Description */}
        <div className="space-y-2">
          <div className="h-3 bg-gray-300 rounded w-full"></div>
          <div className="h-3 bg-gray-300 rounded w-5/6"></div>
        </div>
        
        {/* Stats */}
        <div className="flex gap-4">
          <div className="h-4 bg-gray-300 rounded w-12"></div>
          <div className="h-4 bg-gray-300 rounded w-12"></div>
        </div>
      </div>
    </div>
  );
};

export const HeroSkeleton = () => {
  return (
    <div className="mb-12 relative">
      <div className="bg-gray-200 rounded-3xl shadow-xl overflow-hidden animate-pulse">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 h-[500px]">
          {/* Left Content */}
          <div className="p-12 flex flex-col justify-center h-full space-y-6">
            {/* Badge */}
            <div className="h-8 bg-gray-300 rounded-full w-48"></div>
            
            {/* Title */}
            <div className="space-y-3">
              <div className="h-12 bg-gray-300 rounded w-full"></div>
              <div className="h-12 bg-gray-300 rounded w-4/5"></div>
            </div>
            
            {/* Description */}
            <div className="space-y-2">
              <div className="h-4 bg-gray-300 rounded w-full"></div>
              <div className="h-4 bg-gray-300 rounded w-full"></div>
              <div className="h-4 bg-gray-300 rounded w-3/4"></div>
            </div>
            
            {/* Badge area */}
            <div className="h-10 bg-gray-300 rounded-lg w-48"></div>
            
            {/* Button */}
            <div className="h-12 bg-gray-300 rounded-lg w-40"></div>
          </div>

          {/* Right Image */}
          <div className="relative h-full p-6 flex flex-col items-center justify-center">
            <div className="w-full h-[380px] bg-gray-300 rounded-2xl"></div>
            
            {/* Dots */}
            <div className="flex gap-3 mt-6">
              <div className="w-10 h-3 bg-gray-300 rounded-full"></div>
              <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
              <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const TopExchangersSkeleton = () => {
  return (
    <div className="space-y-3">
      {[1, 2, 3].map((i) => (
        <div key={i} className="flex items-center gap-3 p-3 rounded-lg animate-pulse">
          <div className="w-12 h-12 rounded-full bg-gray-300"></div>
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-gray-300 rounded w-3/4"></div>
            <div className="h-3 bg-gray-300 rounded w-1/2"></div>
          </div>
        </div>
      ))}
    </div>
  );
};

export const ProductListSkeleton = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
};
