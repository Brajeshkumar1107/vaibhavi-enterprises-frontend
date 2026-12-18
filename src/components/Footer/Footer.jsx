
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-main">

          <div className="footer-company">
            <img
              src="/images/Logo.png"
              alt="Vaibhavi Enterprises"
            />
            <p>
              Vaibhavi Enterprises is engaged in coal trading
              and supply, serving industrial and business
              requirements with a focus on reliable operations.
            </p>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
            <a href="#home">Home</a>
            <a href="#about">About Us</a>
            <a href="#products">Our Products</a>
            <a href="#documents">Our Documents</a>
            <a href="#contact">Contact Us</a>
          </div>

          <div className="footer-links">
            <h3>Our Products</h3>
            <a href="#products">Steam Coal</a>
            <a href="#products">Biomass Briquettes</a>
            <a href="#products">Coal Ash</a>
          </div>

          <div className="footer-contact">
            <h3>Contact Us</h3>
            <p>Office address: To be updated</p>
            <p>Email: To be confirmed</p>
            <p>Phone: To be updated</p>
          </div>

        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Vaibhavi Enterprises.
            All Rights Reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
