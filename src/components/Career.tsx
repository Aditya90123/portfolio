import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>

        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>

          {/* Diploma Entry */}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Diploma in Computer Science</h4>
                <h5>Technical Education</h5>
              </div>
              <h3>Completed</h3>
            </div>

            <p>
              Built strong fundamentals in programming, software development,
              and computer science concepts that laid the foundation for my
              journey into Vision AI, automation, and real-world system design.
            </p>
          </div>

          {/* Training / Learning Phase */}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Vision AI Training & Industrial Projects</h4>
                <h5>Computer Vision & Automation Learning</h5>
              </div>
              <h3>2025</h3>
            </div>

            <p>
              Gained hands-on experience in computer vision, OCR, deep learning,
              and industrial camera integration by building real inspection,
              detection, and automation projects using Python and AI tools.
            </p>
          </div>

          {/* Current Job Entry */}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Vision AI Engineer</h4>
                <h5>Cosmo Instruments India</h5>
              </div>
              <h3>NOW</h3>
            </div>

            <p>
              I develop real-world industrial Vision AI solutions including
              inspection, OCR automation, defect detection, and intelligent
              monitoring systems using Python, computer vision, and deep
              learning technologies.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
