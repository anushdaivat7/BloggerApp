import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import Navbar from './components/Navbar';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Dashboard from './pages/Dashboard';
import UserBlogs from './pages/UserBlogs';
import BlogForm from './components/BlogForm';
import BlogList from './components/BlogList';

const App = () => {
  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/my-blogs" element={<UserBlogs />} />
          <Route path="/create-blog" element={<BlogForm />} />
          <Route path="/all-blogs" element={<BlogList />} />
          <Route path="*" element={<h3>404 Not Found</h3>} />
        </Routes>
      </div>
    </>
  );
};

export default App;
