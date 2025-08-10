import React from "react";
import "../assets/style/footer.css"; // Importing CSS

const Footer = () => {
  return (
    <footer className="footer mt-5">
      <div className="footer-container">
        <div className="footer-section">
          <h4>About Us</h4>
          <p>
            We provide quality products at the best price. Thank you for shopping with us.
          </p>
        </div>

        <div className="footer-section">
          <h4>Contact</h4>
          <p>Email: support@example.com</p>
          <p>Phone: +880 123 456 789</p>
        </div>

        <div className="footer-section">
          <h4>Follow Us</h4>
          <div className="social-icons">
            <a href="#"><i className="fab fa-facebook"></i></a>
            <a href="#"><i className="fab fa-instagram"></i></a>
            <a href="#"><i className="fab fa-twitter"></i></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} YourCompany. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
