
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <img
        className="hero-bg"
        src="/images/Hero.png"
        alt="Industrial coal stockyard"
      />

      <div className="hero-overlay"></div>

      <div className="hero-container">
        <div className="hero-content">
          <span className="hero-label">
            VAIBHAVI ENTERPRISES
          </span>

          <h1>
            Reliable Coal Supply
            <span> for Industrial Growth</span>
          </h1>

          <p>
            Quality coal sourcing and dependable supply
            solutions for industries and businesses.
          </p>

          <div className="hero-buttons">
            <a href="#products" className="hero-btn hero-btn-primary">
              Explore Products →
            </a>

            <a href="#contact" className="hero-btn hero-btn-secondary">
              Send Enquiry
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
