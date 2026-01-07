'use client';
import { useState, useEffect } from "react";
import { BASE_URL } from "../config";
import { ToastContainer, toast } from "react-toastify";
import { Mail, Lock, CheckCircle, ArrowRight } from "lucide-react";

export default function SetPasswordPage() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [step, setStep] = useState<"request" | "verify" | "setPassword">("request");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Prefill email from query param
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const emailParam = params.get("email");
    if (emailParam) {
      setEmail(emailParam);
    }
  }, []);

  const requestOtp = async () => {
    if (!email) return toast.error("No email provided");
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${BASE_URL}api/user/request-otp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      if (res.ok) {
        setStep("verify");
        toast.success("OTP sent successfully!");
      } else {
        toast.error(data.message || "Failed to send OTP");
      }
      setMessage(data.message);
    } catch (err) {
      console.error(err);
      toast.error("Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  const verifyOtp = async () => {
    if (!otp) return toast.error("Enter OTP");
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${BASE_URL}api/user/verify-otp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ otp }),
      });
      const data = await res.json();
      if (res.ok) {
        setStep("setPassword");
        toast.success("OTP verified!");
      } else {
        toast.error(data.error || "Failed to verify OTP");
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to verify OTP");
    } finally {
      setLoading(false);
    }
  };

  const setPassword = async () => {
    if (!newPassword) return toast.error("Enter new password");
    if (!otp) return toast.error("OTP missing");
    setLoading(true);

    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${BASE_URL}api/user/set-password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ otp, newPassword }),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success("Password updated successfully!");
        setTimeout(() => {
          window.location.href = "/profile";
        }, 1500);
      } else {
        toast.error(data.error || "Failed to set password");
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to set password");
    } finally {
      setLoading(false);
    }
  };

  const getStepNumber = () => {
    switch(step) {
      case "request": return 1;
      case "verify": return 2;
      case "setPassword": return 3;
      default: return 1;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-block p-3 bg-blue-100 rounded-full mb-4">
            <Lock className="text-blue-600" size={32} />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Secure Your Account</h2>
          <p className="text-gray-600">Complete the steps to set your password</p>
        </div>

        {/* Progress Steps */}
        <div className="flex justify-between mb-8">
          {[1, 2, 3].map((stepNum) => (
            <div key={stepNum} className="flex flex-col items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${
                stepNum < getStepNumber() ? 'bg-green-500 text-white' :
                stepNum === getStepNumber() ? 'bg-blue-600 text-white' :
                'bg-gray-300 text-gray-600'
              }`}>
                {stepNum < getStepNumber() ? <CheckCircle size={20} /> : stepNum}
              </div>
              <div className="text-xs text-gray-600 mt-2 font-medium">
                {stepNum === 1 ? 'Send OTP' : stepNum === 2 ? 'Verify' : 'Set Password'}
              </div>
            </div>
          ))}
        </div>

        {/* Form Card */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200 space-y-6">
          
          {step === "request" && (
            <>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3.5 text-gray-400" size={20} />
                  <input
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    disabled
                    className="w-full border border-gray-300 pl-10 pr-4 py-3 rounded-lg bg-gray-100 cursor-not-allowed focus:outline-none text-gray-600 font-medium"
                  />
                </div>
              </div>
              <p className="text-sm text-gray-600 bg-blue-50 border border-blue-200 rounded-lg p-3">
                An OTP will be sent to your email address for verification.
              </p>
              <button
                onClick={requestOtp}
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
              >
                {loading ? 'Sending...' : 'Send OTP'}
                {!loading && <ArrowRight size={18} />}
              </button>
            </>
          )}

          {step === "verify" && (
            <>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">Verification Code</label>
                <p className="text-sm text-gray-600">{message}</p>
                <input
                  type="text"
                  placeholder="Enter 6-digit OTP"
                  value={otp}
                  onChange={e => setOtp(e.target.value.replace(/\D/g, '').replace(/\s/g, '').slice(0, 6))}
                  maxLength={6}
                  className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-center text-2xl tracking-widest font-semibold"
                />
              </div>
              <p className="text-sm text-gray-600 bg-amber-50 border border-amber-200 rounded-lg p-3">
                Check your email for the OTP. It may take a few moments to arrive.
              </p>
              <button
                onClick={verifyOtp}
                disabled={loading || !otp}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
              >
                {loading ? 'Verifying...' : 'Verify OTP'}
                {!loading && <ArrowRight size={18} />}
              </button>
            </>
          )}

          {step === "setPassword" && (
            <>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">New Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3.5 text-gray-400" size={20} />
                  <input
                    type="password"
                    placeholder="Enter a strong password"
                    value={newPassword}
                    onChange={e => setNewPassword(e.target.value.replace(/\s/g, ''))}
                    className="w-full border border-gray-300 pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
              </div>
              <p className="text-sm text-gray-600 bg-green-50 border border-green-200 rounded-lg p-3">
                Use a strong password with at least 8 characters, including letters, numbers, and symbols.
              </p>
              <button
                onClick={setPassword}
                disabled={loading || !newPassword}
                className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
              >
                {loading ? 'Setting Password...' : 'Set Password'}
                {!loading && <CheckCircle size={18} />}
              </button>
            </>
          )}
        </div>

        {/* Footer Text */}
        <p className="text-center text-sm text-gray-500 mt-6">
          Your password is secure and encrypted. We never share it.
        </p>
      </div>
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}