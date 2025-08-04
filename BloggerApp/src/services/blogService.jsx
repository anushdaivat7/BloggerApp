import axios from 'axios';

const BASE_URL = 'http://localhost:5000/api/blogs';

export const getAllBlogs = async () => axios.get(BASE_URL);

export const createBlog = async (data, token) =>
  axios.post(`${BASE_URL}/create`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const updateBlog = async (id, data, token) =>
  axios.put(`${BASE_URL}/${id}`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const deleteBlog = async (id, token) =>
  axios.delete(`${BASE_URL}/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const getUserBlogs = async (email, token) =>
  axios.get(`${BASE_URL}/user/${email}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
