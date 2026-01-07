'use client';
import { useEffect, useState } from "react";
import { BASE_URL } from "../../config";
import Link from "next/link";

interface OrderItem {
  id: number;
  product_name: string;
  quantity: number;
  price: number;
}

interface Order {
  id: number;
  user_id: number | null;
  guest_email: string | null;
  total_amount: string;
  status: string;
  payment_intent_id: string;
  created_at: string;
  items: OrderItem[];
  user_email: string | null;
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
   const token = localStorage.getItem("token");
    setToken(token);
    if (!token) return;

    fetch(`${BASE_URL}api/admin/orders`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(setOrders)
      .catch(console.error);
      console.log("Fetched orders:", orders);
  }, []);

  const statuses = ["pending", "paid", "shipped", "completed", "cancelled"];

  const filteredOrders = filterStatus === "all"
    ? orders
    : orders.filter(o => o.status === filterStatus);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4">All Orders</h2>

      {/* Filter */}
      <div className="mb-4 flex gap-2">
        <select
          value={filterStatus}
          onChange={e => setFilterStatus(e.target.value)}
          className="border px-2 py-1 rounded"
        >
          <option value="all">All Statuses</option>
          {statuses.map(status => (
            <option key={status} value={status}>{status}</option>
          ))}
        </select>
      </div>

      <table className="min-w-full border border-gray-200 rounded">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2 border">Order ID</th>
            <th className="p-2 border">Customer</th>
            <th className="p-2 border">Total (£)</th>
            <th className="p-2 border">Status</th>
            <th className="p-2 border">Payment ID</th>
            <th className="p-2 border">Created At</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredOrders.map(order => (
            <tr key={order.id} className="hover:bg-gray-50">
              <td className="p-2 border">
                <Link href={`/dashboard/orderdetails/${order.id}`} className="text-blue-500 hover:underline">
                  {order.id}
                </Link>
              </td>
              <td className="p-2 border">{order.user_email || order.guest_email}</td>
              <td className="p-2 border">{order.total_amount}</td>
              <td className="p-2 border capitalize">{order.status}</td>
              <td className="p-2 border">{order.payment_intent_id}</td>
              <td className="p-2 border">{new Date(order.created_at).toLocaleString()}</td>
              <td className="p-2 border">
                <Link href={`/dashboard/orderdetails/${order.id}`} className="text-blue-500 hover:underline">
                  View
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
