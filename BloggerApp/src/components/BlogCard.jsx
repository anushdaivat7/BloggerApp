
import React from 'react';
import { Card, Button } from 'react-bootstrap';

const BlogCard = ({ blog, onDelete, onEdit, isOwner }) => {
  return (
    <Card className="mb-3">
      <Card.Body>
        <Card.Title>{blog.title}</Card.Title>
        <Card.Subtitle className="mb-2 text-muted">
          By {blog.author?.name || blog.user?.name || 'Unknown'}
        </Card.Subtitle>
        <Card.Text>{blog.content}</Card.Text>
        {isOwner && (
          <>
            <Button variant="warning" onClick={() => onEdit(blog)} className="me-2">
              Edit
            </Button>
            <Button variant="danger" onClick={() => onDelete(blog._id)}>
              Delete
            </Button>
          </>
        )}
      </Card.Body>
    </Card>
  );
};

export default BlogCard;