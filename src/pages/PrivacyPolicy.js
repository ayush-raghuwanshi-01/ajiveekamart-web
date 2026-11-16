import React from "react";
import { Container, Row, Col } from "react-bootstrap";

const PrivacyPolicy = () => {
  return (
    <section className="tc-section">
      <Container>
        <Row className="justify-content-center">
          <Col lg={9} md={10}>
            <div className="tc-wrapper">
              <h2 className="tc-title">Privacy Policy</h2>

              <div className="tc-block">
                <h5>1. Introduction</h5>
                <p>
                  Aajeevika Mart is committed to protecting the privacy and
                  personal information of its users. This Privacy Policy
                  explains how Aajeevika Mart collects, uses, stores, and
                  protects information provided by customers, Self-Help Groups
                  (SHGs), sellers, and other stakeholders while using the
                  Aajeevika Mart website and mobile application.
                </p>
                <p>
                  By accessing or using the platform, users agree to the terms
                  of this Privacy Policy.
                </p>
              </div>

              <div className="tc-block">
                <h5>2. Information We Collect</h5>

                <h6>2.1 Personal Information</h6>
                <ul>
                  <li>Full name</li>
                  <li>Mobile number</li>
                  <li>Email address</li>
                  <li>Delivery address</li>
                  <li>Login credentials</li>
                  <li>
                    Government-issued IDs (for SHG/Seller verification, if
                    applicable)
                  </li>
                </ul>

                <h6>2.2 Transactional Information</h6>
                <ul>
                  <li>Order details</li>
                  <li>Payment mode and transaction reference number</li>
                  <li>Order history, refunds, and cancellations</li>
                </ul>
                <p>
                  (Note: Aajeevika Mart does not store sensitive payment details
                  such as card numbers or CVV.)
                </p>

                <h6>2.3 Location Information</h6>
                <ul>
                  <li>Delivery location for order fulfillment</li>
                  <li>
                    Live location for order tracking (only with user consent)
                  </li>
                </ul>

                <h6>2.4 Technical Information</h6>
                <ul>
                  <li>Device information (model, OS version)</li>
                  <li>App usage data and logs</li>
                  <li>IP address and browser type</li>
                </ul>
              </div>

              <div className="tc-block">
                <h5>3. Purpose of Data Collection</h5>
                <ul>
                  <li>Register and manage user accounts</li>
                  <li>Process and deliver orders</li>
                  <li>Enable order tracking and delivery updates</li>
                  <li>Verify SHGs, sellers, and members</li>
                  <li>Process payments, refunds, and cancellations</li>
                  <li>Improve platform performance and user experience</li>
                  <li>
                    Communicate order status, offers, and important updates
                  </li>
                  <li>Comply with legal and regulatory requirements</li>
                </ul>
              </div>

              <div className="tc-block">
                <h5>4. Information Sharing and Disclosure</h5>
                <ul>
                  <li>With delivery partners for order fulfillment</li>
                  <li>With SHGs/sellers for order processing</li>
                  <li>With payment gateways for transaction processing</li>
                  <li>With government authorities, if legally required</li>
                </ul>
                <p>
                  Aajeevika Mart does not sell or rent personal data to third
                  parties.
                </p>
              </div>

              <div className="tc-block">
                <h5>5. Data Security</h5>
                <ul>
                  <li>
                    User data is protected using industry-standard security
                    measures.
                  </li>
                  <li>
                    Secure servers, encryption, and access controls are
                    implemented.
                  </li>
                  <li>
                    Only authorized personnel can access sensitive information.
                  </li>
                </ul>
                <p>
                  Despite best efforts, no system is completely secure; users
                  are encouraged to protect their account credentials.
                </p>
              </div>

              <div className="tc-block">
                <h5>6. User Rights</h5>
                <ul>
                  <li>Access their personal information</li>
                  <li>Update or correct profile details</li>
                  <li>Request deletion or deactivation of their account</li>
                  <li>Withdraw consent for optional data usage</li>
                </ul>
                <p>
                  Requests can be raised through customer support.
                </p>
              </div>

              <div className="tc-block">
                <h5>7. Data Retention</h5>
                <ul>
                  <li>
                    Personal and transactional data is retained only as long as
                    required for operational, legal, or regulatory purposes.
                  </li>
                  <li>
                    Data may be retained in anonymized form for reporting and
                    analytics.
                  </li>
                </ul>
              </div>
            </div>

            <p className="tc-footer text-center">
              Last updated: <strong>March 2025</strong>
            </p>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default PrivacyPolicy;
