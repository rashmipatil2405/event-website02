import axios from 'axios';

const API_URL = 'http://localhost:5000';

export const signup = async (userData) => {
    return await axios.post(API_URL + '/api/auth/signup', userData);
};

export const signin = async (userData) => {
    return await axios.post(API_URL + '/api/auth/signin', userData);
};

// Updated sendOtp to call signin route with email and password (password can be empty or dummy)
export const sendOtp = async (email) => {
    // Assuming password is not required or can be empty string for OTP send
    return await axios.post(API_URL + '/api/auth/signin', { email, password: '' });
};

// Updated verifyOtp to call /verifyOtp route with /api/auth prefix
export const verifyOtp = async (email, otp) => {
    return await axios.post(API_URL + '/api/auth/verifyOtp', { email, otp });
};
