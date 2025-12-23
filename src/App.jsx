import React, { useState, createContext, useContext, useEffect } from 'react';
import { PenSquare, Home, Search, Edit2, Trash2, X, BookOpen } from 'lucide-react';
import './App.css';

// Blog Context for state management
const BlogContext = createContext();

const useBlog = () => {
  const context = useContext(BlogContext);
  if (!context) {
    throw new Error('useBlog must be used within BlogProvider');
  }
  return context;
};

const BlogProvider = ({ children }) => {
  const [posts, setPosts] = useState(() => {
    const savedPosts = localStorage.getItem('blogPosts');
    return savedPosts ? JSON.parse(savedPosts) : [];
  });

  useEffect(() => {
    localStorage.setItem('blogPosts', JSON.stringify(posts));
  }, [posts]);

  const addPost = (post) => {
    const newPost = {
      ...post,
      id: Date.now(),
      createdAt: new Date().toISOString()
    };
    setPosts([newPost, ...posts]);
  };

  const updatePost = (id, updatedPost) => {
    setPosts(posts.map(post => post.id === id ? { ...post, ...updatedPost } : post));
  };

  const deletePost = (id) => {
    setPosts(posts.filter(post => post.id !== id));
  };

  return (
    <BlogContext.Provider value={{ posts, addPost, updatePost, deletePost }}>
      {children}
    </BlogContext.Provider>
  );
};

