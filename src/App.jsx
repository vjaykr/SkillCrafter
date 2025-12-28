import { useState, useMemo, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import CourseList from './components/CourseList';
import Quote from './components/Quote';
import EnrollmentModal from './components/EnrollmentModal';
import About from './components/About';
import Contact from './components/Contact';
import GetStarted from './components/GetStarted';
import { courses } from './data/courses';
import './App.css';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('name');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [currentPage, setCurrentPage] = useState('courses');

  const handleEnrollClick = (course) => {
    setSelectedCourse(course);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedCourse(null);
  };

  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isModalOpen]);

  const categories = ['All', ...new Set(courses.map(course => course.category))];
  
  const getCategoryCount = (category) => {
    if (category === 'All') return courses.length;
    return courses.filter(course => course.category === category).length;
  };
  
  const hasActiveFilters = searchTerm || selectedCategory !== 'All';
  
  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All');
  };

  const filteredCourses = useMemo(() => {
    let filtered = courses;
    
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(course => course.category === selectedCategory);
    }
    
    if (searchTerm) {
      filtered = filtered.filter(course =>
        course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.instructor.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Sort courses
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price':
          return a.price - b.price;
        case 'rating':
          return b.rating - a.rating;
        case 'duration':
          return parseInt(a.duration) - parseInt(b.duration);
        default:
          return a.name.localeCompare(b.name);
      }
    });
    
    return filtered;
  }, [searchTerm, selectedCategory, sortBy]);

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <div className="header-top">
            <div className="logo-section">
              <div className="logo" onClick={() => setCurrentPage('courses')} style={{cursor: 'pointer'}}>
                <svg className="logo-icon" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <div className="logo-text">
                  <h1>SkillCrafter</h1>
                  <span className="tagline"> Craft Your Professional Skills</span>
                </div>
              </div>
            </div>
            <nav className="header-nav">
              <a 
                href="#courses" 
                className={`nav-link ${currentPage === 'courses' ? 'active' : ''}`}
                onClick={(e) => { e.preventDefault(); setCurrentPage('courses'); }}
              >
                Courses
              </a>
              <a 
                href="#about" 
                className={`nav-link ${currentPage === 'about' ? 'active' : ''}`}
                onClick={(e) => { e.preventDefault(); setCurrentPage('about'); }}
              >
                About
              </a>
              <a 
                href="#contact" 
                className={`nav-link ${currentPage === 'contact' ? 'active' : ''}`}
                onClick={(e) => { e.preventDefault(); setCurrentPage('contact'); }}
              >
                Contact
              </a>
            </nav>
            <div className="cta-section">
              <button 
                className="cta-btn"
                onClick={() => setCurrentPage('get-started')}
              >
                Get Started
              </button>
            </div>
          </div>
          <div className="header-hero">
            <h2 className="hero-title">Advance Your Career with Expert-Led Courses</h2>
            <p className="hero-subtitle">Join thousands of professionals mastering in-demand skills</p>
            <div className="hero-stats">
              <div className="stat">
                <span className="stat-number">10K+</span>
                <span className="stat-label">Students</span>
              </div>
              <div className="stat">
                <span className="stat-number">50+</span>
                <span className="stat-label">Courses</span>
              </div>
              <div className="stat">
                <span className="stat-number">95%</span>
                <span className="stat-label">Success Rate</span>
              </div>
            </div>
          </div>
        </div>
      </header>
      
      <main className="main-content">
        {currentPage === 'courses' && (
          <>
            <div className="search-section">
              <SearchBar onSearch={setSearchTerm} />
            </div>
            
            <div className="filters-section">
              <div className="category-filters">
                {categories.map(category => (
                  <button
                    key={category}
                    className={`filter-chip ${selectedCategory === category ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category} ({getCategoryCount(category)})
                  </button>
                ))}
              </div>
              {hasActiveFilters && (
                <button className="clear-filters" onClick={clearFilters}>
                  Clear Filters
                </button>
              )}
            </div>
            
            <div className="results-header">
              <div className="results-count">
                {filteredCourses.length} course{filteredCourses.length !== 1 ? 's' : ''} found
              </div>
              <div className="controls">
                <select 
                  className="sort-select" 
                  value={sortBy} 
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="name">Sort by Name</option>
                  <option value="price">Sort by Price</option>
                  <option value="rating">Sort by Rating</option>
                  <option value="duration">Sort by Duration</option>
                </select>
                <div className="view-toggle">
                  <button 
                    className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                    onClick={() => setViewMode('grid')}
                  >
                    ⊞
                  </button>
                  <button 
                    className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                    onClick={() => setViewMode('list')}
                  >
                    ☰
                  </button>
                </div>
              </div>
            </div>
            
            <CourseList courses={filteredCourses} viewMode={viewMode} onEnrollClick={handleEnrollClick} />
          </>
        )}
        
        {currentPage === 'about' && <About />}
        {currentPage === 'contact' && <Contact />}
        {currentPage === 'get-started' && <GetStarted />}
      </main>
      
      {isModalOpen && selectedCourse && (
        <EnrollmentModal 
          isOpen={isModalOpen} 
          onClose={handleCloseModal} 
          course={selectedCourse} 
        />
      )}
    </div>
  );
}

export default App;