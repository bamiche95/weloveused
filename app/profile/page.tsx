'use client';
import { useState, useEffect } from 'react';

import { BASE_URL } from "../config";
import { UserPen, Package, MapPin } from "lucide-react";
import Link from "next/link";

// ---------------- TYPES ----------------
interface OrderItem {
  id: number;
  product_id: number;
  name: string;
  quantity: number;
  price: string;
  mediaUrl: string;
}

interface Order {
  id: number;
  status: string;
  total_amount: string;
  created_at: string;
  payment_intent_id: string;
  items: OrderItem[];
  tracking? : any;
}

interface Address {
  id: number;
  label: string;
  first_name: string;
  last_name: string;
  country: string;
  house_number: string;
  address: string;
  city: string;
  town: string;
  postcode: string;
}

// ---------------- DASHBOARD PAGE ----------------
export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'addresses' | 'support'>('profile');
  const [orders, setOrders] = useState<Order[]>([]);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [token, setToken] = useState<string | null>(null);

  // Mobile sidebar state
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    setToken(storedToken);

    if (!storedToken) return;

    // Fetch Orders
    fetch(`${BASE_URL}api/orders`, { headers: { Authorization: `Bearer ${storedToken}` } })
      .then(res => res.json())
      .then(setOrders)
      .catch(console.error);

    // Fetch Addresses
    fetch(`${BASE_URL}api/user/addresses`, { headers: { Authorization: `Bearer ${storedToken}` } })
      .then(res => res.json())
      .then(setAddresses)
      .catch(console.error);
  }, []);

  const tabs = [
    { id: 'profile', label: 'Profile', icon: UserPen },
    { id: 'orders', label: 'Orders', icon: Package },
    { id: 'addresses', label: 'Addresses', icon: MapPin }
  ] as const;

  const renderSidebarLinks = () => (
    <nav className="p-4 space-y-2">
      {tabs.map(tab => {
        const Icon = tab.icon;
        return (
          <button
            key={tab.id}
            className={`w-full text-left px-4 py-3 rounded-lg flex items-center gap-3 transition-all ${activeTab === tab.id ? 'bg-blue-50 border-l-4 border-blue-600 font-semibold text-blue-700' : 'hover:bg-gray-50 text-gray-700'}`}
            onClick={() => { setActiveTab(tab.id); setMobileOpen(false); }}
          >
            <Icon size={20} />
            {tab.label}
          </button>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-gray-50 to-gray-100">

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:flex-col w-72 bg-white shadow-lg">
        <div className="p-8 border-b border-gray-200">
          <h2 className="text-3xl font-bold text-gray-900">Dashboard</h2>
        </div>
        {renderSidebarLinks()}
      </aside>

      {/* Mobile Sidebar Button */}
      <div className="md:hidden fixed top-4 left-4 z-40">
        <button
          className="p-2.5 border border-gray-300 rounded-lg bg-white shadow-md hover:shadow-lg transition-shadow"
          onClick={() => setMobileOpen(true)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Sidebar Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex">
          {/* Overlay */}
          <div
            className="fixed inset-0 bg-black bg-opacity-50"
            onClick={() => setMobileOpen(false)}
          ></div>

          {/* Drawer */}
          <div className="relative w-64 bg-white h-full shadow-2xl overflow-y-auto">
            <div className="flex justify-between items-center p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900">Dashboard</h2>
              <button onClick={() => setMobileOpen(false)} className="text-gray-500 hover:text-gray-700 text-xl">✕</button>
            </div>
            {renderSidebarLinks()}
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-8">
        <div className="max-w-5xl mx-auto">
          {activeTab === 'profile' && <ProfileTab />}
          {activeTab === 'orders' && <OrdersTab orders={orders} />}
          {activeTab === 'addresses' && <AddressesTab addresses={addresses} setAddresses={setAddresses} />}
        </div>
      </main>
    </div>
  );
}

// ---------------- PROFILE TAB ----------------
// ---------------- PROFILE TAB ----------------
function ProfileTab() {
  const [user, setUser] = useState<{ firstname: string; lastname: string; email: string; hasPassword?: boolean }>({
    firstname: '',
    lastname: '',
    email: '',
    hasPassword: true, // default to true
  });

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    fetch(`${BASE_URL}api/user/me`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => res.json())
      .then((data) => {
        setUser({
          firstname: data.firstname,
          lastname: data.lastname,
          email: data.email,
          hasPassword: data.hasPassword ?? true, // API should return this flag
        });
      })
      .catch(console.error);
  }, []);

  const handleSetPassword = () => {
    // Open the Set Password page with email prefilled
    const url = `/setPassword?email=${encodeURIComponent(user.email)}`;
    window.location.href = url;
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-gray-900">Profile Information</h2>
        <div className="flex gap-2">
          <button className="p-2.5 rounded-lg hover:bg-gray-100 transition-colors">
            <UserPen size={24} className="text-blue-600" />
          </button>
          {!user.hasPassword && (
            <button
              onClick={handleSetPassword}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
            >
              Set Password
            </button>
          )}
        </div>
      </div>

      <div className="space-y-4 border-t border-gray-200 pt-6">
        <div className="flex items-center justify-between">
          <span className="text-gray-600 font-medium">Name</span>
          <span className="text-gray-900 font-semibold">{user.firstname} {user.lastname}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-gray-600 font-medium">Email</span>
          <span className="text-gray-900 font-semibold">{user.email}</span>
        </div>
      </div>
    </div>
  );
}


// ---------------- ORDERS TAB ----------------
function OrdersTab({ orders }: { orders: Order[] }) {
  if (orders.length === 0) return <div className="text-center py-12 text-gray-500">No orders yet.</div>;
  const [showCancel, setShowCancel] = useState(false);
  const [cancelReason, setCancelReason] = useState("");
  const [cancelOrderId, setCancelOrderId] = useState<number | null>(null);

  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

  const requestCancel = (orderId: number) => {
    setCancelOrderId(orderId);
    setCancelReason("");
    setShowCancel(true);
  };

  const submitCancel = async () => {
    if (!cancelOrderId || !token) return;

    const res = await fetch(`${BASE_URL}api/orders/${cancelOrderId}/cancel`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ reason: cancelReason }),
    });

    if (res.ok) {
      window.location.reload();
    } else {
      alert("Error cancelling order");
    }
  };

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

  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <Link key={order.id} href={`/orders/${order.id}`}>
          <div className="border border-gray-200 rounded-2xl p-6 bg-white hover:shadow-lg transition-shadow duration-200">

            {/* Order Header */}
            <div className="flex justify-between items-start mb-6">
              <div>
                <p className="font-bold text-xl text-gray-900">Order #{order.id}</p>
                <div className="mt-3 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold border ${getStatusColor(order.status)}`}>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                  </div>
                  <p className="text-gray-500 text-sm">
                    {new Date(order.created_at).toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </p>
                </div>
              </div>

              <div className="text-right">
                <div className="font-bold text-2xl text-gray-900">£{order.total_amount}</div>

                {/* Cancel button logic */}
                {order.status !== "cancelled" &&
                 order.status !== "shipped" &&
                 order.status !== "completed" && (
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      requestCancel(order.id);
                    }}
                    className="mt-3 px-4 py-2 bg-red-500 text-white text-sm font-semibold rounded-lg hover:bg-red-600 transition-colors"
                  >
                    Cancel Order
                  </button>
                )}

                {order.status === "cancelled" && (
                  <p className="text-red-600 font-semibold mt-3 text-sm">Cancelled</p>
                )}
              </div>
            </div>

            {/* Order Items */}
            <div className="border-t border-gray-200 pt-4 space-y-3">
              {order.items.map((item) => (
                <div key={item.id} className="flex gap-4 p-3 bg-gray-50 rounded-lg">
                  <img
                    src={item.mediaUrl.startsWith("http") ? item.mediaUrl : `${BASE_URL}${item.mediaUrl}`}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-lg border border-gray-200"
                  />
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">{item.name}</p>
                    <p className="text-gray-500 text-sm mt-1">Quantity: {item.quantity}</p>
                    <p className="text-gray-700 font-semibold mt-2">£{item.price}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Tracking Info */}
            <div className="border-t border-gray-200 mt-4 pt-4">
              <p className="font-semibold text-gray-900 text-sm mb-2">Tracking Information</p>
              {order.tracking?.number && order.tracking?.company ? (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <p className="text-blue-900 font-medium">{order.tracking.company}</p>
                  <p className="text-blue-700 font-mono text-sm mt-1">{order.tracking.number}</p>
                </div>
              ) : (
                <p className="text-gray-500 text-sm italic">
                  Tracking not yet available. Seller is yet to provide tracking details.
                </p>
              )}
            </div>
          </div>
        </Link>
      ))}

      {showCancel && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-2xl shadow-2xl w-96 border border-gray-200">
            <h3 className="font-bold text-2xl mb-4 text-gray-900">Cancel Order</h3>
            <textarea
              className="w-full border border-gray-300 rounded-lg p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Reason for cancellation"
              value={cancelReason}
              onChange={(e) => setCancelReason(e.target.value)}
              rows={4}
            />
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowCancel(false)}
                className="px-5 py-2 bg-gray-200 text-gray-800 rounded-lg font-medium hover:bg-gray-300 transition-colors"
              >
                Close
              </button>
              <button
                onClick={submitCancel}
                className="px-5 py-2 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 transition-colors"
              >
                Confirm Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


