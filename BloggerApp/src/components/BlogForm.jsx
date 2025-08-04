import React, { useState } from "react";
import { Form, Button, Card, Container, Alert } from "react-bootstrap";
import { createBlog } from "../services/blogService"; // ✅ Correct path
import { useNavigate } from "react-router-dom";

const BlogForm = () => {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const blogData = { title, content };
      await createBlog(blogData);
      setSuccess("Blog created successfully!");
      setTitle("");
      setContent("");

      setTimeout(() => navigate("/blogs"), 1500); // Navigate after short delay
    } catch (err) {
      setError("Failed to create blog. Try again.");
      console.error("Create Blog Error:", err);
    }
  };

  return (
    <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: "80vh" }}>
      <Card style={{ width: "100%", maxWidth: "600px" }} className="p-4 shadow-sm">
        <h3 className="mb-4 text-center">Create a New Blog</h3>

        {error && <Alert variant="danger">{error}</Alert>}
        {success && <Alert variant="success">{success}</Alert>}

        <Form onSubmit={handleSubmit}>
          <Form.Group controlId="title" className="mb-3">
            <Form.Label>Blog Title</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter blog title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group controlId="content" className="mb-4">
            <Form.Label>Content</Form.Label>
            <Form.Control
              as="textarea"
              rows={6}
              placeholder="Write your blog content..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
            />
          </Form.Group>

          <Button variant="primary" type="submit" className="w-100">
            Post Blog
          </Button>
        </Form>
      </Card>
    </Container>
  );
};

export default BlogForm;
