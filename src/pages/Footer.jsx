import React from "react";
import "../css/Footer.css";
import "bootstrap/dist/css/bootstrap.min.css";

function Footer() {
  return (
    <footer className="footer mt-auto">
      <div className="container text-center">
        <p>
          © {new Date().getFullYear()} <strong>FPT Aptech</strong>. All rights reserved. 
          <br />
          No 8 Ton That Thuy My Dinh, Nam Tu Liem, Ha Noi
        </p>

        <div className="social-links">
          <a href="#" aria-label="Facebook">
            <i className="bi bi-facebook"></i>
          </a>
          <a href="#" aria-label="Twitter">
            <i className="bi bi-twitter"></i>
          </a>
          <a href="#" aria-label="Github">
            <i className="bi bi-github"></i>
          </a>
          <a href="#" aria-label="LinkedIn">
            <i className="bi bi-linkedin"></i>
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
