'use client';
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";



import { BASE_URL } from "@/app/config";

interface OrderItem {
  id: number;
  product_name: string;
  quantity: number;
  price: number;
  mediaUrl: string | null;
}

interface DeliveryInfo {
  first_name: string;
  last_name: string;
  house_number: string;
  address: string;
  city: string;
  town: string;
  postcode: string;
  country: string;
}

interface OrderDetail {
  id: number;
  user_email: string | null;
  guest_email: string | null;
  total_amount: string;
  status: string;
  payment_intent_id: string;
  created_at: string;
  items: OrderItem[];
  delivery: DeliveryInfo | null;
}

export default function AdminOrderDetailPage() {
const params = useParams();
const orderId = params.id;
console.log("params:", params);
console.log("orderId:", orderId);

  const [order, setOrder] = useState<OrderDetail | null>(null);
  const [status, setStatus] = useState("");
  const [reason, setReason] = useState("");
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
      const token = localStorage.getItem("token");
    setToken(token);
  }, []);

  useEffect(() => {
    if (!orderId || !token) return;

    fetch(`${BASE_URL}api/admin/orders/${orderId}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => {
        setOrder(data);
        setStatus(data.status);
      })
      .catch(console.error);
  }, [orderId, token]);

  const handleStatusChange = async () => {
    if (!token || !order) return;

    const res = await fetch(`${BASE_URL}api/admin/orders/${order.id}/status`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ status, reason }),
    });
    const data = await res.json();
    if (res.ok) {
      alert(data.message);
      setOrder(prev => prev ? {...prev, status} : prev);
    } else {
      alert(data.error);
    }
  };

  if (!order) return <p>Loading order...</p>;

  const delivery = order.delivery;
  const customerEmail = order.user_email || order.guest_email;

  return (
    <div className="p-6 space-y-4">
      <h2 className="text-2xl font-semibold">Order #{order.id}</h2>
      <p>Status: <strong>{order.status}</strong></p>
      <p>Customer: {customerEmail}</p>
      <p>Total: £{order.total_amount}</p>
      <p>Payment ID: {order.payment_intent_id}</p>
      <p>Created At: {new Date(order.created_at).toLocaleString()}</p>

      <h3 className="text-xl font-semibold mt-4">Order Items</h3>
      <div className="space-y-2">
        {order.items.map(item => (
          <div key={item.id} className="flex items-center gap-4 border p-2 rounded">
            {item.mediaUrl && <img src={item.mediaUrl} alt={item.product_name} className="w-16 h-16 object-cover rounded" />}
            <div>
              <p className="font-medium">{item.product_name}</p>
              <p>Qty: {item.quantity} | Price: £{item.price}</p>
            </div>
          </div>
        ))}
      </div>

      <h3 className="text-xl font-semibold mt-4">Delivery Information</h3>
      {delivery ? (
        <div className="bg-gray-100 p-3 rounded">
          <p>{delivery.first_name} {delivery.last_name}</p>
          <p>{delivery.house_number} {delivery.address}</p>
          <p>{delivery.city}, {delivery.town}, {delivery.postcode}</p>
          <p>{delivery.country}</p>
        </div>
      ) : <p>No delivery information.</p>}

      <h3 className="text-xl font-semibold mt-4">Update Status</h3>
      <select value={status} onChange={e => setStatus(e.target.value)} className="border p-2 rounded mr-2">
        <option value="pending">Pending</option>
        <option value="paid">Paid</option>
        <option value="shipped">Shipped</option>
        <option value="completed">Completed</option>
        <option value="cancelled">Cancelled</option>
      </select>

      {status === "cancelled" && (
        <input
          type="text"
          placeholder="Reason for cancellation"
          value={reason}
          onChange={e => setReason(e.target.value)}
          className="border p-2 rounded w-full mt-2"
        />
      )}

      <button
        onClick={handleStatusChange}
        className="bg-blue-500 text-white px-4 py-2 rounded mt-2 hover:bg-blue-600"
      >
        Update Status
      </button>
    </div>
  );
}
