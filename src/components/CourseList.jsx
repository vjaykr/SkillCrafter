import CourseCard from './CourseCard';

const CourseList = ({ courses, viewMode, onEnrollClick }) => {
  if (courses.length === 0) {
    return (
      <div className="no-courses">
        <svg className="no-courses-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.29-1.009-5.824-2.562M15 6.306a7.962 7.962 0 00-6 0m6 0V5a2 2 0 00-2-2H9a2 2 0 00-2 2v1.306" />
        </svg>
        <h3>No courses found</h3>
        <p>Try adjusting your search or filter criteria</p>
      </div>
    );
  }

  return (
    <div className={`course-list ${viewMode === 'list' ? 'list-view' : ''}`}>
      {courses.map(course => (
        <CourseCard key={course.id} course={course} viewMode={viewMode} onEnrollClick={onEnrollClick} />
      ))}
    </div>
  );
};

export default CourseList;