import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";

const ContactUs = () => {
  return (
    <section className="contact-section">
      <Container>
        {/* Header */}
        <Row className="justify-content-center mb-5">
          <Col md={10} lg={8} className="text-center">
            <h2 className="policy-title">Contact Us</h2>
            <p className="contact-subtitle">
              Get in touch with MP Ajeevika Mart for support, queries, or
              assistance.
            </p>
          </Col>
        </Row>

        {/* Contact Info Boxes */}
        <Row className="justify-content-center g-4">
          <Col md={6} sm={6}>
            <Card className="contact-card">
              <Card.Body>
                <div className="contact-icon">📍</div>
                <h6 className="contact-heading">Office Address</h6>
                <p className="contact-text">
                 Madhya Pradesh State Rural Livelihood Mission (MPSRLM) 
                  <br />
                 1st Floor, Vikas Bhawan , Arera Hills , Bhopal
                </p>
              </Card.Body>
            </Card>
          </Col>

          <Col md={6} sm={6}>
            <Card className="contact-card">
              <Card.Body>
                <div className="contact-icon">📞</div>
                <h6 className="contact-heading">Phone Support</h6>
                <p className="contact-text"> 0755 - 4861262, 63</p>
              </Card.Body>
            </Card>
          </Col>

          
        </Row>
      </Container>
    </section>
  );
};

export default ContactUs;
