import React, { useEffect } from "react";
import "../css/Header.css";
import "bootstrap/dist/css/bootstrap.min.css";

function Header() {
  useEffect(() => {
    const handleScroll = () => {
      const header = document.querySelector("header.navbar");
      if (window.scrollY > 50) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="navbar navbar-expand-lg shadow-sm fixed-top">
      <div className="container d-flex align-items-center justify-content-between">
        <a className="navbar-brand" href="#">
          FPT Aptech
        </a>
        <ul className="navbar-nav navbar-center mx-auto d-none d-lg-flex">
          <li className="nav-item"><a className="nav-link" href="#">About Us</a></li>
          <li className="nav-item"><a className="nav-link" href="#">Products</a></li>
          <li className="nav-item"><a className="nav-link" href="#">Booking</a></li>
          <li className="nav-item"><a className="nav-link" href="#">Locations</a></li>
        </ul>
        <div className="navbar-right d-flex align-items-center">
          <button className="btn btn-outline-warning me-2">Sign In</button>
          <button className="btn btn-warning">Sign Up</button>
        </div>
      </div>
    </header>
  );
}

export default Header;
