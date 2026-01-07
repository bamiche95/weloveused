"use client";

import { useCart } from "@/app/context/CartContext";
import { useState, useEffect } from "react";
import { BASE_URL } from "@/app/config";
import { motion } from "framer-motion";
import { CheckCircle2, Circle, Plus } from "lucide-react";
import StripePaymentSection from "@/app/components/StripePaymentSection";
import { ToastContainer, toast } from 'react-toastify';

export default function CheckoutPage() {
  const { cart } = useCart();
  const [subTotal, setSubTotal] = useState(0);

  // Form fields
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [houseNumber, setHouseNumber] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [town, setTown] = useState("");
  const [postcode, setPostcode] = useState("");
  const [guestEmail, setGuestEmail] = useState("");

  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [orderId, setOrderId] = useState<number | null>(null);
  const [paymentStage, setPaymentStage] = useState("form");

  // Logged-in user states
  const [addresses, setAddresses] = useState<any[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState<number | null>(null);
  const [addingNewAddress, setAddingNewAddress] = useState(false);
  const [itemsTotal, setItemsTotal] = useState(0);
  const [shippingTotal, setShippingTotal] = useState(0);
  const [token, setToken] = useState<string | null>(null);
  const [addressesLoading, setAddressesLoading] = useState(true);

  useEffect(() => {
    setToken(localStorage.getItem("token"));
  }, []);

  // Fetch saved addresses for logged-in users
  useEffect(() => {
    if (!token) return;

    setAddressesLoading(true);

    fetch(`${BASE_URL}api/user/addresses`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => res.json())
      .then(data => {
        setAddresses(Array.isArray(data) ? data : []);
      })
      .finally(() => setAddressesLoading(false))
      .catch(console.error);
  }, [token]);

  // If logged-in user has NO addresses, show the add-new-address form
  useEffect(() => {
    if (!token) return;
    if (addressesLoading) return;

    if (addresses.length === 0) {
      setAddingNewAddress(true);
    } else {
      setAddingNewAddress(false);
    }
  }, [token, addresses, addressesLoading]);

  // Compute totals
  useEffect(() => {
    const _itemsTotal = cart.reduce(
      (acc, item) => acc + Number(item.price) * item.quantity,
      0
    );

    const itemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

    const rawShipping = cart.reduce(
      (acc, item) => acc + Number(item.postage || 0) * item.quantity,
      0
    );

    const _shippingTotal = itemCount > 1 ? rawShipping * 0.8 : rawShipping;

    setItemsTotal(_itemsTotal);
    setShippingTotal(_shippingTotal);
    setSubTotal(_itemsTotal + _shippingTotal);
  }, [cart]);

  const handleSaveAddress = async () => {
    if (!token) return;
    if (!firstName || !lastName || !address || !city || !postcode || !houseNumber) {
      toast.error("Please fill all required fields for new address");
      return;
    }

    const res = await fetch(`${BASE_URL}api/user/addresses`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({
        label: `${firstName} ${lastName} - ${address}`,
        country: "United Kingdom",
        house_number: houseNumber,
        address,
        city,
        town,
        postcode,
      }),
    });

    const data = await res.json();
    const savedAddress = data.address || data;

    if (res.ok) {
      setAddresses(prev => [...prev, savedAddress]);
      setSelectedAddressId(savedAddress.id);
      setAddingNewAddress(false);
      toast.success("Address saved successfully!");
    } else {
      toast.error(data.error || "Error saving address");
    }
  };

  const handleBeginPayment = async () => {
    let userId: number | null = null;
    let email: string | null = guestEmail || null;
    let shippingInfo;

    if (token) {
      const profileRes = await fetch(`${BASE_URL}api/user/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const profile = await profileRes.json();
      userId = profile.id;
      email = null;

      if (!selectedAddressId && !addingNewAddress) {
        toast.error("Please select a delivery address or add a new one.");
        return;
      }

      if (selectedAddressId) {
        shippingInfo = addresses.find(a => a.id === selectedAddressId);
        if (!shippingInfo) {
          toast.error("Selected address not found");
          return;
        }
      } else {
        if (!firstName || !lastName || !address || !city || !postcode || !houseNumber) {
          toast.error("Please fill all required fields for new address");
          return;
        }
        shippingInfo = {
          firstName,
          lastName,
          country: "United Kingdom",
          houseNumber,
          address,
          city,
          town,
          postcode,
        };
      }
    } else {
      if (!firstName || !lastName || !address || !city || !postcode || !houseNumber || !guestEmail) {
        toast.error("Please fill all required fields and provide an email for guest checkout");
        return;
      }
      shippingInfo = {
        firstName,
        lastName,
        country: "United Kingdom",
        houseNumber,
        address,
        city,
        town,
        postcode,
      };
    }

    const res = await fetch(`${BASE_URL}api/orders/create-intent`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        cart,
        totalAmount: subTotal,
        userId,
        guestEmail: email,
        shipping: shippingInfo,
        selectedAddressId: selectedAddressId,
        addingNewAddress: addingNewAddress,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      toast.error(data.error || "Error generating payment");
      return;
    }

    setClientSecret(data.clientSecret);
    setOrderId(data.orderId);
    setPaymentStage("payment");
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-3">Your Cart is Empty</h1>
          <p className="text-gray-600 mb-8">Add items to get started shopping with us.</p>
          <a href="/shop" className="inline-block px-8 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition font-semibold">
            Continue Shopping
          </a>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl lg:text-5xl font-bold text-gray-900 mb-12"
        >
          Checkout
        </motion.h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* LEFT SIDE — ADDRESS FORM */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Saved Addresses Section */}
            {token && !addingNewAddress && addresses.length > 0 && (
              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                <h2 className="text-xl font-bold text-gray-900 mb-5">Select Delivery Address</h2>
                <div className="space-y-3">
                  {addresses.map((addr) => (
                    <motion.button
                      key={`address-${addr.id}`}
                      whileHover={{ scale: 1.01 }}
                      onClick={() => setSelectedAddressId(addr.id)}
                      className="w-full text-left p-4 border-2 rounded-lg transition-all duration-200"
                      style={{
                        borderColor: selectedAddressId === addr.id ? '#2563eb' : '#e5e7eb',
                        backgroundColor: selectedAddressId === addr.id ? '#f0f4ff' : '#ffffff'
                      }}
                    >
                      <div className="flex items-start gap-3">
                        {selectedAddressId === addr.id ? (
                          <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                        ) : (
                          <Circle className="w-5 h-5 text-gray-300 flex-shrink-0 mt-0.5" />
                        )}
                        <div className="flex-1">
                          <p className="font-semibold text-gray-900">{addr.label}</p>
                          <p className="text-sm text-gray-600 mt-1">
                            {addr.house_number}, {addr.address}, {addr.city}, {addr.town}, {addr.postcode}
                          </p>
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </div>

                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => setAddingNewAddress(true)}
                  className="w-full mt-4 px-4 py-3 border-2 border-dashed border-gray-300 text-gray-700 rounded-lg hover:border-gray-400 transition font-semibold flex items-center justify-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Add New Address
                </motion.button>
              </div>
            )}

            {/* Address Form */}
            {((!token) || addingNewAddress) && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={`bg-white p-8 rounded-2xl border border-gray-200 shadow-sm space-y-5 ${paymentStage === "payment" ? "opacity-50 pointer-events-none" : ""}`}
              >
                <h2 className="text-xl font-bold text-gray-900">
                  {token && addingNewAddress ? "Add New Address" : "Shipping Information"}
                </h2>

                {/* Name Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">First Name</label>
                    <input
                      type="text"
                      placeholder="John"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Last Name</label>
                    <input
                      type="text"
                      placeholder="Doe"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition"
                    />
                  </div>
                </div>

                {/* Email for Guests */}
                {!token && (
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                    <input
                      type="email"
                      placeholder="john@example.com"
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value.replace(/\s/g, ''))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition"
                    />
                  </div>
                )}

                {/* Country */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Country</label>
                  <input
                    type="text"
                    value="United Kingdom"
                    disabled
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-100 text-gray-600 cursor-not-allowed font-medium"
                  />
                </div>

                {/* House & Street */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">House Number</label>
                    <input
                      type="text"
                      placeholder="123"
                      value={houseNumber}
                      onChange={(e) => setHouseNumber(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Street Address</label>
                    <input
                      type="text"
                      placeholder="Main Street"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition"
                    />
                  </div>
                </div>

                {/* City & Town */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">City / Region</label>
                    <input
                      type="text"
                      placeholder="Birmingham"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Town</label>
                    <input
                      type="text"
                      placeholder="West Midlands"
                      value={town}
                      onChange={(e) => setTown(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition"
                    />
                  </div>
                </div>

                {/* Postcode */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Postcode</label>
                  <input
                    type="text"
                    placeholder="B1 1AA"
                    value={postcode}
                    onChange={(e) => setPostcode(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition"
                    required
                  />
                </div>

                {/* Save Address Button */}
                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={handleSaveAddress}
                  disabled={paymentStage === "payment"}
                  className="w-full mt-6 bg-gray-900 text-white px-4 py-3 rounded-lg hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition font-semibold"
                >
                  Save Address
                </motion.button>
              </motion.div>
            )}
          </motion.div>

          {/* RIGHT SIDE — ORDER SUMMARY & PAYMENT */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-6 lg:p-8 rounded-2xl border border-gray-200 shadow-sm h-fit sticky top-8"
          >
            <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>

            {/* Cart Items */}
            <div className="space-y-4 mb-6 pb-6 border-b border-gray-200 max-h-96 overflow-y-auto">
              {cart.map((item) => (
                <motion.div
                  key={`cart-item-${item.productId}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    {item.mediaUrl && (
                      <img
                        src={item.mediaUrl.startsWith("http") ? item.mediaUrl : `${BASE_URL}${item.mediaUrl}`}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-lg flex-shrink-0 border border-gray-200"
                      />
                    )}
                    <div className="min-w-0">
                      <p className="font-semibold text-sm text-gray-900 line-clamp-2">{item.name}</p>
                      <p className="text-xs text-gray-500 mt-1">Qty: {item.quantity}</p>
                      <p className="text-xs text-gray-500">
                        Postage: £{Number(item.postage || 0).toFixed(2)}
                      </p>
                    </div>
                  </div>
                  <p className="font-bold text-sm text-gray-900 flex-shrink-0">
                    £{(Number(item.price) * item.quantity).toFixed(2)}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Pricing Summary */}
            <div className="space-y-3 mb-6 pb-6 border-b border-gray-200">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Subtotal</span>
                <span className="font-medium">£{itemsTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Shipping</span>
                <span className="font-medium">£{shippingTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Total */}
            <div className="flex justify-between items-center mb-8">
              <span className="font-semibold text-gray-900">Total</span>
              <span className="text-3xl font-bold text-gray-900">£{subTotal.toFixed(2)}</span>
            </div>

            {/* Action Buttons */}
            {paymentStage === "form" && (
              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={handleBeginPayment}
                className="w-full text-white py-3 rounded-lg font-semibold transition"
                style={{ backgroundColor: '#d8552dff' }}
              >
                Proceed to Payment
              </motion.button>
            )}

            {paymentStage === "payment" && clientSecret && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <h3 className="font-semibold text-gray-900">Payment Details</h3>
                <p className="text-xs text-gray-600">Secure payment powered by Stripe</p>
                <StripePaymentSection clientSecret={clientSecret} amount={subTotal} />
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}