// ---------------- ADDRESSES TAB ----------------
function AddressesTab({ addresses, setAddresses }: { addresses: Address[], setAddresses: React.Dispatch<React.SetStateAction<Address[]>> }) {
  const [editing, setEditing] = useState<null | Address>(null);
  const [form, setForm] = useState<Partial<Address>>({});
  const [showForm, setShowForm] = useState(false);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => { setToken(localStorage.getItem("token")); }, []);

  const handleEdit = (addr: Address) => { setEditing(addr); setForm(addr); setShowForm(true); };
  const handleDelete = async (id: number) => {
    if (!token) return;
    const res = await fetch(`${BASE_URL}api/user/addresses/${id}`, { method: "DELETE", headers: { Authorization: `Bearer ${token}` } });
    if (res.ok) setAddresses(prev => prev.filter(a => a.id !== id));
  };
  const handleSave = async () => {
    if (!editing || !token) return;
    const res = await fetch(`${BASE_URL}api/user/addresses/${editing.id}`, { method: "PUT", headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` }, body: JSON.stringify(form) });
    if (res.ok) {
      const updated = await res.json();
      setAddresses(prev => prev.map(a => (a.id === updated.address.id ? updated.address : a)));
      setEditing(null); setForm({}); setShowForm(false);
    }
  };
  const handleAdd = async () => {
    if (!token) return;
    const res = await fetch(`${BASE_URL}api/user/addresses`, { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` }, body: JSON.stringify(form) });
    if (res.ok) {
      const data = await res.json();
      setAddresses(prev => [...prev, data.address]);
      setForm({}); setShowForm(false);
    }
  };

  return (
    <div className="space-y-4">
      {addresses.map(addr => (
        <div key={addr.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow flex justify-between items-start">
          <div className="flex-1">
            <p className="font-bold text-lg text-gray-900">{addr.label}</p>
            <p className="text-gray-600 mt-2">{addr.house_number}, {addr.address}</p>
            <p className="text-gray-600">{addr.city}, {addr.postcode}</p>
            <p className="text-gray-500 text-sm mt-1">{addr.country}</p>
          </div>
          <div className="flex gap-3 ml-4">
            <button onClick={() => handleEdit(addr)} className="px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg font-medium transition-colors">Edit</button>
            <button onClick={() => handleDelete(addr.id)} className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg font-medium transition-colors">Delete</button>
          </div>
        </div>
      ))}

      {!showForm && !editing && (
        <button onClick={() => setShowForm(true)} className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-shadow">
          + Add New Address
        </button>
      )}

      {(showForm || editing) && (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
          <h3 className="font-bold text-lg mb-4 text-gray-900">{editing ? "Edit Address" : "Add New Address"}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {["label","first_name","last_name","country","house_number","address","city","town","postcode"].map(k => (
              <input
                key={k} 
                type="text" 
                placeholder={k.replace(/_/g," ").charAt(0).toUpperCase() + k.replace(/_/g," ").slice(1)} 
                className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={(form as any)[k] || ""} 
                onChange={e => setForm({...form,[k]:e.target.value})}
              />
            ))}
          </div>
          <div className="flex gap-3 mt-5">
            <button onClick={editing ? handleSave : handleAdd} className={`flex-1 ${editing ? "bg-blue-600 hover:bg-blue-700" : "bg-green-600 hover:bg-green-700"} text-white font-semibold py-2 rounded-lg transition-colors`}>
              {editing ? "Save" : "Add"}
            </button>
            <button onClick={() => { setEditing(null); setForm({}); setShowForm(false); }} className="flex-1 bg-gray-200 text-gray-800 font-semibold py-2 rounded-lg hover:bg-gray-300 transition-colors">
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

