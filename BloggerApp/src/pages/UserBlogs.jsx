import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { getUserBlogs } from '../services/blogService';

const UserBlogs = () => {
  const { user } = useAuth();
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    const fetchUserBlogs = async () => {
      const res = await getUserBlogs(user.email, user.token);
      setBlogs(res.data);
    };
    if (user) fetchUserBlogs();
  }, [user]);

  return (
    <div>
      <h2>My Blogs</h2>
      {blogs.map((b) => (
        <div key={b._id}>
          <h5>{b.title}</h5>
          <p>{b.content}</p>
        </div>
      ))}
    </div>
  );
};

export default UserBlogs;
