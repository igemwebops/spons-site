import React, { useState } from "react";
import "./Home.css";

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleMenuToggle = () => {
    setMenuOpen((open) => !open);
  };

  return (
    <div>
      {/* Background Video */}
      <video id="bg-video" autoPlay muted loop playsInline>
        <source src="/bg6.mov" type="video/mp4" />
        Your browser does not support HTML5 video.
      </video>
      <img src="/logo.jpg" className="igem-logo" alt="iGEM Logo" />

      {/* Hamburger Button */}
      
      {/* Hero Content */}
      <div className="content">
        <h1>iGEM IIT Madras</h1>
        <p>Think. Tweak. Transform</p>
      </div>

      {/* About Us Section */}
      <section className="about-section">
        <div className="about-container">
          <div className="about-text">
            <h1>About Us</h1>
            <p>
              We are the iGEM team of IIT Madras. iGEM is an international synthetic biology competition that hosts thousands of global participants each year.
              <br />
              <br />
              Our projects range from cancer drug-producing fungi to databases of microbial hosts — uniting science, innovation, and real-world applications.
            </p>
            <p>
              We collaborate with institutions worldwide, aiming to make synthetic biology accessible to all. A flagship initiative, the <span className="highlight">Language Project</span>, explains synbio in diverse Indian and global languages.
            </p>
          </div>
          <div className="about-image">
            <img src="/igem.jpg" alt="iGEM Team" />
          </div>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="what-we-do-section">
        <div className="what-we-do-container">
          <div className="what-we-do-image">
            <img src="/igem.jpg" alt="iGEM Team Activities" />
          </div>
          <div className="what-we-do-text">
            <h1>What Do We Do?</h1>
            <p>
              At iGEM IIT Madras, we brainstorm, analyse, and engineer sustainable biological solutions to overcome real-world challenges.
              Each member strives to grow, participate, and contribute globally through platforms like <strong>iGEM</strong>, the <strong>Indian League</strong>, <strong>GOGEC</strong>, and the <strong>SynBio Power Pitch</strong>.
            </p>
            <p>
              We host interactive workshops and summer schools that ignite curiosity and inspire young minds to explore synthetic biology.
            </p>
            <p>
              Beyond labs, our <strong className="highlight">human practice initiatives</strong> include vaccine awareness, school outreach, the Language Project, and innovations that support both community and environment.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="projects-section">
        <div className="projects-container">
          <h1>Our Projects</h1>
          <p>
            We’ve been long-time participants in iGEM, contributing to synthetic biology innovation.
            Our projects span health, environment, and bioengineering. Each year, we merge creativity with impactful science.
          </p>
          <div className="projects-grid">
            {[1, 2, 3].map((n) => (
              <div className="project-card" key={n}>
                <img src="/igem.jpg" alt={`Project ${n}`} />
                <h2>Project Name {n}</h2>
                <p>A brief description of the project goes here, explaining its focus and impact.</p>
                <p className="project-year">Year: {2021 + n}</p>
                <a href="#" className="know-more-btn">Know More</a>
              </div>
            ))}
          </div>
          <div className="view-more">
            <a href="#all-projects" className="view-more-btn">
              View More
            </a>
          </div>
        </div>
      </section>

      {/* Sponsors Section */}
      <section className="sponsor-section">
        <div className="heading">
          <h1>Our Sponsors</h1>
          <div className="about">
            <p className="abt">
              We’re grateful for the generous support of our sponsors. Their contributions help bring our synthetic biology innovations to life.
            </p>
          </div>
        </div>
        <div className="sponsors-grid">
          {[1, 2, 1, 2, 1, 2, 1, 2].map((img, i) => (
            <div className="sponsor" key={i}>
              <img src={`/l${img}.png`} alt={`Sponsor ${i + 1}`} />
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <h2>iGEM</h2>
          <p>Think. Tweak. Transform</p>
          <div className="footer-links">
            <a href="#">Home</a>
            <a href="#">Our Projects</a>
            <a href="#">Human Practices</a>
            <a href="#">Sponsors</a>
            <a href="#">Team</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;
