import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createProduct } from "../lib/actions/product.action";
import { ContentType, Rarity, Condition } from "../types";
import { formatContentTypeLabel } from "../lib/utils/rarityUtils";
import { Upload, X, Plus } from "lucide-react";
import toast from "react-hot-toast";

const AddProduct = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  
  // Basic fields
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [contentType, setContentType] = useState<ContentType>(ContentType.VIDEO_GAME);
  const [rarity, setRarity] = useState<Rarity>(Rarity.COMMON);
  const [condition, setCondition] = useState<Condition>(Condition.GOOD);
  const [availableForExchange, setAvailableForExchange] = useState(true);
  const [images, setImages] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);

  // Dynamic metadata based on content type
  const [metadata, setMetadata] = useState<any>({});

  // Categories for different content types
  const categories: Record<ContentType, string[]> = {
    [ContentType.BOOK]: ["Fiction", "Non-Fiction", "Sci-Fi", "Fantasy", "Biography", "History", "Mystery", "Romance"],
    [ContentType.VIDEO_GAME]: ["Action", "Adventure", "RPG", "Strategy", "Sports", "Racing", "Fighting", "Simulation"],
    [ContentType.RETRO_GAME]: ["Platformer", "Arcade", "Puzzle", "Adventure", "Action", "RPG", "Sports"],
    [ContentType.COLLECTIBLE]: ["Trading Cards", "Figures", "Coins", "Stamps", "Toys", "Memorabilia", "Art"],
    [ContentType.RARE_MEDIA]: ["Vinyl Records", "VHS", "Cassettes", "LaserDisc", "Betamax", "Reel-to-Reel"],
    [ContentType.LIMITED_EDITION]: ["Gaming", "Movies", "Music", "Books", "Art", "Merchandise"],
    [ContentType.SPECIAL_EDITION]: ["Gaming", "Movies", "Music", "Books", "Art", "Merchandise"],
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length + images.length > 5) {
      toast.error("Maximum 5 images allowed");
      return;
    }

    setImages([...images, ...files]);
    
    // Create previews
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreviews((prev) => [...prev, reader.result as string]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
    setImagePreviews(imagePreviews.filter((_, i) => i !== index));
  };

  const handleMetadataChange = (key: string, value: any) => {
    setMetadata({ ...metadata, [key]: value });
  };

  const renderMetadataFields = () => {
    switch (contentType) {
      case ContentType.BOOK:
        return (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">ISBN</label>
              <input
                type="text"
                value={metadata.isbn || ""}
                onChange={(e) => handleMetadataChange("isbn", e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="978-3-16-148410-0"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Pages</label>
              <input
                type="number"
                value={metadata.pages || ""}
                onChange={(e) => handleMetadataChange("pages", parseInt(e.target.value))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Publisher</label>
              <input
                type="text"
                value={metadata.publisher || ""}
                onChange={(e) => handleMetadataChange("publisher", e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Publication Year</label>
              <input
                type="number"
                value={metadata.publicationYear || ""}
                onChange={(e) => handleMetadataChange("publicationYear", parseInt(e.target.value))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
          </>
        );

      case ContentType.VIDEO_GAME:
        return (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Platform *</label>
              <input
                type="text"
                value={metadata.platform || ""}
                onChange={(e) => handleMetadataChange("platform", e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="PC, PS5, Xbox, Nintendo Switch"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Developer</label>
              <input
                type="text"
                value={metadata.developer || ""}
                onChange={(e) => handleMetadataChange("developer", e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Release Year</label>
              <input
                type="number"
                value={metadata.releaseYear || ""}
                onChange={(e) => handleMetadataChange("releaseYear", parseInt(e.target.value))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Genre</label>
              <input
                type="text"
                value={metadata.genre || ""}
                onChange={(e) => handleMetadataChange("genre", e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={metadata.hasOriginalPackaging || false}
                onChange={(e) => handleMetadataChange("hasOriginalPackaging", e.target.checked)}
                className="w-4 h-4 text-orange-600 focus:ring-orange-500"
              />
              <label className="text-sm font-medium text-gray-700">Has Original Packaging</label>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={metadata.isSealed || false}
                onChange={(e) => handleMetadataChange("isSealed", e.target.checked)}
                className="w-4 h-4 text-orange-600 focus:ring-orange-500"
              />
              <label className="text-sm font-medium text-gray-700">Factory Sealed</label>
            </div>
          </>
        );

      case ContentType.RETRO_GAME:
        return (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Console *</label>
              <input
                type="text"
                value={metadata.console || ""}
                onChange={(e) => handleMetadataChange("console", e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="NES, SNES, N64, PlayStation, etc."
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Release Year</label>
              <input
                type="number"
                value={metadata.releaseYear || ""}
                onChange={(e) => handleMetadataChange("releaseYear", parseInt(e.target.value))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={metadata.hasBox || false}
                onChange={(e) => handleMetadataChange("hasBox", e.target.checked)}
                className="w-4 h-4 text-orange-600 focus:ring-orange-500"
              />
              <label className="text-sm font-medium text-gray-700">Has Original Box</label>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={metadata.hasManual || false}
                onChange={(e) => handleMetadataChange("hasManual", e.target.checked)}
                className="w-4 h-4 text-orange-600 focus:ring-orange-500"
              />
              <label className="text-sm font-medium text-gray-700">Has Manual</label>
            </div>
          </>
        );

      case ContentType.COLLECTIBLE:
        return (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category *</label>
              <input
                type="text"
                value={metadata.category || ""}
                onChange={(e) => handleMetadataChange("category", e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="Trading Card, Figure, Coin, etc."
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Manufacturer</label>
              <input
                type="text"
                value={metadata.manufacturer || ""}
                onChange={(e) => handleMetadataChange("manufacturer", e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Serial Number</label>
              <input
                type="text"
                value={metadata.serialNumber || ""}
                onChange={(e) => handleMetadataChange("serialNumber", e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Certificate Number</label>
              <input
                type="text"
                value={metadata.certificateNumber || ""}
                onChange={(e) => handleMetadataChange("certificateNumber", e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
          </>
        );

      case ContentType.RARE_MEDIA:
        return (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Format *</label>
              <input
                type="text"
                value={metadata.format || ""}
                onChange={(e) => handleMetadataChange("format", e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="Vinyl, VHS, Cassette, LaserDisc"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Artist/Creator</label>
              <input
                type="text"
                value={metadata.artist || ""}
                onChange={(e) => handleMetadataChange("artist", e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Release Year</label>
              <input
                type="number"
                value={metadata.releaseYear || ""}
                onChange={(e) => handleMetadataChange("releaseYear", parseInt(e.target.value))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Label</label>
              <input
                type="text"
                value={metadata.label || ""}
                onChange={(e) => handleMetadataChange("label", e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
          </>
        );

      case ContentType.LIMITED_EDITION:
      case ContentType.SPECIAL_EDITION:
        return (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Base Product *</label>
              <input
                type="text"
                value={metadata.baseProduct || ""}
                onChange={(e) => handleMetadataChange("baseProduct", e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="Original product name"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Edition Name *</label>
              <input
                type="text"
                value={metadata.editionName || ""}
                onChange={(e) => handleMetadataChange("editionName", e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="Collector's Edition, Deluxe Edition"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Edition Number</label>
              <input
                type="text"
                value={metadata.editionNumber || ""}
                onChange={(e) => handleMetadataChange("editionNumber", e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="e.g., 123/1000"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Total Produced</label>
              <input
                type="number"
                value={metadata.totalProduced || ""}
                onChange={(e) => handleMetadataChange("totalProduced", parseInt(e.target.value))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
          </>
        );

      default:
        return null;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (images.length === 0) {
      toast.error("Please upload at least one image");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      formData.append("category", category);
      formData.append("contentType", contentType);
      formData.append("rarity", rarity);
      formData.append("condition", condition);
      formData.append("availableForExchange", availableForExchange.toString());
      formData.append("metadata", JSON.stringify({ ...metadata, contentType, category }));

      images.forEach((image) => {
        formData.append("images", image);
      });

      await createProduct(formData);
      toast.success("Product added successfully!");
      navigate("/products");
    } catch (error) {
      console.error("Error adding product:", error);
      toast.error("Failed to add product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-5xl font-bold text-gray-900 mb-3">Add New Product</h1>
          <p className="text-lg text-gray-600">List your item for exchange with the community</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-xl p-10">
          {/* Image Upload */}
          <div className="mb-8">
            <label className="block text-lg font-bold text-gray-900 mb-4">
              Product Images * (Max 5)
            </label>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4">
              {imagePreviews.map((preview, index) => (
                <div key={index} className="relative aspect-square rounded-xl overflow-hidden border-2 border-gray-200 hover:border-orange-500 transition-colors">
                  <img src={preview} alt={`Preview ${index + 1}`} className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1.5 hover:bg-red-600 shadow-lg transition-all"
                  >
                    <X size={18} />
                  </button>
                </div>
              ))}
              {images.length < 5 && (
                <label className="aspect-square rounded-xl border-2 border-dashed border-gray-300 hover:border-orange-500 hover:bg-orange-50 flex flex-col items-center justify-center cursor-pointer transition-all">
                  <Upload className="text-gray-400 mb-2" size={36} />
                  <span className="text-sm font-medium text-gray-600">Upload</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>
              )}
            </div>
          </div>

          {/* Basic Information */}
          <div className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Basic Information</h2>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Title *</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                  placeholder="Enter product title"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Description *</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={5}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all resize-none"
                  placeholder="Describe your product in detail"
                  required
                />
              </div>
            </div>
          </div>

          {/* Product Details */}
          <div className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Product Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Content Type *</label>
                <select
                  value={contentType}
                  onChange={(e) => {
                    setContentType(e.target.value as ContentType);
                    setCategory(""); // Reset category when type changes
                    setMetadata({});
                  }}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all bg-white"
                  required
                >
                {Object.values(ContentType).map((type) => (
                  <option key={type} value={type}>
                    {formatContentTypeLabel(type)}
                  </option>
                ))}
              </select>
            </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Category *</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all bg-white"
                  required
                >
                <option value="">Select a category</option>
                {categories[contentType].map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Rarity *</label>
                <select
                  value={rarity}
                  onChange={(e) => setRarity(e.target.value as Rarity)}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all bg-white"
                  required
                >
                {Object.values(Rarity).map((r) => (
                  <option key={r} value={r}>
                    {r.split("_").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")}
                  </option>
                ))}
              </select>
            </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Condition *</label>
                <select
                  value={condition}
                  onChange={(e) => setCondition(e.target.value as Condition)}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all bg-white"
                  required
                >
                  {Object.values(Condition).map((c) => (
                    <option key={c} value={c}>
                      {c.split("_").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-2">
                <div className="flex items-center gap-3 p-5 bg-green-50 border-2 border-green-200 rounded-xl">
                  <input
                    type="checkbox"
                    checked={availableForExchange}
                    onChange={(e) => setAvailableForExchange(e.target.checked)}
                    className="w-5 h-5 text-orange-600 focus:ring-orange-500 rounded"
                    id="availableForExchange"
                  />
                  <label htmlFor="availableForExchange" className="text-sm font-semibold text-gray-700 cursor-pointer">
                    Available for Exchange (Check this if you want to exchange this item with others)
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Dynamic Metadata Fields */}
          <div className="border-t border-gray-200 pt-6 mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              {formatContentTypeLabel(contentType)} Details
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {renderMetadataFields()}
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex gap-4 mt-8">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-orange-600 text-white px-8 py-4 rounded-xl hover:bg-orange-700 transition-colors font-bold text-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span>Adding Product...</span>
                </>
              ) : (
                <>
                  <Plus size={22} />
                  <span>Add Product</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="px-8 py-4 border-2 border-gray-300 rounded-xl hover:bg-gray-50 transition-colors font-semibold text-gray-700"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;
