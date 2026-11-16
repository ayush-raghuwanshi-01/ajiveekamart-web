import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";

const IMAGE_URL = process.env.REACT_APP_IMAGE_BASE_URL;

function Footer() {
  return (
    <>
      {/* ===== Support Section ===== */}
      <div className="support-section">
        <Row>
          <Col md={7} className="offset-1">
            <h5 className="fw-bold" style={{ color: "#ffffff" }}>
              Need Support?
            </h5>
            <p style={{ color: "#ffffff" }}>Reach out to us and we will get back to you!</p>
          </Col>
          <Col md={3} className="offset-1">
            <Link to="/contactus" className="btn">
              Get in touch <i className="fas fa-arrow-up-right-from-square"></i>
            </Link>
          </Col>
        </Row>
      </div>

      {/* ===== Footer Main Section ===== */}
      <footer className="footer">
        <div className="px-2">
          <Row>
            {/* Left Section: Logo & Last Updated */}
            <Col md={2} className="text-left text-md-start offset-1">
              <div
                className="d-inline-flex align-items-center px-3 py-2 rounded-pill"
                style={{ backgroundColor: "#ffffff" }}
              >
                <Link className="navbar-brand d-flex align-items-center" to="/">
                  <img src={`${IMAGE_URL}/images/AAJEEVIKALOGO.png`} alt="logo" width="60" />
                  <div className="ms-2">
                    <span className="sub-logo-title" style={{ color: "#000", fontSize: "14px" }}>
                      Madhya Pradesh
                    </span>
                    <div className="logo-text" style={{ color: "#000", fontSize: "12px" }}>
                      Aajivika Mart
                    </div>
                  </div>
                </Link>
              </div>
            </Col>

            {/* Center Section: Navigation Links */}
            <Col md={6} className="text-center my-4 my-md-0">
              <nav style={{ color: "#ffffff" }}>
                <Link to="/">Home</Link> |{" "}
                <Link to="/aboutus">About Us</Link> |{" "}
                <a href="https://diary.mp.gov.in/" target="_blank" rel="noreferrer">
                  Daily Calendar {new Date().getFullYear()}
                </a>{" "}
              </nav>
              <div className="social-icons mt-3">
                <a href="#">
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a href="#">
                  <i className="fab fa-instagram"></i>
                </a>
                <a href="#">
                  <i className="fab fa-twitter"></i>
                </a>
                <a href="#">
                  <i className="fab fa-youtube"></i>
                </a>
              </div>
            </Col>

            {/* Right Section: Contact Info */}
            <Col md={3}>
              <h6 className="fw-bold" style={{ color: "#ffffff" }}>
                Contact Us
              </h6>
              <p
                style={{
                  color: "#ffffff",
                  fontSize: "14px",
                  textAlign: "justify",
                }}
              >
                Vikas Bhawannear Central bank, <br />Arera Hills, Bhopal, Madhya Pradesh 462027
              </p>
            </Col>
          </Row>
        </div>
      </footer>

      {/* ===== Bottom Footer ===== */}
      <div className="footer-bottom">
        <Row>
          <Col md={6}>
            <a
              href="https://mpsedc.mp.gov.in/"
              target="_blank"
              rel="noreferrer"
              style={{ color: "#ffffff" }}
              className="fw-bold"
            >
              Designed and developed by Center of Excellence (CoE), MPSEDC.
            </a>
          </Col>
          <Col md={6}>
            <Link
              to="/termandcondition"
              className="fw-bold"
              style={{ color: "#ffffff", textDecoration: "none" }}
            >
              Terms and Conditions
            </Link>{" "}
            |{" "}
            <Link
              to="/privacypolicy"
              className="fw-bold"
              style={{ color: "#ffffff", textDecoration: "none" }}
            >
              Privacy Policy
            </Link>{" "}
            |{" "}
            <Link
              to="/paymentpolicy"
              className="fw-bold"
              style={{ color: "#ffffff", textDecoration: "none" }}
            >
              Payment Policy
            </Link>{" "}
            |{" "}
            <Link
              to="/contactus"
              className="fw-bold"
              style={{ color: "#ffffff", textDecoration: "none" }}
            >
              Contact Us
            </Link>
          </Col>
        </Row>
      </div>
    </>
  );
}

export default Footer;
