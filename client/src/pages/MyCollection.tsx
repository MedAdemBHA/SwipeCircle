import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getUserProducts, deleteProduct, toggleProductAvailability } from "../lib/actions/product.action";
import { Product } from "../types";
import { Plus, Package, Trash2, Edit, Eye, Heart, Power } from "lucide-react";
import toast from "react-hot-toast";
import RarityBadge from "../components/RarityBadge";
import { formatContentTypeLabel } from "../lib/utils/rarityUtils";

const MyCollection = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyProducts();
  }, []);

  const fetchMyProducts = async () => {
    try {
      setLoading(true);
      const data = await getUserProducts();
      setProducts(data);
    } catch (error) {
      console.error("Error fetching products:", error);
      toast.error("Failed to load your products");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Are you sure you want to delete "${title}"?`)) {
      return;
    }

    try {
      await deleteProduct(id);
      toast.success("Product deleted successfully");
      fetchMyProducts();
    } catch (error) {
      console.error("Error deleting product:", error);
      toast.error("Failed to delete product");
    }
  };

  const handleToggleAvailability = async (id: string, currentStatus: boolean) => {
    try {
      await toggleProductAvailability(id);
      toast.success(`Product ${currentStatus ? 'deactivated' : 'activated'} for exchange`);
      fetchMyProducts();
    } catch (error) {
      console.error("Error toggling availability:", error);
      toast.error("Failed to update product status");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-5xl font-bold text-gray-900 mb-2">My Collection</h1>
            <p className="text-lg text-gray-600">Manage your listed products</p>
          </div>
          <Link
            to="/add-product"
            className="flex items-center gap-2 bg-orange-600 text-white px-8 py-3 rounded-xl hover:bg-orange-700 transition-colors font-semibold shadow-md hover:shadow-lg"
          >
            <Plus size={20} />
            <span>Add Product</span>
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 font-semibold">Total Products</p>
                <p className="text-4xl font-bold text-gray-900 mt-2">{products.length}</p>
              </div>
              <div className="bg-orange-100 p-4 rounded-xl">
                <Package className="text-orange-600" size={28} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 font-semibold">Total Views</p>
                <p className="text-4xl font-bold text-gray-900 mt-2">
                  {products.reduce((sum, p) => sum + p.views, 0)}
                </p>
              </div>
              <div className="bg-blue-100 p-4 rounded-xl">
                <Eye className="text-blue-600" size={28} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 font-semibold">Total Likes</p>
                <p className="text-4xl font-bold text-gray-900 mt-2">
                  {products.reduce((sum, p) => sum + p.likes, 0)}
                </p>
              </div>
              <div className="bg-red-100 p-4 rounded-xl">
                <Heart className="text-red-600" size={28} />
              </div>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        {products.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl shadow-lg">
            <Package className="mx-auto text-gray-400 mb-4" size={64} />
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No Products Yet</h3>
            <p className="text-gray-600 mb-6">Start building your collection by adding your first product</p>
            <Link
              to="/add-product"
              className="inline-flex items-center gap-2 bg-orange-600 text-white px-6 py-3 rounded-xl hover:bg-orange-700 transition-colors font-semibold"
            >
              <Plus size={20} />
              <span>Add Your First Product</span>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <div key={product._id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                {/* Product Image */}
                <div className="relative h-56">
                  <img
                    src={product.images[0]}
                    alt={product.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3">
                    <RarityBadge rarity={product.rarity} size="sm" />
                  </div>
                  {/* Status Badge */}
                  <div className="absolute top-3 right-3">
                    {product.availableForExchange ? (
                      <span className="bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                        Active
                      </span>
                    ) : (
                      <span className="bg-gray-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                        Inactive
                      </span>
                    )}
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-4">
                  <span className="text-xs text-orange-600 font-semibold uppercase">
                    {formatContentTypeLabel(product.contentType)}
                  </span>
                  <h3 className="text-lg font-bold text-gray-900 mt-1 mb-2 line-clamp-2">
                    {product.title}
                  </h3>
                  <p className="text-sm text-gray-600 line-clamp-2 mb-3">
                    {product.description}
                  </p>

                  {/* Stats */}
                  <div className="flex items-center gap-4 mb-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Eye size={16} />
                      <span>{product.views}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Heart size={16} />
                      <span>{product.likes}</span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleToggleAvailability(product._id, product.availableForExchange)}
                      className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-semibold transition-colors ${
                        product.availableForExchange
                          ? 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                          : 'bg-green-500 text-white hover:bg-green-600'
                      }`}
                      title={product.availableForExchange ? 'Deactivate' : 'Activate'}
                    >
                      <Power size={16} />
                      <span className="text-sm">{product.availableForExchange ? 'Deactivate' : 'Activate'}</span>
                    </button>
                    <button
                      onClick={() => navigate(`/edit-product/${product._id}`)}
                      className="bg-blue-500 text-white p-2 rounded-lg hover:bg-blue-600 transition-colors"
                      title="Edit"
                    >
                      <Edit size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(product._id, product.title)}
                      className="bg-red-500 text-white p-2 rounded-lg hover:bg-red-600 transition-colors"
                      title="Delete"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyCollection;
