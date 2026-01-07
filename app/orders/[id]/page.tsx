'use client';
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { BASE_URL } from "@/app/config";
import Link from "next/link";
import { ArrowLeft, Package, MapPin, Truck } from "lucide-react";

interface OrderItem {
  id: number;
  product_id: number;
  name: string;
  price: string;
  quantity: number;
  mediaUrl: string;
}

interface Order {
  id: number;
  status: string;
  total_amount: string;
  created_at: string;
  payment_intent_id: string;
  items: OrderItem[];
  delivery?: {
    first_name: string | null;
    last_name: string | null;
    country: string;
    house_number: string;
    address: string;
    city: string;
    town: string;
    postcode: string;
  };
  delivery_company?: string;
  tracking_number?: string;
}

export default function OrderDetailsPage() {
  const { id } = useParams();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token || !id) {
      setLoading(false);
      return;
    }

    fetch(`${BASE_URL}api/orders/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    })
      .then(res => res.json())
      .then(data => {
        setOrder(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'pending': return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      case 'processing': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'shipped': return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'completed': return 'bg-green-50 text-green-700 border-green-200';
      case 'cancelled': return 'bg-red-50 text-red-700 border-red-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600 font-medium">Loading order details...</p>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-8">
        <div className="max-w-4xl mx-auto">
          <Link href="/profile">
            <button className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium mb-6">
              <ArrowLeft size={20} />
              Back to Orders
            </button>
          </Link>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200 text-center">
            <p className="text-gray-600 font-medium">Order not found</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <Link href="/profile">
          <button className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium mb-6 transition-colors">
            <ArrowLeft size={20} />
            Back to Orders
          </button>
        </Link>

        {/* Order Header */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 md:p-8 mb-6">
          <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Order #{order.id}</h1>
              <p className="text-gray-500 mt-2">
                {new Date(order.created_at).toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-gray-900">£{order.total_amount}</div>
              <span className={`inline-block mt-2 px-4 py-1 rounded-full text-sm font-semibold border ${getStatusColor(order.status)}`}>
                {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
              </span>
            </div>
          </div>
          <p className="text-gray-600 text-sm mt-4 border-t border-gray-200 pt-4">
            <strong>Payment ID:</strong> <span className="font-mono">{order.payment_intent_id}</span>
          </p>
        </div>

        {/* Delivery Address */}
        {order.delivery && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 md:p-8 mb-6">
            <div className="flex items-center gap-3 mb-4">
              <MapPin size={24} className="text-blue-600" />
              <h2 className="text-2xl font-bold text-gray-900">Delivery Address</h2>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-gray-900 font-semibold">
                {order.delivery.first_name || ""} {order.delivery.last_name || ""}
              </p>
              <p className="text-gray-700 mt-2">
                {order.delivery.house_number}, {order.delivery.address}
              </p>
              <p className="text-gray-700">
                {order.delivery.city}, {order.delivery.town}, {order.delivery.postcode}
              </p>
              <p className="text-gray-700">{order.delivery.country}</p>
            </div>
          </div>
        )}

        {/* Shipping & Tracking */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 md:p-8 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <Truck size={24} className="text-purple-600" />
            <h2 className="text-2xl font-bold text-gray-900">Shipping & Tracking</h2>
          </div>
          {order.delivery_company && order.tracking_number ? (
            <div className="space-y-4">
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                <p className="text-gray-600 text-sm font-medium mb-1">Delivery Company</p>
                <p className="text-purple-900 font-semibold text-lg">{order.delivery_company}</p>
              </div>
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                <p className="text-gray-600 text-sm font-medium mb-1">Tracking Number</p>
                <p className="text-purple-900 font-mono font-semibold text-lg">{order.tracking_number}</p>
              </div>
              <p className="text-gray-500 text-sm italic">You can track your package on the carrier's website using the tracking number above.</p>
            </div>
          ) : (
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
              <p className="text-amber-900 font-medium">Tracking not yet available</p>
              <p className="text-amber-800 text-sm mt-1">Seller is yet to provide tracking details. We'll update this information as soon as it's available.</p>
            </div>
          )}
        </div>

        {/* Order Items */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 md:p-8 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <Package size={24} className="text-green-600" />
            <h2 className="text-2xl font-bold text-gray-900">Order Items</h2>
          </div>
          <div className="space-y-4">
            {order.items.map((item) => (
              <Link key={item.id} href={`/product/${item.product_id}`}>
                <div className="flex gap-4 p-4 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200 transition-colors cursor-pointer">
                  <img
                    src={item.mediaUrl.startsWith("http") ? item.mediaUrl : `${BASE_URL}${item.mediaUrl}`}
                    alt={item.name}
                    className="w-24 h-24 object-cover rounded-lg border border-gray-300"
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <p className="font-semibold text-gray-900 text-lg">{item.name}</p>
                      <p className="text-gray-600 text-sm mt-1">Quantity: {item.quantity}</p>
                    </div>
                    <p className="font-bold text-gray-900">£{item.price}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl shadow-lg p-6 md:p-8 text-white">
          <div className="flex justify-between items-center">
            <p className="text-xl font-semibold">Total Amount</p>
            <p className="text-4xl font-bold">£{order.total_amount}</p>
          </div>
        </div>
      </div>
    </div>
  );
}