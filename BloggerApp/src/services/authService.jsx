
import axios from 'axios';

const BASE_URL = 'http://localhost:5000/api/auth';

export const login = async (data) => {
  try {
    const res = await axios.post(`${BASE_URL}/login`, data);
    return res.data; 
  } catch (err) {
    console.error('Login error:', err);
    throw err.response?.data || { message: 'Login failed' };
  }
};

export const registerUser = async (data) => {
  try {
    const res = await axios.post(`${BASE_URL}/register`, data);
    return res.data;
  } catch (err) {
    console.error('Register error:', err);
    throw err.response?.data || { message: 'Registration failed' };
  }
};
