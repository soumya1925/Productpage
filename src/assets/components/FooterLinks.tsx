import { FaInstagram, FaFacebookF, FaTwitter, FaYoutube } from "react-icons/fa";

const FooterLinks = () => {
    return (
      <div className="footer-links">
        <h4>APURA CLOUD</h4>
  
        <div className="columns">
          <ul>
            <li className="heading">Products</li>
            <li>Apura IaaS</li>
            <li>Apura Workspace</li>
            <li>Apura Socials</li>
          </ul>
  
          <ul>
            <li className="heading">Roadmap</li>
            <li>Stage 1</li>
            <li>Stage 2</li>
            <li>Stage 3</li>
            <li>Stage 4</li>
            <li>Stage 5</li>
          </ul>
  
        <ul className="no-heading">
          <li>Help us on our journey</li>
          <li>Terms & Conditions</li>
          <li>Privacy Policy</li>
        </ul>
      </div>


      <div className="social-icons">
        <a
          href="https://www.instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
        >
          <FaInstagram />
        </a>

        <a
          href="https://www.facebook.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook"
        >
          <FaFacebookF />
        </a>

        <a
          href="https://twitter.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Twitter"
        >
          <FaTwitter />
        </a>

        <a
          href="https://www.youtube.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="YouTube"
        >
          <FaYoutube />
        </a>

      </div>

      <p className="copyright">
        © 2025 Apura Cloud. All rights reserved.
      </p>


    </div>
  );
};

export default FooterLinks;
