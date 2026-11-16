import React, { useState } from "react";
import "./PaymentPolicy.css";

const PaymentPolicy = () => {
  const [activeTab, setActiveTab] = useState("shipping");

  const renderContent = () => {
    switch (activeTab) {
      case "shipping":
        return (
          <>
            <h3>Shipping Policy</h3>
            <p>
              At www.mpsrlmaajeevikamart.mp.gov.in, we aim to ensure that your experience with us is smooth and satisfying from the moment you place your order to the time it arrives at your doorstep. Here’s what you need to know about our shipping process:
            </p>

            <h5>Shipping Process</h5>
            <p>
              While we collaborate with trusted partners to bring you the best products from Madhya Pradesh, we take care of the shipping process ourselves to ensure your order arrives in perfect condition.
            </p>

            <h5>Estimated Delivery Time</h5>
            <p>
             Once you place your order, team begins the careful process of preparing it for shipment. We aim to dispatch your items as quickly as possible. Typically, orders are processed within 2-3 business days, and you can expect to receive your order within 7-10 business days after dispatch.
            </p>

            <h5>Tracking Your Order</h5>
            <p>
              We provide tracking information as soon as your order is shipped. This allows you to follow your order’s journey from our hands to yours, ensuring you know exactly when to expect your delivery.
            </p>
            <h5>Delivery Partners</h5>
<p>We work with reliable delivery partners who are familiar with the unique challenges of shipping from the all region of Madhya Pradesh. This ensures that your products arrive safely and on time, no matter where you are.

</p>
            <h5>Customer Support</h5>
            <p>
            If you have any questions or concerns about your order, team will help you instantly. Whether it’s tracking your shipment or addressing any issues, we’re just a call or email away.
            </p>
            <h5>Satisfaction Guaranteed</h5>
            <p>
At www.mpsrlmaajeevikamart.mp.gov.in, we stand by the quality of our products and the care we take in delivering them to you. If you encounter any issues with your order, please contact us, and we’ll do our best to make it right.
            </p>
          </>
        );

      case "return":
        return (
          <>
            <h3>Return & Exchange Policy</h3>
            <p>
              www.mpsrlmaajeevikamart.mp.gov.in offers a return and exchange window of up to 24 hours from the time of delivery. Any issues related to your order must be reported within this period to be eligible for resolution.
            </p>

            <h5>For fastest resolution:</h5>
            <ul>
              <li>	Whatsapp or call us within 24 hours of delivery.</li>
              <li>Provide your order ID, photos of the outer and inner packaging, and a clear unboxing video showing the label and item condition.

</li>
            </ul>

            <h5>Returns/Exchanges are eligible only if:</h5>
            <ul>
              <li>	The product is physically damaged or broken</li>
              <li>	The seal was tampered with at the time of delivery.</li>
              <li>	An incorrect product was delivered.</li>
              <li>The product is expired at the time of delivery</li>
            </ul>

            <p>
             All items must be returned unused, unopened, and in original packaging. Used or opened items are not eligible for return/exchange.
            </p>
            <h5>Once the return is approved:</h5>
            <ul>
              <li>
                Pickup will be arranged from the original delivery address
              </li>
              <li>Replacements will be shipped within 6–10 working days after pickup.</li>
            </ul>
            <b>
Note: No returns or exchanges will be accepted for products under promotions, sale events, or gift packs.
</b>
          </>
        );

      case "cancellation":
        return (
          <>
            <h3>Cancellation Policy</h3>
            <p>
              Cancellations are only accepted if the order has not been shipped.
To request cancellation, WhatsApp or call us. Immediately after placing your order.

            </p>

          <ul>
            <li>
              	If approved, a full refund will be processed to your original payment method within 07–10 business days.
            </li>
<li>	If the order is already shipped, cancellation requests will not be accepted.

</li>
           </ul>

            <p>www.mpsrlmaajeevikamart.mp.gov.in reserves the right to cancel orders due to:</p>
            <ul>
              <li>Product unavailability</li>
              <li>Pricing or listing errors</li>
              <li>Incomplete customer information</li>
              <li>Suspicious or repeated return behavior</li>
            </ul>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <div className="policy-container">
      <div className="policy-sidebar">
        <button
          className={activeTab === "shipping" ? "active" : ""}
          onClick={() => setActiveTab("shipping")}
        >
          Shipping Policy
        </button>
        <button
          className={activeTab === "return" ? "active" : ""}
          onClick={() => setActiveTab("return")}
        >
          Return & Exchange
        </button>
        <button
          className={activeTab === "cancellation" ? "active" : ""}
          onClick={() => setActiveTab("cancellation")}
        >
          Cancellation Policy
        </button>
      </div>

      <div className="policy-content">{renderContent()}</div>
    </div>
  );
};

export default PaymentPolicy;
