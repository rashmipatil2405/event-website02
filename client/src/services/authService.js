import axios from 'axios';

const API_URL = 'http://localhost:5000';

export const signup = async (userData) => {
    return await axios.post(API_URL + '/api/auth/signup', userData);
};

// New sendOtp function calls /sendOtp route
export const sendOtp = async (email) => {
    return await axios.post(API_URL + '/api/auth/sendOtp', { email });
};

// New signin function calls /signin route with email and otp
export const signin = async (email, otp) => {
    return await axios.post(API_URL + '/api/auth/signin', { email, otp });
};

// Remove verifyOtp function as signin now verifies OTP
