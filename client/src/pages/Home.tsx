import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProducts, getRareProducts } from "../lib/actions/product.action";
import { getTopExchangers } from "../lib/actions/user.action";
import { Product, User } from "../types";
import { formatContentTypeLabel } from "../lib/utils/rarityUtils";
import { ArrowRight, Star, TrendingUp, Eye, Award } from "lucide-react";
import RarityBadge from "../components/RarityBadge";
import toast from "react-hot-toast";
import { HeroSkeleton, ProductCardSkeleton, TopExchangersSkeleton } from "../components/SkeletonLoader";

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [topProducts, setTopProducts] = useState<Product[]>([]);
  const [recentProducts, setRecentProducts] = useState<Product[]>([]);
  const [rareProducts, setRareProducts] = useState<Product[]>([]);
  const [topExchangers, setTopExchangers] = useState<Array<{user: User, exchangeCount: number}>>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHomeData();
  }, []);

  // Auto-slide carousel
  useEffect(() => {
    if (featuredProducts.length > 0) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % featuredProducts.length);
      }, 5000); // Change slide every 5 seconds
      return () => clearInterval(interval);
    }
  }, [featuredProducts]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const fetchHomeData = async () => {
    try {
      setLoading(true);
      
      // Fetch rare products
      const rare = await getRareProducts(10);
      setRareProducts(rare);
      setTopProducts(rare.slice(0, 3));
      
      // Set featured products (top 3-5 rare items for carousel)
      if (rare.length > 0) {
        setFeaturedProducts(rare.slice(0, Math.min(5, rare.length)));
      }

      // Fetch recent products
      const recent = await getProducts({ page: 1, limit: 6, sortBy: "createdAt", sortOrder: "desc" });
      setRecentProducts(recent.products);

      // Fetch top exchangers from API
      const exchangers = await getTopExchangers();
      setTopExchangers(exchangers.slice(0, 3));
    } catch (error) {
      console.error("Error fetching home data:", error);
      toast.error("Failed to load content");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex justify-center py-8 px-4">
        <div className="max-w-[1400px] w-full bg-white rounded-3xl shadow-2xl overflow-hidden flex">
          <div className="flex-1">
            {/* Hero Skeleton */}
            <HeroSkeleton />

            {/* Main Content */}
            <div className="px-8 py-8">
              {/* Top Products Section */}
              <div className="mb-12">
                <div className="flex items-center justify-between mb-6">
                  <div className="h-8 bg-gray-300 rounded w-48 animate-pulse"></div>
                  <div className="h-6 bg-gray-300 rounded w-24 animate-pulse"></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <ProductCardSkeleton />
                  <ProductCardSkeleton />
                  <ProductCardSkeleton />
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="w-80 bg-gray-50 p-6 border-l border-gray-200">
            <div className="mb-8">
              <div className="h-6 bg-gray-300 rounded w-32 mb-4 animate-pulse"></div>
              <TopExchangersSkeleton />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center py-8 px-4">
      {/* Main Container with rounded edges */}
      <div className="max-w-[1400px] w-full bg-white rounded-3xl shadow-2xl overflow-hidden flex">
        {/* Main Content */}
        <div className="flex-1">
          {/* Hero Section with Carousel */}
          {featuredProducts.length > 0 && (
            <div className="mb-12 relative">
              <div className="bg-gradient-to-r from-orange-400 to-orange-300 text-gray-900 rounded-3xl shadow-xl overflow-hidden relative">
                {/* Carousel Container */}
                <div className="relative overflow-hidden">
                  <div 
                    className="flex transition-transform duration-500 ease-in-out"
                    style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                  >
                    {featuredProducts.map((product) => (
                      <div key={product._id} className="min-w-full">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 h-[500px]">
                          {/* Left Content */}
                          <div className="p-12 flex flex-col justify-center h-full">
                            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full mb-6 w-fit">
                              <Star size={16} className="fill-current text-orange-600" />
                              <span className="text-sm font-semibold text-gray-900">Featured Collection</span>
                            </div>
                            
                            <h1 className="text-5xl font-bold mb-4 leading-tight text-gray-900 line-clamp-2">
                              {product.title}
                            </h1>
                            
                            <p className="text-lg text-gray-700 mb-8 line-clamp-3">
                              {product.description}
                            </p>

                            <div className="flex items-center gap-4 mb-6 h-10">
                              {product.availableForExchange && (
                                <div className="bg-green-600 px-4 py-2 rounded-lg font-semibold text-xs text-white uppercase tracking-wide">
                                  Available for Exchange
                                </div>
                              )}
                            </div>

                            <Link
                              to={`/product/${product._id}`}
                              className="inline-flex items-center justify-center bg-black text-white px-8 py-3 rounded-lg border-2 border-black hover:bg-orange-600 hover:border-orange-600 transition-all duration-300 font-semibold"
                            >
                              <span>Pre-order</span>
                            </Link>
                          </div>

                          {/* Right Image */}
                          <div className="relative h-full p-6 flex flex-col items-center justify-center">
                            <div className="w-full h-[380px] bg-white rounded-2xl shadow-lg overflow-hidden border-4 border-white">
                              <img
                                src={product.images[0]}
                                alt={product.title}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            
                            {/* Dots Indicator under image */}
                            {featuredProducts.length > 1 && (
                              <div className="flex gap-3 mt-6 h-6">
                                {featuredProducts.map((_, index) => (
                                  <button
                                    key={index}
                                    onClick={() => goToSlide(index)}
                                    className={`rounded-full transition-all ${
                                      index === currentSlide
                                        ? 'bg-gray-900 w-10 h-3'
                                        : 'bg-gray-400 hover:bg-gray-600 w-3 h-3'
                                    }`}
                                  />
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* Main Content */}
          <div className="px-8 py-8">
            {/* Top Rare Items Section */}
            <div className="mb-12">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="bg-black text-white p-2 rounded-lg">
                    <TrendingUp size={20} />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">The latest analyzes</h2>
                </div>
            <Link
              to="/products"
              className="flex items-center gap-2 text-orange-600 hover:text-orange-700 font-semibold"
            >
              <span>View All</span>
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {topProducts.map((product) => (
                  <Link
                    key={product._id}
                    to={`/product/${product._id}`}
                    className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    {/* Image */}
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={product.images[0]}
                        alt={product.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      
                      {/* Platform badges */}
                      <div className="absolute bottom-3 left-3 flex gap-2">
                        <span className="bg-gray-900/80 backdrop-blur-sm text-white text-xs font-bold px-2 py-1 rounded">
                          {formatContentTypeLabel(product.contentType)}
                        </span>
                        {product.availableForExchange && (
                          <span className="bg-green-500/90 backdrop-blur-sm text-white text-xs font-bold px-2 py-1 rounded">
                            Exchange
                          </span>
                        )}
                      </div>
                      
                      {/* Rating */}
                      <div className="absolute top-3 right-3 bg-gray-900/80 backdrop-blur-sm text-white text-sm font-bold px-3 py-1.5 rounded-lg">
                        {(Math.random() * 2 + 8).toFixed(1)}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-4">
                      <h3 className="text-base font-bold text-gray-900 line-clamp-1 group-hover:text-orange-600 transition-colors">
                        {product.title}
                      </h3>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <aside className="hidden xl:block w-80 border-l border-gray-200 p-6 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 4rem)' }}>
        {/* Top Exchangers Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-900">Top Exchangers</h3>
            <Award className="text-orange-600" size={20} />
          </div>
          
          <div className="space-y-3">
            {topExchangers.map((item, index) => (
              <div
                key={item.user._id}
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="flex-shrink-0">
                  <div className="relative">
                    {item.user.avatar ? (
                      <img
                        src={item.user.avatar}
                        alt={item.user.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-orange-600 flex items-center justify-center">
                        <span className="text-white font-bold text-lg">
                          {item.user.name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                    )}
                    <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-1">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${
                        index === 0 ? 'bg-yellow-400 text-yellow-900' :
                        index === 1 ? 'bg-gray-300 text-gray-700' :
                        'bg-orange-300 text-orange-900'
                      }`}>
                        {index + 1}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold text-gray-900 truncate">
                    {item.user.name}
                  </h4>
                  <p className="text-xs text-gray-500">
                    {item.exchangeCount} item{item.exchangeCount !== 1 ? 's' : ''} available
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Games Section */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-900">Top Products</h3>
          </div>
          
          <div className="space-y-3">
            {topProducts.map((product, index) => (
              <Link
                key={product._id}
                to={`/product/${product._id}`}
                className="flex items-center gap-3 group"
              >
                <span className="text-lg font-bold text-gray-400 w-6">
                  {index + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-gray-900 line-clamp-1 group-hover:text-orange-600 transition-colors">
                    {product.title}
                  </h4>
                  <div className="flex items-center gap-2 mt-1">
                    <Eye size={12} className="text-gray-400" />
                    <span className="text-xs text-gray-500">{product.views} views</span>
                  </div>
                </div>
              </Link>
            ))}
            
            {/* Add more items from rareProducts if needed */}
            {rareProducts.slice(3, 8).map((product, index) => (
              <Link
                key={product._id}
                to={`/product/${product._id}`}
                className="flex items-center gap-3 group"
              >
                <span className="text-lg font-bold text-gray-400 w-6">
                  {index + 4}
                </span>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-gray-900 line-clamp-1 group-hover:text-orange-600 transition-colors">
                    {product.title}
                  </h4>
                  <div className="flex items-center gap-2 mt-1">
                    <Eye size={12} className="text-gray-400" />
                    <span className="text-xs text-gray-500">{product.views} views</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </aside>
      </div>
    </div>
  );
};

export default Home;
