import { useState } from 'react';

const GetStarted = () => {
  const [selectedPath, setSelectedPath] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    experience: '',
    goals: ''
  });

  const learningPaths = [
    { id: 'frontend', title: 'Frontend Development', desc: 'React, Vue, Angular' },
    { id: 'backend', title: 'Backend Development', desc: 'Node.js, Python, Go' },
    { id: 'fullstack', title: 'Full Stack', desc: 'Complete web development' },
    { id: 'data', title: 'Data Science', desc: 'Python, ML, Analytics' },
    { id: 'mobile', title: 'Mobile Development', desc: 'React Native, Flutter' },
    { id: 'devops', title: 'DevOps', desc: 'Docker, Kubernetes, CI/CD' }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Welcome to SkillCrafter! We\'ll send you personalized recommendations soon.');
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>Get Started</h1>
        <p>Choose your learning path and begin your journey</p>
      </div>
      
      <div className="get-started-container">
        <div className="learning-paths">
          <h3>Choose Your Path</h3>
          <div className="paths-grid">
            {learningPaths.map(path => (
              <div 
                key={path.id}
                className={`path-card ${selectedPath === path.id ? 'selected' : ''}`}
                onClick={() => setSelectedPath(path.id)}
              >
                <h4>{path.title}</h4>
                <p>{path.desc}</p>
              </div>
            ))}
          </div>
        </div>
        
        <form className="onboarding-form" onSubmit={handleSubmit}>
          <h3>Tell Us About Yourself</h3>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <select
            name="experience"
            value={formData.experience}
            onChange={handleChange}
            required
          >
            <option value="">Select Experience Level</option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
          <textarea
            name="goals"
            placeholder="What are your learning goals?"
            rows="3"
            value={formData.goals}
            onChange={handleChange}
          />
          <button type="submit" className="start-btn">Start Learning Journey</button>
        </form>
      </div>
    </div>
  );
};

export default GetStarted;