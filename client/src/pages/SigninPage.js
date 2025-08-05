import React, { useState } from "react";
import { sendOtp, signin } from '../services/authService';

const SignIn = () => {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false); // Track API calls

  const handleSendOtp = async () => {
    setLoading(true);
    try {
      const response = await sendOtp(email.trim());
      console.log("sendOtp response:", response);
      alert(response.data.message || "OTP sent to your email!");
      setStep(2);
    } catch (error) {
      console.error("Error sending OTP:", error);
      alert(error.response?.data?.message || "Error sending OTP. Please try again.");
    }
    setLoading(false);
  };

  const handleSignin = async () => {
    setLoading(true);
    try {
      const response = await signin(email.trim(), otp.trim());
      alert(response.data.message || "Login successful!");
    } catch (error) {
      console.error("Error signing in:", error);
      alert(error.response?.data?.message || "Error signing in. Please try again.");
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
          <button onClick={handleSignin} disabled={loading}>{loading ? "Signing in..." : "Sign In"}</button>
        </div>
      )}
    </div>
  );
};

export default SignIn;
