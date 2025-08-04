import { useEffect, useState } from 'react';
import { getAllBlogs } from '../services/blogService';

const BlogList = () => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await getAllBlogs();
        console.log('API response data:', res.data);

        setBlogs(res.data);

      ;

      } catch (error) {
        console.error('Error fetching blogs:', error);
      }
    };

    fetchBlogs();
  }, []);

  if (!Array.isArray(blogs)) {
    return <p>Loading or invalid data...</p>;
  }

  return (
    <div>
      <h2>All Blogs</h2>
      {blogs.length === 0 ? (
        <p>No blogs found.</p>
      ) : (
        blogs.map((blog) => (
          <div key={blog._id}>
            <h5>{blog.title}</h5>
            <p>{blog.content}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default BlogList;
