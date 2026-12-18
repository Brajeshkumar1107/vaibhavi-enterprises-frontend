
import "./Contact.css";

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-container">

        <div className="contact-heading">
          <span>CONTACT US</span>
          <h2>Let's Discuss Your Coal Requirements</h2>
          <p>
            Get in touch with Vaibhavi Enterprises for coal supply,
            product details and business enquiries.
          </p>
        </div>

        <div className="contact-content">

          <div className="contact-info">
            <h3>Get In Touch</h3>
            <p>
              Connect with our team to discuss your requirements
              and explore our supply solutions.
            </p>

            <div className="contact-info-item">
              <h4>Office Address</h4>
              <p>Company office address will be updated here.</p>
            </div>

            <div className="contact-info-item">
              <h4>Phone Number</h4>
              <p>+91 XXXXX XXXXX</p>
            </div>

            <div className="contact-info-item">
              <h4>Email Address</h4>
              <p>info@vaibhavienterprises.com</p>
            </div>

            <div className="contact-info-item">
              <h4>GSTIN</h4>
              <p>GSTIN will be updated here.</p>
            </div>
          </div>

          <div className="contact-form-wrapper">
            <h3>Send Us An Enquiry</h3>

            <form className="contact-form">
              <div className="form-group">
                <label htmlFor="customerName">Full Name</label>
                <input
                  type="text"
                  id="customerName"
                  name="customerName"
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="customerPhone">Phone Number</label>
                <input
                  type="tel"
                  id="customerPhone"
                  name="customerPhone"
                  placeholder="Enter your phone number"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="customerEmail">Email Address</label>
                <input
                  type="email"
                  id="customerEmail"
                  name="customerEmail"
                  placeholder="Enter your email address"
                />
              </div>

              <div className="form-group">
                <label htmlFor="product">Product Interested In</label>
                <select id="product" name="product" required defaultValue="">
                  <option value="" disabled>Select a product</option>
                  <option value="Steam Coal">Steam Coal</option>
                  <option value="Biomass Briquettes">Biomass Briquettes</option>
                  <option value="Coal Ash">Coal Ash</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="quantity">Required Quantity (MT)</label>
                <input
                  type="number"
                  id="quantity"
                  name="quantity"
                  min="1"
                  placeholder="Enter required quantity"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Your Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  placeholder="Tell us about your requirements"
                ></textarea>
              </div>

              <button type="submit" className="contact-submit">
                Submit Enquiry →
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;
