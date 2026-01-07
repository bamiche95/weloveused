'use client';
import { useState } from "react";
import { BASE_URL } from "../config";
import { Mail, Lock, CheckCircle, ArrowRight, AlertCircle } from "lucide-react";
import Link from "next/link";

export default function ForgotPasswordReset() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [step, setStep] = useState<"request" | "verify" | "setPassword">("request");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Request OTP
  const handleRequestOtp = async () => {
    if (!email.trim()) {
      setError("Please enter your email address");
      return;
    }
    setError("");
    setLoading(true);

    try {
      const res = await fetch(`${BASE_URL}api/user/request-otp-unauthed`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();

      if (res.ok) {
        setStep("verify");
        setMessage(data.message);
      } else {
        setError(data.error || "Failed to send OTP");
      }
    } catch (err) {
      console.error(err);
      setError("Failed to send OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Verify OTP
  const handleVerifyOtp = async () => {
    if (!otp.trim()) {
      setError("Please enter the OTP");
      return;
    }
    setError("");
    setLoading(true);

    try {
      setStep("setPassword");
    } catch (err) {
      console.error(err);
      setError("Failed to verify OTP");
    } finally {
      setLoading(false);
    }
  };

  // Set new password
  const handleSetPassword = async () => {
    if (!newPassword.trim()) {
      setError("Please enter a new password");
      return;
    }
    if (!otp.trim()) {
      setError("OTP is missing");
      return;
    }
    setError("");
    setLoading(true);

    try {
      const res = await fetch(`${BASE_URL}api/user/set-password-unauthed`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp, newPassword }),
      });

      const data = await res.json();
      if (res.ok) {
        setError("");
        setTimeout(() => {
          window.location.href = "/login";
        }, 1500);
      } else {
        setError(data.error || "Failed to reset password");
      }
    } catch (err) {
      console.error(err);
      setError("Failed to reset password. Please try again.");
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
          <div className="inline-block p-3 bg-orange-100 rounded-full mb-4">
            <Lock className="text-orange-600" size={32} />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Reset Password</h2>
          <p className="text-gray-600">Recover access to your account</p>
        </div>

        {/* Progress Steps */}
        <div className="flex justify-between mb-8">
          {[1, 2, 3].map((stepNum) => (
            <div key={stepNum} className="flex flex-col items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${
                stepNum < getStepNumber() ? 'bg-green-500 text-white' :
                stepNum === getStepNumber() ? 'bg-orange-600 text-white' :
                'bg-gray-300 text-gray-600'
              }`}>
                {stepNum < getStepNumber() ? <CheckCircle size={20} /> : stepNum}
              </div>
              <div className="text-xs text-gray-600 mt-2 font-medium">
                {stepNum === 1 ? 'Email' : stepNum === 2 ? 'Verify' : 'Password'}
              </div>
            </div>
          ))}
        </div>

        {/* Form Card */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200 space-y-6">
          
          {/* Error Alert */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
              <AlertCircle className="text-red-600 flex-shrink-0 mt-0.5" size={20} />
              <p className="text-red-800 text-sm font-medium">{error}</p>
            </div>
          )}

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
                    onChange={e => setEmail(e.target.value.replace(/\s/g, ''))}
                    disabled={loading}
                    className="w-full border border-gray-300 pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed transition"
                  />
                </div>
              </div>
              <p className="text-sm text-gray-600 bg-blue-50 border border-blue-200 rounded-lg p-3">
                Enter the email address associated with your account. We'll send you a verification code.
              </p>
              <button
                onClick={handleRequestOtp}
                disabled={loading}
                className="w-full bg-orange-600 hover:bg-orange-700 disabled:bg-gray-400 text-white py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
              >
                {loading ? 'Sending OTP...' : 'Send OTP'}
                {!loading && <ArrowRight size={18} />}
              </button>
              <div className="text-center text-sm">
                <p className="text-gray-600">Remember your password? <Link href="/login" className="text-orange-600 font-semibold hover:underline">Sign in</Link></p>
              </div>
            </>
          )}

          {step === "verify" && (
            <>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">Verification Code</label>
                <p className="text-sm text-gray-600 bg-blue-50 border border-blue-200 rounded p-2">{message}</p>
                <input
                  type="text"
                  placeholder="Enter 6-digit code"
                  value={otp}
                  onChange={e => setOtp(e.target.value.replace(/\D/g, '').replace(/\s/g, '').slice(0, 6))}
                  maxLength={6}
                  className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-center text-2xl tracking-widest font-semibold"
                />
              </div>
              <p className="text-sm text-gray-600 bg-amber-50 border border-amber-200 rounded-lg p-3">
                Check your email for the verification code. It may take a few moments to arrive.
              </p>
              <button
                onClick={handleVerifyOtp}
                disabled={loading || !otp}
                className="w-full bg-orange-600 hover:bg-orange-700 disabled:bg-gray-400 text-white py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
              >
                {loading ? 'Verifying...' : 'Verify Code'}
                {!loading && <ArrowRight size={18} />}
              </button>
              <p className="text-xs text-gray-500 text-center">
                Didn't receive the code? Check your spam folder.
              </p>
            </>
          )}

          {step === "setPassword" && (
            <>
              <div className="space-y-3">
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700">New Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3.5 text-gray-400" size={20} />
                    <input
                      type="password"
                      placeholder="Enter a strong password"
                      value={newPassword}
                      onChange={e => setNewPassword(e.target.value)}
                      className="w-full border border-gray-300 pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700">Verification Code</label>
                  <input
                    type="text"
                    placeholder="6-digit OTP"
                    value={otp}
                    onChange={e => setOtp(e.target.value.replace(/\D/g, '').replace(/\s/g, '').slice(0, 6))}
                    maxLength={6}
                    className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-center tracking-widest font-semibold"
                  />
                </div>
              </div>
              <p className="text-sm text-gray-600 bg-green-50 border border-green-200 rounded-lg p-3">
                Create a strong password with at least 8 characters, including letters, numbers, and symbols.
              </p>
              <button
                onClick={handleSetPassword}
                disabled={loading || !newPassword || !otp}
                className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
              >
                {loading ? 'Resetting Password...' : 'Reset Password'}
                {!loading && <CheckCircle size={18} />}
              </button>
            </>
          )}
        </div>

        {/* Footer Text */}
        <p className="text-center text-xs text-gray-500 mt-6">
          Your password is secure and encrypted. We never share your personal information.
        </p>
      </div>
    </div>
  );
}