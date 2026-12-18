
import "./About.css";

function About() {
  return (
    <section className="about" id="about">
      <div className="about-container">

        <div className="about-content">
          <span className="about-label">
            ABOUT VAIBHAVI ENTERPRISES
          </span>

          <h2>
            Building Industrial Growth Through
            <span> Reliable Coal Supply</span>
          </h2>

          <p>
            Vaibhavi Enterprises is engaged in coal trading
            and supply, serving the requirements of industrial
            businesses through dependable sourcing and
            supply solutions.
          </p>

          <p>
            We focus on understanding customer requirements
            and supporting businesses with suitable coal
            supply solutions.
          </p>

          <a href="#contact" className="about-btn">
            Know More About Us →
          </a>
        </div>

        <div className="about-image">
          <img
            src="/images/About.png"
            alt="Coal storage and industrial supply"
            loading="lazy"
          />
        </div>

      </div>
    </section>
  );
}

export default About;