// Navigation Component
const Navigation = ({ currentPage, setCurrentPage }) => {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-brand">
          <BookOpen className="nav-icon" />
          <h1 className="nav-title">MyBlog</h1>
        </div>
        <div className="nav-links">
          <button
            onClick={() => setCurrentPage('home')}
            className={`nav-button ${currentPage === 'home' ? 'active' : ''}`}
          >
            <Home className="button-icon" />
            <span>Home</span>
          </button>
          <button
            onClick={() => setCurrentPage('create')}
            className={`nav-button ${currentPage === 'create' ? 'active' : ''}`}
          >
            <PenSquare className="button-icon" />
            <span>Create Post</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

// Blog Creation/Edit Form Component
const BlogForm = ({ setCurrentPage, editingPost = null, setEditingPost = null }) => {
  const { addPost, updatePost } = useBlog();
  const [formData, setFormData] = useState({
    title: editingPost?.title || '',
    content: editingPost?.content || '',
    author: editingPost?.author || ''
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.content.trim()) newErrors.content = 'Content is required';
    if (!formData.author.trim()) newErrors.author = 'Author name is required';
    return newErrors;
  };

  const handleSubmit = () => {
    const newErrors = validate();
    
    if (Object.keys(newErrors).length === 0) {
      if (editingPost) {
        updatePost(editingPost.id, formData);
        setEditingPost(null);
      } else {
        addPost(formData);
      }
      setFormData({ title: '', content: '', author: '' });
      setCurrentPage('home');
    } else {
      setErrors(newErrors);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <div className="form-container">
      <div className="form-card">
        <h2 className="form-title">
          {editingPost ? 'Edit Blog Post' : 'Create New Blog Post'}
        </h2>
        <div className="form-fields">
          <div className="form-group">
            <label className="form-label">Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className={`form-input ${errors.title ? 'error' : ''}`}
              placeholder="Enter your blog title..."
            />
            {errors.title && <p className="error-message">{errors.title}</p>}
          </div>

          <div className="form-group">
            <label className="form-label">Author</label>
            <input
              type="text"
              name="author"
              value={formData.author}
              onChange={handleChange}
              className={`form-input ${errors.author ? 'error' : ''}`}
              placeholder="Your name..."
            />
            {errors.author && <p className="error-message">{errors.author}</p>}
          </div>

          <div className="form-group">
            <label className="form-label">Content</label>
            <textarea
              name="content"
              value={formData.content}
              onChange={handleChange}
              rows="10"
              className={`form-textarea ${errors.content ? 'error' : ''}`}
              placeholder="Write your blog content here..."
            />
            {errors.content && <p className="error-message">{errors.content}</p>}
          </div>

          <div className="form-actions">
            <button onClick={handleSubmit} className="btn-primary">
              {editingPost ? 'Update Post' : 'Publish Post'}
            </button>
            <button
              onClick={() => {
                setCurrentPage('home');
                if (setEditingPost) setEditingPost(null);
              }}
              className="btn-secondary"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Blog Post Card Component
const BlogCard = ({ post, onViewDetails, onEdit, onDelete }) => {
  const snippet = post.content.length > 100 
    ? post.content.substring(0, 100) + '...' 
    : post.content;

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="blog-card">
      <div className="card-header">
        <h3 className="card-title" onClick={onViewDetails}>
          {post.title}
        </h3>
        <div className="card-actions">
          <button onClick={onEdit} className="action-btn edit-btn" title="Edit post">
            <Edit2 className="action-icon" />
          </button>
          <button onClick={onDelete} className="action-btn delete-btn" title="Delete post">
            <Trash2 className="action-icon" />
          </button>
        </div>
      </div>
      
      <div className="card-meta">
        <span className="author">By {post.author}</span>
        <span className="separator">•</span>
        <span className="date">{formatDate(post.createdAt)}</span>
      </div>
      
      <p className="card-content" onClick={onViewDetails}>
        {snippet}
      </p>
      
      <button onClick={onViewDetails} className="read-more">
        Read More →
      </button>
    </div>
  );
};

// Blog Detail Modal Component
const BlogDetailModal = ({ post, onClose, onEdit }) => {
  if (!post) return null;

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-header-content">
            <h2 className="modal-title">{post.title}</h2>
            <div className="modal-meta">
              <span className="modal-author">By {post.author}</span>
              <span className="separator">•</span>
              <span className="modal-date">{formatDate(post.createdAt)}</span>
            </div>
          </div>
          <button onClick={onClose} className="close-btn">
            <X className="close-icon" />
          </button>
        </div>
        
        <div className="modal-body">
          <p className="modal-text">{post.content}</p>
          
          <div className="modal-actions">
            <button
              onClick={() => {
                onEdit();
                onClose();
              }}
              className="btn-primary"
            >
              <Edit2 className="button-icon" />
              <span>Edit Post</span>
            </button>
            <button onClick={onClose} className="btn-secondary">
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Main Blog Page Component
const BlogList = ({ setCurrentPage, setEditingPost }) => {
  const { posts, deletePost } = useBlog();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPost, setSelectedPost] = useState(null);

  const filteredPosts = posts.filter(post =>
    post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    post.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
    post.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      deletePost(id);
    }
  };

  const handleEdit = (post) => {
    setEditingPost(post);
    setCurrentPage('create');
  };

  return (
    <div className="blog-list-container">
      <div className="search-section">
        <h2 className="page-title">All Blog Posts</h2>
        
        <div className="search-wrapper">
          <Search className="search-icon" />
          <input
            type="text"
            placeholder="Search by title, author, or content..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
      </div>

      {filteredPosts.length === 0 ? (
        <div className="empty-state">
          <BookOpen className="empty-icon" />
          <h3 className="empty-title">
            {searchTerm ? 'No posts found' : 'No blog posts yet'}
          </h3>
          <p className="empty-description">
            {searchTerm 
              ? 'Try a different search term' 
              : 'Start by creating your first blog post!'}
          </p>
          {!searchTerm && (
            <button onClick={() => setCurrentPage('create')} className="btn-primary">
              Create Your First Post
            </button>
          )}
        </div>
      ) : (
        <div className="blog-grid">
          {filteredPosts.map(post => (
            <BlogCard
              key={post.id}
              post={post}
              onViewDetails={() => setSelectedPost(post)}
              onEdit={() => handleEdit(post)}
              onDelete={() => handleDelete(post.id)}
            />
          ))}
        </div>
      )}

      {selectedPost && (
        <BlogDetailModal
          post={selectedPost}
          onClose={() => setSelectedPost(null)}
          onEdit={() => handleEdit(selectedPost)}
        />
      )}
    </div>
  );
};

// Main App Component
function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [editingPost, setEditingPost] = useState(null);

  return (
    <BlogProvider>
      <div className="app">
        <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />
        
        {currentPage === 'home' ? (
          <BlogList setCurrentPage={setCurrentPage} setEditingPost={setEditingPost} />
        ) : (
          <BlogForm 
            setCurrentPage={setCurrentPage} 
            editingPost={editingPost}
            setEditingPost={setEditingPost}
          />
        )}
      </div>
    </BlogProvider>
  );
}

export default App;