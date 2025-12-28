const About = () => {
  return (
    <div className="page-content">
      <div className="page-header">
        <h1>About SkillCrafter</h1>
        <p>Empowering professionals with cutting-edge skills</p>
      </div>
      
      <div className="content-grid">
        <div className="content-card">
          <h3>Our Mission</h3>
          <p>To bridge the gap between industry demands and professional skills through expert-led courses and hands-on learning experiences.</p>
        </div>
        
        <div className="content-card">
          <h3>Why Choose Us</h3>
          <ul>
            <li>Industry expert instructors</li>
            <li>Practical, hands-on projects</li>
            <li>Flexible learning schedules</li>
            <li>Career support and guidance</li>
          </ul>
        </div>
        
        <div className="content-card">
          <h3>Our Impact</h3>
          <div className="stats-grid">
            <div className="stat-item">
              <span className="stat-num">10,000+</span>
              <span className="stat-desc">Students Trained</span>
            </div>
            <div className="stat-item">
              <span className="stat-num">95%</span>
              <span className="stat-desc">Job Placement Rate</span>
            </div>
            <div className="stat-item">
              <span className="stat-num">50+</span>
              <span className="stat-desc">Expert Instructors</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;