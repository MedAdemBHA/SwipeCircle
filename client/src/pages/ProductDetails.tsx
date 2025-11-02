import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProductById, getUserProducts } from "../lib/actions/product.action";
import { createExchangeRequest } from "../lib/actions/exchange.action";
import { Product, User } from "../types";
import RarityBadge from "../components/RarityBadge";
import ConditionBadge from "../components/ConditionBadge";
import { formatDate, formatContentTypeLabel } from "../lib/utils/rarityUtils";
import { Eye, Heart, ArrowLeft, User as UserIcon, Calendar, Package, X } from "lucide-react";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import { RootState } from "../store/store";

const ProductDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const currentUser = useSelector((state: RootState) => state.user.currentUser);
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [showExchangeModal, setShowExchangeModal] = useState(false);
  const [myProducts, setMyProducts] = useState<Product[]>([]);
  const [selectedProductId, setSelectedProductId] = useState("");
  const [exchangeMessage, setExchangeMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(0);

  useEffect(() => {
    if (id) {
      fetchProduct();
    }
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const data = await getProductById(id!);
      setProduct(data);
      setLikesCount(data.likes);
      
      // Check if user has liked this product
      const likedProducts = JSON.parse(localStorage.getItem('likedProducts') || '[]');
      setIsLiked(likedProducts.includes(id));
    } catch (error) {
      console.error("Error fetching product:", error);
      toast.error("Failed to load product");
    } finally {
      setLoading(false);
    }
  };

  const handleProposeExchange = async () => {
    if (!currentUser) {
      toast.error("Please login to propose an exchange");
      navigate("/login");
      return;
    }

    // Fetch user's products that are available for exchange
    try {
      const products = await getUserProducts();
      const availableProducts = products.filter((p: Product) => 
        p.availableForExchange && p._id !== id // Exclude current product
      );
      
      if (availableProducts.length === 0) {
        toast.error("You don't have any products available for exchange. Please add a product first.");
        return;
      }
      
      setMyProducts(availableProducts);
      setShowExchangeModal(true);
    } catch (error) {
      toast.error("Failed to load your products");
    }
  };

  const handleSubmitExchange = async () => {
    if (!selectedProductId) {
      toast.error("Please select a product to offer");
      return;
    }

    try {
      setSubmitting(true);
      await createExchangeRequest({
        offeredProductId: selectedProductId,
        requestedProductId: id!,
        message: exchangeMessage,
      });
      toast.success("Exchange request sent!");
      setShowExchangeModal(false);
      setSelectedProductId("");
      setExchangeMessage("");
    } catch (error: any) {
      toast.error(error.response?.data?.error || "Failed to send exchange request");
    } finally {
      setSubmitting(false);
    }
  };

  const handleLike = () => {
    if (!currentUser) {
      toast.error("Please login to like products");
      return;
    }

    const likedProducts = JSON.parse(localStorage.getItem('likedProducts') || '[]');
    
    if (isLiked) {
      // Unlike
      const updated = likedProducts.filter((productId: string) => productId !== id);
      localStorage.setItem('likedProducts', JSON.stringify(updated));
      setIsLiked(false);
      setLikesCount(prev => prev - 1);
      toast.success("Removed from favorites");
    } else {
      // Like
      likedProducts.push(id);
      localStorage.setItem('likedProducts', JSON.stringify(likedProducts));
      setIsLiked(true);
      setLikesCount(prev => prev + 1);
      toast.success("Added to favorites");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <Package className="text-gray-400 mb-4" size={64} />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Product Not Found</h2>
        <p className="text-gray-600 mb-4">The product you're looking for doesn't exist.</p>
        <button
          onClick={() => navigate("/products")}
          className="bg-orange-600 text-white px-6 py-2 rounded-lg hover:bg-orange-700 transition-colors"
        >
          Browse Products
        </button>
      </div>
    );
  }

  const owner = product.owner as User;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 hover:text-orange-600 mb-6 transition-colors font-medium"
        >
          <ArrowLeft size={20} />
          <span>Back to Products</span>
        </button>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
            {/* Image Gallery */}
            <div>
              {/* Main Image */}
              <div className="aspect-square rounded-xl overflow-hidden bg-gray-100 mb-4">
                <img
                  src={product.images[selectedImage]}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Thumbnail Gallery */}
              {product.images.length > 1 && (
                <div className="grid grid-cols-4 gap-2">
                  {product.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                        selectedImage === index
                          ? "border-orange-600 ring-2 ring-orange-200"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <img
                        src={image}
                        alt={`${product.title} ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}

              {/* Stats */}
              <div className="flex items-center gap-4 mt-6">
                <div className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-xl">
                  <Eye size={18} className="text-gray-600" />
                  <span className="font-semibold text-gray-700">{product.views}</span>
                </div>
                <button
                  onClick={handleLike}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
                    isLiked
                      ? "bg-red-100 text-red-600"
                      : "bg-gray-100 text-gray-600 hover:bg-red-50 hover:text-red-500"
                  }`}
                >
                  <Heart size={18} className={isLiked ? "fill-current" : ""} />
                  <span className="font-semibold">{likesCount}</span>
                </button>
              </div>
            </div>

            {/* Product Info */}
            <div>
              {/* Content Type Badge */}
              <div className="inline-block bg-orange-100 text-orange-600 font-bold uppercase tracking-wide mb-3 px-4 py-2 rounded-lg text-sm">
                {formatContentTypeLabel(product.contentType)}
              </div>

              {/* Title */}
              <h1 className="text-4xl font-bold text-gray-900 mb-4 leading-tight">{product.title}</h1>

              {/* Badges */}
              <div className="flex flex-wrap gap-3 mb-6">
                <RarityBadge rarity={product.rarity} size="lg" />
                <ConditionBadge condition={product.condition} size="lg" />
                {product.status !== "available" && (
                  <span className="bg-red-500 text-white text-sm font-bold px-4 py-1.5 rounded-full uppercase">
                    {product.status}
                  </span>
                )}
              </div>

              {/* Exchange Status */}
              <div className="mb-8">
                {product.availableForExchange ? (
                  <div className="inline-flex items-center gap-2 bg-green-500 text-white px-6 py-3 rounded-lg font-semibold">
                    <span>Available for Exchange</span>
                  </div>
                ) : (
                  <div className="inline-flex items-center gap-2 bg-gray-200 text-gray-600 px-6 py-3 rounded-lg font-semibold">
                    <span>Not Available for Exchange</span>
                  </div>
                )}
              </div>

              {/* Description */}
              <div className="mb-8">
                <h2 className="text-xl font-bold text-gray-900 mb-3">Description</h2>
                <p className="text-gray-700 leading-relaxed text-base">{product.description}</p>
              </div>

              {/* Metadata */}
              <div className="mb-8">
                <h2 className="text-xl font-bold text-gray-900 mb-3">Details</h2>
                <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                  {Object.entries(product.metadata).map(([key, value]) => {
                    if (key === "contentType" || value === undefined || value === null) return null;
                    return (
                      <div key={key} className="flex justify-between text-sm">
                        <span className="text-gray-600 capitalize">
                          {key.replace(/([A-Z])/g, " $1").trim()}:
                        </span>
                        <span className="text-gray-900 font-medium">
                          {typeof value === "boolean" ? (value ? "Yes" : "No") : value.toString()}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Owner Info */}
              <div className="border-t-2 border-gray-200 pt-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Seller Information</h2>
                <div className="flex items-center gap-3 mb-4">
                  {owner.avatar ? (
                    <img
                      src={owner.avatar}
                      alt={owner.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-orange-600 flex items-center justify-center">
                      <UserIcon className="text-white" size={24} />
                    </div>
                  )}
                  <div>
                    <div className="font-semibold text-gray-900">{owner.name}</div>
                    <div className="text-sm text-gray-600">{owner.email}</div>
                  </div>
                </div>
                {owner.bio && (
                  <p className="text-sm text-gray-600 mb-4">{owner.bio}</p>
                )}
              </div>

              {/* Posted Date */}
              <div className="flex items-center gap-2 text-sm text-gray-600 mt-4">
                <Calendar size={16} />
                <span>Listed on {formatDate(product.createdAt)}</span>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 mt-8">
                {product.availableForExchange && (
                  <button 
                    onClick={handleProposeExchange}
                    className="flex-1 bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition-colors font-semibold"
                  >
                    Propose Exchange
                  </button>
                )}
                <button 
                  onClick={handleLike}
                  className={`px-6 py-3 border-2 rounded-lg transition-all font-semibold ${
                    isLiked 
                      ? 'bg-red-500 border-red-500 text-white hover:bg-red-600' 
                      : 'border-orange-600 text-orange-600 hover:bg-orange-50'
                  }`}
                  title={isLiked ? "Remove from favorites" : "Add to favorites"}
                >
                  <Heart size={20} className={isLiked ? "fill-current" : ""} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Exchange Modal */}
      {showExchangeModal && (
        <div 
          className="fixed inset-0 flex items-center justify-center p-4" 
          style={{ 
            zIndex: 99999, 
            backgroundColor: 'white',
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            width: '100vw',
            height: '100vh'
          }} 
          onClick={() => setShowExchangeModal(false)}
        >
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative" style={{ zIndex: 100000 }} onClick={(e) => e.stopPropagation()}>
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Propose Exchange</h2>
                <button
                  onClick={() => setShowExchangeModal(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="mb-6">
                <p className="text-gray-600 mb-4">Select one of your products to offer in exchange for:</p>
                <div className="bg-gray-50 p-4 rounded-lg flex items-center gap-4">
                  <img
                    src={product.images[0]}
                    alt={product.title}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                  <div>
                    <h3 className="font-semibold text-gray-900">{product.title}</h3>
                    <p className="text-sm text-gray-600">{formatContentTypeLabel(product.contentType)}</p>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Products Available for Exchange
                </label>
                {myProducts.length === 0 ? (
                  <div className="text-center py-8 bg-gray-50 rounded-lg">
                    <p className="text-gray-600 mb-4">You don't have any products available for exchange</p>
                    <button
                      onClick={() => navigate("/add-product")}
                      className="bg-orange-600 text-white px-6 py-2 rounded-lg hover:bg-orange-700"
                    >
                      Add a Product
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-3 max-h-60 overflow-y-auto bg-white p-2">
                    {myProducts.map((p) => (
                      <div
                        key={p._id}
                        onClick={() => setSelectedProductId(p._id)}
                        className={`flex items-center gap-4 p-3 rounded-lg border-2 cursor-pointer transition-colors ${
                          selectedProductId === p._id
                            ? "border-orange-600 bg-orange-50"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        <img
                          src={p.images[0]}
                          alt={p.title}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900">{p.title}</h4>
                          <p className="text-sm text-gray-600">{formatContentTypeLabel(p.contentType)}</p>
                        </div>
                        {selectedProductId === p._id && (
                          <div className="text-orange-600 font-semibold">✓</div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {myProducts.length > 0 && (
                <>
                  <div className="mb-6 bg-white">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Message (Optional)
                    </label>
                    <textarea
                      value={exchangeMessage}
                      onChange={(e) => setExchangeMessage(e.target.value)}
                      rows={3}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 bg-white"
                      placeholder="Add a message to the owner..."
                    />
                  </div>

                  <div className="flex gap-3 bg-white">
                    <button
                      onClick={handleSubmitExchange}
                      disabled={!selectedProductId || submitting}
                      className="flex-1 bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {submitting ? "Sending..." : "Send Exchange Request"}
                    </button>
                    <button
                      onClick={() => setShowExchangeModal(false)}
                      className="px-6 py-3 border border-gray-300 bg-white rounded-lg hover:bg-gray-50 transition-colors font-semibold"
                    >
                      Cancel
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
