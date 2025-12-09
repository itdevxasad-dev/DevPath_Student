import React, { useState, useEffect } from 'react';

const API_BASE_URL = 'http://localhost:3001/api';

export default function CourseManager() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    youtubeUrl: '',
    title: '',
    description: '',
    price: ''
  });
  const [message, setMessage] = useState({ type: '', text: '' });

  // Load courses on mount
  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/courses`);
      const data = await response.json();
      setCourses(data.data || []);
    } catch (error) {
      console.error('Failed to load courses:', error);
      setMessage({ type: 'error', text: 'Failed to load courses' });
    } finally {
      setLoading(false);
    }
  };

  const extractVideoId = (url) => {
    const youtubeRegex = /(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{11})/;
    const match = url.match(youtubeRegex);
    return match ? match[1] : null;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.description.trim() || !formData.youtubeUrl.trim()) {
      setMessage({ type: 'error', text: 'Please fill in all required fields' });
      return;
    }

    const videoId = extractVideoId(formData.youtubeUrl);
    if (!videoId) {
      setMessage({ type: 'error', text: 'Invalid YouTube URL' });
      return;
    }

    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/courses`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          videoId,
          price: formData.price ? parseFloat(formData.price) : 0
        })
      });

      const data = await response.json();

      if (data.success) {
        setMessage({ type: 'success', text: 'Course added successfully!' });
        setFormData({ youtubeUrl: '', title: '', description: '', price: '' });
        loadCourses();
      } else {
        setMessage({ type: 'error', text: data.message || 'Failed to add course' });
      }
    } catch (error) {
      console.error('Failed to add course:', error);
      setMessage({ type: 'error', text: 'Failed to add course' });
    } finally {
      setLoading(false);
    }
  };

  const deleteCourse = async (courseId) => {
    if (!window.confirm('Are you sure you want to delete this course?')) return;

    try {
      const response = await fetch(`${API_BASE_URL}/courses/${courseId}`, {
        method: 'DELETE'
      });

      const data = await response.json();

      if (data.success) {
        setMessage({ type: 'success', text: 'Course deleted successfully!' });
        loadCourses();
      } else {
        setMessage({ type: 'error', text: 'Failed to delete course' });
      }
    } catch (error) {
      console.error('Failed to delete course:', error);
      setMessage({ type: 'error', text: 'Failed to delete course' });
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1 style={{ 
        fontSize: '28px', 
        fontWeight: 'bold', 
        marginBottom: '20px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent'
      }}>
        🎥 Video Darslar Boshqarish
      </h1>

      {/* Message */}
      {message.text && (
        <div style={{
          padding: '12px 16px',
          marginBottom: '20px',
          borderRadius: '8px',
          backgroundColor: message.type === 'success' ? '#d4edda' : '#f8d7da',
          color: message.type === 'success' ? '#155724' : '#721c24',
          border: `1px solid ${message.type === 'success' ? '#c3e6cb' : '#f5c6cb'}`
        }}>
          {message.text}
        </div>
      )}

      {/* Add Course Form */}
      <div style={{
        backgroundColor: '#f8f9fa',
        padding: '20px',
        borderRadius: '12px',
        marginBottom: '30px',
        border: '1px solid #e0e0e0'
      }}>
        <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '16px' }}>
          Yangi kurs qo'shish
        </h2>

        <form onSubmit={handleSubmit}>
          {/* YouTube URL */}
          <div style={{ marginBottom: '16px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '6px', 
              fontWeight: '500',
              fontSize: '14px'
            }}>
              YouTube URL *
            </label>
            <input
              type="text"
              name="youtubeUrl"
              placeholder="https://www.youtube.com/watch?v=..."
              value={formData.youtubeUrl}
              onChange={handleInputChange}
              disabled={loading}
              style={{
                width: '100%',
                padding: '10px 12px',
                border: '1px solid #ddd',
                borderRadius: '6px',
                fontSize: '14px',
                fontFamily: 'inherit',
                boxSizing: 'border-box'
              }}
            />
          </div>

          {/* Title */}
          <div style={{ marginBottom: '16px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '6px', 
              fontWeight: '500',
              fontSize: '14px'
            }}>
              Kurs nomi *
            </label>
            <input
              type="text"
              name="title"
              placeholder="Masalan: React.js Asoslari"
              value={formData.title}
              onChange={handleInputChange}
              disabled={loading}
              style={{
                width: '100%',
                padding: '10px 12px',
                border: '1px solid #ddd',
                borderRadius: '6px',
                fontSize: '14px',
                fontFamily: 'inherit',
                boxSizing: 'border-box'
              }}
            />
          </div>

          {/* Description */}
          <div style={{ marginBottom: '16px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '6px', 
              fontWeight: '500',
              fontSize: '14px'
            }}>
              Tavsif *
            </label>
            <textarea
              name="description"
              placeholder="Kurs haqida qisqacha ma'lumot"
              value={formData.description}
              onChange={handleInputChange}
              disabled={loading}
              rows="4"
              style={{
                width: '100%',
                padding: '10px 12px',
                border: '1px solid #ddd',
                borderRadius: '6px',
                fontSize: '14px',
                fontFamily: 'inherit',
                boxSizing: 'border-box',
                resize: 'vertical'
              }}
            />
          </div>

          {/* Price */}
          <div style={{ marginBottom: '16px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '6px', 
              fontWeight: '500',
              fontSize: '14px'
            }}>
              Narxi (so'm)
            </label>
            <input
              type="number"
              name="price"
              placeholder="29999"
              value={formData.price}
              onChange={handleInputChange}
              disabled={loading}
              min="0"
              step="1000"
              style={{
                width: '100%',
                padding: '10px 12px',
                border: '1px solid #ddd',
                borderRadius: '6px',
                fontSize: '14px',
                fontFamily: 'inherit',
                boxSizing: 'border-box'
              }}
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            style={{
              backgroundColor: '#667eea',
              color: 'white',
              padding: '10px 20px',
              border: 'none',
              borderRadius: '6px',
              fontSize: '14px',
              fontWeight: '500',
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.6 : 1,
              width: '100%',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={(e) => !loading && (e.target.style.backgroundColor = '#5568d3')}
            onMouseOut={(e) => (e.target.style.backgroundColor = '#667eea')}
          >
            {loading ? 'Yuborilmoqda...' : 'Kurs qo\'shish'}
          </button>
        </form>
      </div>

      {/* Courses Grid */}
      <div>
        <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '16px' }}>
          Mavjud kurslar ({courses.length})
        </h2>

        {courses.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#999' }}>
            Hali kurslar qo'shilmagan
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '20px'
          }}>
            {courses.map(course => (
              <div
                key={course.id}
                style={{
                  backgroundColor: 'white',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                  transition: 'all 0.3s ease'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.boxShadow = '0 8px 16px rgba(0,0,0,0.15)';
                  e.currentTarget.style.transform = 'translateY(-4px)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                {/* Thumbnail */}
                {course.videoId && (
                  <div style={{
                    position: 'relative',
                    paddingBottom: '56.25%',
                    backgroundColor: '#000',
                    overflow: 'hidden'
                  }}>
                    <img
                      src={`https://img.youtube.com/vi/${course.videoId}/maxresdefault.jpg`}
                      alt={course.title}
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                      }}
                    />
                  </div>
                )}

                {/* Content */}
                <div style={{ padding: '16px' }}>
                  <h3 style={{ 
                    fontSize: '16px', 
                    fontWeight: 'bold', 
                    marginBottom: '8px',
                    maxHeight: '3.2em',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical'
                  }}>
                    {course.title}
                  </h3>

                  <p style={{
                    fontSize: '13px',
                    color: '#666',
                    marginBottom: '12px',
                    maxHeight: '3.9em',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    display: '-webkit-box',
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: 'vertical'
                  }}>
                    {course.description}
                  </p>

                  {/* Price */}
                  <div style={{
                    fontSize: '18px',
                    fontWeight: 'bold',
                    color: '#667eea',
                    marginBottom: '12px'
                  }}>
                    {course.price ? `${course.price.toLocaleString()} so'm` : 'Bepul'}
                  </div>

                  {/* Delete Button */}
                  <button
                    onClick={() => deleteCourse(course.id)}
                    style={{
                      width: '100%',
                      padding: '8px',
                      backgroundColor: '#ff6b6b',
                      color: 'white',
                      border: 'none',
                      borderRadius: '6px',
                      fontSize: '13px',
                      fontWeight: '500',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseOver={(e) => e.target.style.backgroundColor = '#ee5a52'}
                    onMouseOut={(e) => e.target.style.backgroundColor = '#ff6b6b'}
                  >
                    O'chirish
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
