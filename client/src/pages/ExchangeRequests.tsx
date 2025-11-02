import { useEffect, useState } from "react";
import {
  getSentRequests,
  getReceivedRequests,
  acceptExchangeRequest,
  rejectExchangeRequest,
  cancelExchangeRequest,
} from "../lib/actions/exchange.action";
import toast from "react-hot-toast";
import { ArrowRight, Check, X, Clock } from "lucide-react";
import { Link } from "react-router-dom";

interface ExchangeRequest {
  _id: string;
  requester: { _id: string; name: string; email: string };
  requestee: { _id: string; name: string; email: string };
  offeredProduct: {
    _id: string;
    title: string;
    images: string[];
    category: string;
    contentType: string;
  };
  requestedProduct: {
    _id: string;
    title: string;
    images: string[];
    category: string;
    contentType: string;
  };
  status: string;
  message?: string;
  createdAt: string;
}

const ExchangeRequests = () => {
  const [activeTab, setActiveTab] = useState<"received" | "sent">("received");
  const [receivedRequests, setReceivedRequests] = useState<ExchangeRequest[]>([]);
  const [sentRequests, setSentRequests] = useState<ExchangeRequest[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const [received, sent] = await Promise.all([
        getReceivedRequests(),
        getSentRequests(),
      ]);
      setReceivedRequests(received);
      setSentRequests(sent);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load exchange requests");
    } finally {
      setLoading(false);
    }
  };

  const handleAccept = async (id: string) => {
    try {
      await acceptExchangeRequest(id);
      toast.success("Exchange request accepted!");
      fetchRequests();
    } catch (error: any) {
      toast.error(error.response?.data?.error || "Failed to accept request");
    }
  };

  const handleReject = async (id: string) => {
    try {
      await rejectExchangeRequest(id);
      toast.success("Exchange request rejected");
      fetchRequests();
    } catch (error: any) {
      toast.error(error.response?.data?.error || "Failed to reject request");
    }
  };

  const handleCancel = async (id: string) => {
    try {
      await cancelExchangeRequest(id);
      toast.success("Exchange request cancelled");
      fetchRequests();
    } catch (error: any) {
      toast.error(error.response?.data?.error || "Failed to cancel request");
    }
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      pending: "bg-yellow-100 text-yellow-700",
      accepted: "bg-green-100 text-green-700",
      rejected: "bg-red-100 text-red-700",
      cancelled: "bg-gray-100 text-gray-700",
    };
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${styles[status as keyof typeof styles] || "bg-gray-100 text-gray-700"}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
      </div>
    );
  }

  const requests = activeTab === "received" ? receivedRequests : sentRequests;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Exchange Requests</h1>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-gray-200">
          <button
            onClick={() => setActiveTab("received")}
            className={`pb-4 px-2 font-semibold transition-colors ${
              activeTab === "received"
                ? "text-orange-600 border-b-2 border-orange-600"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Received ({receivedRequests.length})
          </button>
          <button
            onClick={() => setActiveTab("sent")}
            className={`pb-4 px-2 font-semibold transition-colors ${
              activeTab === "sent"
                ? "text-orange-600 border-b-2 border-orange-600"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Sent ({sentRequests.length})
          </button>
        </div>

        {/* Requests List */}
        {requests.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl shadow-md border border-gray-200">
            <Clock className="mx-auto text-gray-400 mb-4" size={64} />
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              No {activeTab} requests
            </h3>
            <p className="text-gray-600">
              {activeTab === "received"
                ? "You haven't received any exchange requests yet"
                : "You haven't sent any exchange requests yet"}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {requests.map((request) => (
              <div
                key={request._id}
                className="bg-white rounded-xl shadow-md p-6 border border-gray-200"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">
                      {activeTab === "received" ? "From" : "To"}:{" "}
                      <span className="font-semibold text-gray-900">
                        {activeTab === "received" ? request.requester.name : request.requestee.name}
                      </span>
                    </p>
                    <p className="text-xs text-gray-500">
                      {new Date(request.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  {getStatusBadge(request.status)}
                </div>

                {/* Exchange Details */}
                <div className="flex items-center gap-4 mb-4">
                  {/* Offered Product */}
                  <Link
                    to={`/product/${request.offeredProduct._id}`}
                    className="flex-1 flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <img
                      src={request.offeredProduct.images[0]}
                      alt={request.offeredProduct.title}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900 text-sm line-clamp-1">
                        {request.offeredProduct.title}
                      </p>
                      <p className="text-xs text-gray-600">{request.offeredProduct.category}</p>
                    </div>
                  </Link>

                  <ArrowRight className="text-gray-400 flex-shrink-0" size={24} />

                  {/* Requested Product */}
                  <Link
                    to={`/product/${request.requestedProduct._id}`}
                    className="flex-1 flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <img
                      src={request.requestedProduct.images[0]}
                      alt={request.requestedProduct.title}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900 text-sm line-clamp-1">
                        {request.requestedProduct.title}
                      </p>
                      <p className="text-xs text-gray-600">{request.requestedProduct.category}</p>
                    </div>
                  </Link>
                </div>

                {/* Message */}
                {request.message && (
                  <div className="mb-4 p-3 bg-blue-50 rounded-lg">
                    <p className="text-sm text-gray-700">
                      <span className="font-semibold">Message:</span> {request.message}
                    </p>
                  </div>
                )}

                {/* Actions */}
                {request.status === "pending" && (
                  <div className="flex gap-3">
                    {activeTab === "received" ? (
                      <>
                        <button
                          onClick={() => handleAccept(request._id)}
                          className="flex-1 flex items-center justify-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors font-semibold"
                        >
                          <Check size={18} />
                          <span>Accept</span>
                        </button>
                        <button
                          onClick={() => handleReject(request._id)}
                          className="flex-1 flex items-center justify-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors font-semibold"
                        >
                          <X size={18} />
                          <span>Reject</span>
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => handleCancel(request._id)}
                        className="flex-1 bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors font-semibold"
                      >
                        Cancel Request
                      </button>
                    )}
                  </div>
                )}

                {/* Contact Info for Accepted Requests */}
                {request.status === "accepted" && (
                  <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                    <p className="text-sm text-green-800">
                      <span className="font-semibold">Exchange Accepted!</span> Contact{" "}
                      {activeTab === "received" ? request.requester.name : request.requestee.name} at{" "}
                      <a
                        href={`mailto:${activeTab === "received" ? request.requester.email : request.requestee.email}`}
                        className="underline font-semibold"
                      >
                        {activeTab === "received" ? request.requester.email : request.requestee.email}
                      </a>{" "}
                      to arrange the exchange.
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ExchangeRequests;
