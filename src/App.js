import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [darkMode, setDarkMode] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Apply dark class to html element on darkMode change
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(!darkMode);
  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const navIcons = {
    home: '🏠',
    projects: '🚀',
    hobbies: '🎯',
    certificates: '📜',
    contact: '📞',
  };

  const sections = {
    home: (
      <div className="section-content home">
        <div className="profile-photo-wrapper">
          <img
            src="/sujal.jpeg"
            alt="Sujal Jadhav"
            className="profile-photo"
          />
        </div>
        <h1>Sujal Jadhav</h1>
        <p className="subtitle">My journey is driven by a passion for building scalable, 
            efficient systems that power modern applications. 
            I enjoy tackling complex challenges and exploring cutting-edge tech.</p>
      </div>
    ),

    projects: (
      <div className="section-content">
        <h2>My Projects</h2>
        <ul>
          <li><strong>Online Voting System:</strong> Developed a secure voting platform for college elections with authentication and admin dashboard.</li>
          <li><strong>IPl Score Predictor Using Deep Learning:</strong> Predict IPL match outcomes using historical data and machine learning.</li>
          <li><strong>Resume Scanner:</strong> Extract and analyze resume data using NLP techniques.</li>
        </ul>
      </div>
    ),

    hobbies: (
      <div className="section-content">
        <h2>Hobbies</h2>
        <div className="hobbies-grid">
          <div className="hobby-item">💻 <span>Coding</span></div>
          <div className="hobby-item">♟️ <span>Chess</span></div>
          <div className="hobby-item">📚 <span>Reading</span></div>
          <div className="hobby-item">🏊‍♂️ <span>Swimming</span></div>
          <div className="hobby-item">🎵 <span>Music</span></div>
          <div className="hobby-item">🎮 <span>Gaming</span></div>
        </div>
      </div>
    ),

    certificates: (
      <div className="section-content">
        <h2>Certificates</h2>
        <ul>
          <li>
            <a href="https://coursera.org/verify/specialization/25L5PA5Z7RAX" target="_blank" rel="noopener noreferrer">
              Software Engineering Specialization
            </a>
          </li>
          <li>
            <a href="https://coursera.org/verify/specialization/V9UBQ362ZFBZ" target="_blank" rel="noopener noreferrer">
              Blockchain Specialization
            </a>
          </li>
          <li>
            <a href="https://coursera.org/verify/WVCCSP1NMNJJ" target="_blank" rel="noopener noreferrer">
              Agile Project Management
            </a>
          </li>
        </ul>
      </div>
    ),

    contact: (
      <div className="section-content">
        <h2>Contact Me</h2>
        <p>Email: <a href="sujaljadhav1900@gmail.com">sujaljadhav1900@gmail.com</a></p>
        <p>
          LinkedIn:{' '}
          <a href="https://www.linkedin.com/in/sujal-jadhav-344a4028b/" target="_blank" rel="noopener noreferrer">
            Sujal Jadhav
          </a>
        </p>
      </div>
    ),
  };

  return (
    <div className="App">
      {/* Mobile Hamburger */}
      <button
        className={`hamburger-btn ${sidebarOpen ? 'open' : ''}`}
        onClick={toggleSidebar}
        aria-label="Toggle navigation menu"
      >
        <span />
        <span />
        <span />
      </button>

      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="profile-photo-wrapper">
            <img src="/sujal.jpeg" alt="Sujal Jadhav" className="profile-photo" />
          </div>
          <h2>Sujal Jadhav</h2>
          <p className="subtitle">BTech CSE Student</p>
        </div>

        <nav className="sidebar-nav">
          {Object.keys(sections).map(key => (
            <button
              key={key}
              className={`nav-link ${activeSection === key ? 'active' : ''}`}
              onClick={() => {
                setActiveSection(key);
                setSidebarOpen(false); // close sidebar on mobile nav click
              }}
            >
              <span className="nav-icon">{navIcons[key]}</span>
              {key.charAt(0).toUpperCase() + key.slice(1)}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button className="dark-mode-toggle" onClick={toggleDarkMode}>
            {darkMode ? '🌞 Light Mode' : '🌙 Dark Mode'}
          </button>
          <div className="copyright">&copy; 2025 Sujal Jadhav</div>
        </div>
      </aside>

      <main className="main-content" onClick={() => sidebarOpen && setSidebarOpen(false)}>
        {sections[activeSection]}
      </main>
    </div>
  );
}

export default App;
