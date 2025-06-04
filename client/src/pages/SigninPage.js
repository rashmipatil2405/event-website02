import React, { useState } from "react";
import { sendOtp, verifyOtp } from '../services/authService';

const SignIn = () => {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false); // Track API calls

  const handleSendOtp = async () => {
    setLoading(true);
    try {
      const response = await sendOtp(email.trim());
      alert(response.data.message || "OTP sent to your email!");
      setStep(2);
    } catch (error) {
      console.error("Error sending OTP:", error);
      alert(error.response?.data?.message || "Error sending OTP. Please try again.");
    }
    setLoading(false);
  };

  const handleVerifyOtp = async () => {
    setLoading(true);
    try {
      const response = await verifyOtp(email.trim(), otp.trim());
      alert(response.data.message || "Login successful!");
    } catch (error) {
      console.error("Error verifying OTP:", error);
      alert(error.response?.data?.message || "Error verifying OTP. Please try again.");
    }
    setLoading(false);
  };

  return (
    <div>
      {step === 1 ? (
        <div>
          <input type="email" placeholder="Enter email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <button onClick={handleSendOtp} disabled={loading}>{loading ? "Sending..." : "Send OTP"}</button>
        </div>
      ) : (
        <div>
          <input type="text" placeholder="Enter OTP" value={otp} onChange={(e) => setOtp(e.target.value)} />
          <button onClick={handleVerifyOtp} disabled={loading}>{loading ? "Verifying..." : "Verify OTP"}</button>
        </div>
      )}
    </div>
  );
};

export default SignIn;
