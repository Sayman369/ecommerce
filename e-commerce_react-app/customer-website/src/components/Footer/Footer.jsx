import "./Footer.css";

function Footer() {
  const url = `${import.meta.env.VITE_FRONTEND_BASEURL}`;

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h2>E-Commerce</h2>
          <p>
            Your one-stop destination for quality products at affordable prices.
            Shop with confidence and enjoy fast delivery.
          </p>
        </div>

        <div className="footer-section">
          <h3>Contact</h3>
          <p>📍 Assiut, Egypt</p>
          <p>📞 +2 (012) 040-28-742</p>
          <a href="mailto:support@ecommerce.com">✉️ support@ecommerce.com</a>

          <div className="social-icons">
            <a href="#" target="_blank">
              <img
                className="social-icon"
                src={`${url}/images/icons/facebook.png`}
              />
            </a>
            <a href="#" target="_blank">
              <img
                className="social-icon"
                src={`${url}/images/icons/instagram.png`}
              />
            </a>
            <a href="#" target="_blank">
              <img
                className="social-icon"
                src={`${url}/images/icons/twitter.png`}
              />
            </a>
            <a href="#" target="_blank">
              <img
                className="social-icon"
                src={`${url}/images/icons/linkedin.png`}
              />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          &copy; {new Date().getFullYear()} E-Commerce. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
