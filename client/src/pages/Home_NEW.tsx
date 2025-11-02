import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProducts, getRareProducts } from "../lib/actions/product.action";
import { Product } from "../types";
import { formatContentTypeLabel } from "../lib/utils/rarityUtils";
import { ArrowRight, Star, TrendingUp, Clock, Eye } from "lucide-react";
import RarityBadge from "../components/RarityBadge";
import toast from "react-hot-toast";

const Home = () => {
  const [featuredProduct, setFeaturedProduct] = useState<Product | null>(null);
  const [topProducts, setTopProducts] = useState<Product[]>([]);
  const [recentProducts, setRecentProducts] = useState<Product[]>([]);
  const [rareProducts, setRareProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHomeData();
  }, []);

  const fetchHomeData = async () => {
    try {
      setLoading(true);
      
      // Fetch rare products
      const rare = await getRareProducts(10);
      setRareProducts(rare);
      setTopProducts(rare.slice(0, 3));
      
      // Set featured product (first rare item)
      if (rare.length > 0) {
        setFeaturedProduct(rare[0]);
      }

      // Fetch recent products
      const recent = await getProducts({ page: 1, limit: 6, sortBy: "createdAt", sortOrder: "desc" });
      setRecentProducts(recent.products);
    } catch (error) {
      console.error("Error fetching home data:", error);
      toast.error("Failed to load content");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Main Content */}
      <div className="flex-1">
      {/* Hero Section */}
      {featuredProduct && (
        <div className="bg-gradient-to-br from-orange-500 via-orange-600 to-red-600 text-white">
          <div className="max-w-7xl mx-auto px-4 py-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <div>
                <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
                  <Star size={16} className="fill-current" />
                  <span className="text-sm font-semibold">Featured Collection</span>
                </div>
                
                <h1 className="text-5xl font-bold mb-4 leading-tight">
                  {featuredProduct.title}
                </h1>
                
                <p className="text-xl text-white/90 mb-8 line-clamp-2">
                  {featuredProduct.description}
                </p>

                <div className="flex items-center gap-4 mb-8">
                  <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg">
                    <RarityBadge rarity={featuredProduct.rarity} size="md" />
                  </div>
                  {featuredProduct.availableForExchange && (
                    <div className="bg-green-500/30 backdrop-blur-sm px-4 py-2 rounded-lg font-semibold">
                      Available for Exchange
                    </div>
                  )}
                </div>

                <Link
                  to={`/product/${featuredProduct._id}`}
                  className="inline-flex items-center gap-2 bg-white text-orange-600 px-8 py-4 rounded-xl hover:bg-gray-100 transition-all font-bold text-lg shadow-lg"
                >
                  <span>View Details</span>
                  <ArrowRight size={20} />
                </Link>
              </div>

              {/* Right Image */}
              <div className="relative">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-300">
                  <img
                    src={featuredProduct.images[0]}
                    alt={featuredProduct.title}
                    className="w-full h-[500px] object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-2">
                    <Eye size={16} />
                    <span className="font-semibold">{featuredProduct.views} views</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Top Rare Items Section */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="bg-orange-100 p-3 rounded-xl">
                <TrendingUp className="text-orange-600" size={24} />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-gray-900">Top Rare Items</h2>
                <p className="text-gray-600">Discover the most exclusive collectibles</p>
              </div>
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
                className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={product.images[0]}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <RarityBadge rarity={product.rarity} size="sm" />
                  </div>
                  {product.availableForExchange && (
                    <div className="absolute top-4 right-4 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                      Exchange
                    </div>
                  )}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                    <span className="text-white text-xs font-semibold uppercase tracking-wide">
                      {formatContentTypeLabel(product.contentType)}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-orange-600 transition-colors">
                    {product.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <Eye size={14} />
                      <span>{product.views}</span>
                    </div>
                    <span className="text-orange-600 font-semibold">{product.category}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Products Section */}
        <div>
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="bg-blue-100 p-3 rounded-xl">
                <Clock className="text-blue-600" size={24} />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-gray-900">Recently Added</h2>
                <p className="text-gray-600">Fresh arrivals to the collection</p>
              </div>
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
            {recentProducts.map((product) => (
              <Link
                key={product._id}
                to={`/product/${product._id}`}
                className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300"
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={product.images[0]}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                      NEW
                    </span>
                  </div>
                  {product.availableForExchange && (
                    <div className="absolute top-4 right-4 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                      Exchange
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs text-gray-500 uppercase tracking-wide">
                      {formatContentTypeLabel(product.contentType)}
                    </span>
                    <span className="text-gray-300">•</span>
                    <span className="text-xs text-gray-500">{product.category}</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-orange-600 transition-colors">
                    {product.title}
                  </h3>
                  <div className="flex items-center gap-2">
                    <RarityBadge rarity={product.rarity} size="sm" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
      </div>

      {/* Right Sidebar */}
      <aside className="hidden xl:block w-80 bg-white border-l border-gray-200 p-6 sticky top-20 h-screen overflow-y-auto">
        {/* Recent News Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-900">Recent news</h3>
            <button className="text-gray-400 hover:text-gray-600">
              <span className="text-xl">•••</span>
            </button>
          </div>
          
          <div className="space-y-4">
            {recentProducts.slice(0, 3).map((product, index) => (
              <Link
                key={product._id}
                to={`/product/${product._id}`}
                className="flex gap-3 group"
              >
                <div className="flex-shrink-0">
                  <img
                    src={product.images[0]}
                    alt={product.title}
                    className="w-16 h-16 rounded-lg object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold text-gray-900 line-clamp-2 group-hover:text-orange-600 transition-colors">
                    {product.title}
                  </h4>
                  <p className="text-xs text-gray-500 mt-1">
                    {new Date(product.createdAt).toLocaleDateString('en-US', { 
                      month: 'short', 
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </p>
                </div>
              </Link>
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
  );
};

export default Home;
