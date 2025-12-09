import React, { useState, useEffect } from 'react';

const API_BASE_URL = 'http://localhost:3001/api';

export default function VideoCourses() {
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/courses`);
      const data = await response.json();
      if (data.success) {
        setCourses(data.data || []);
        if (data.data && data.data.length > 0) {
          setSelectedCourse(data.data[0]);
        }
      }
    } catch (error) {
      console.error('Failed to load courses:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '18px',
        color: '#666'
      }}>
        Kurslar yuklanmoqda...
      </div>
    );
  }

  if (!courses.length) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '18px',
        color: '#999'
      }}>
        Hali video kurslar qo'shilmagan
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5', padding: '20px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {selectedCourse && (
          <div style={{ marginBottom: '40px' }}>
            {/* Video Player */}
            <div style={{
              backgroundColor: '#000',
              borderRadius: '12px',
              overflow: 'hidden',
              marginBottom: '20px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
            }}>
              <div style={{
                position: 'relative',
                paddingBottom: '56.25%',
                height: 0,
                overflow: 'hidden'
              }}>
                <iframe
                  src={`https://www.youtube.com/embed/${selectedCourse.videoId}`}
                  title={selectedCourse.title}
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    border: 'none'
                  }}
                  allowFullScreen
                />
              </div>
            </div>

            {/* Course Info */}
            <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px' }}>
              <h1 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '10px' }}>
                {selectedCourse.title}
              </h1>
              <p style={{ color: '#666', marginBottom: '15px', fontSize: '16px' }}>
                {selectedCourse.description}
              </p>
              <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#667eea' }}>
                {selectedCourse.price ? `${selectedCourse.price.toLocaleString()} so'm` : 'Bepul'}
              </div>
            </div>
          </div>
        )}

        {/* Courses List */}
        <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '16px' }}>
          Barcha kurslar
        </h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '20px'
        }}>
          {courses.map(course => (
            <div
              key={course.id}
              onClick={() => setSelectedCourse(course)}
              style={{
                backgroundColor: 'white',
                borderRadius: '8px',
                overflow: 'hidden',
                cursor: 'pointer',
                border: selectedCourse?.id === course.id ? '2px solid #667eea' : '1px solid #eee',
                transition: 'all 0.3s ease',
                transform: selectedCourse?.id === course.id ? 'scale(1.02)' : 'scale(1)'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.boxShadow = '0 8px 16px rgba(0,0,0,0.1)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.05)';
              }}
            >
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
              <div style={{ padding: '12px' }}>
                <h3 style={{
                  fontSize: '14px',
                  fontWeight: 'bold',
                  marginBottom: '8px',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical'
                }}>
                  {course.title}
                </h3>
                <div style={{ fontSize: '13px', fontWeight: 'bold', color: '#667eea' }}>
                  {course.price ? `${course.price.toLocaleString()} so'm` : 'Bepul'}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
