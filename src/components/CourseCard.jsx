import { useState, useEffect } from 'react';
import { getFavorites, toggleFavorite } from '../data/courses';

const CourseCard = ({ course, onEnrollClick }) => {
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const favorites = getFavorites();
    setIsFavorite(favorites.includes(course.id));
  }, [course.id]);

  const handleFavoriteClick = () => {
    toggleFavorite(course.id);
    setIsFavorite(!isFavorite);
  };
  return (
    <div className="course-card">
      <div className="course-header">
        <h3 className="course-name">{course.name}</h3>
        <div className="course-actions">
          <span className="course-category">{course.category}</span>
          <button 
            className={`favorite-btn ${isFavorite ? 'active' : ''}`}
            onClick={handleFavoriteClick}
            title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            ♥
          </button>
        </div>
      </div>
      
      <p className="course-description">{course.description}</p>
      
      <div className="course-meta">
        <div className="meta-item">
          <svg className="meta-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>{course.duration}</span>
        </div>
        <div className="meta-item">
          <svg className="meta-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          <span>{course.level}</span>
        </div>
        <div className="meta-item">
          <span className="course-price">${course.price}</span>
        </div>
      </div>
      
      <div className="course-instructor">
        <span>By {course.instructor}</span>
        <div className="course-rating">
          <span>★ {course.rating}</span>
        </div>
      </div>
      
      <div className="course-footer">
        <span className={`course-level ${course.level.toLowerCase()}`}>
          {course.level}
        </span>
        <button className="course-btn" onClick={() => onEnrollClick(course)}>
          Enroll Now
        </button>
      </div>
    </div>
  );
};

export default CourseCard;