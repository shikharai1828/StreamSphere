import React from "react";
import "./Pricing.css";

const Pricing = () => {
  const plans = [
    {
      name: "Basic",
      price: "₹199 / month",
      features: [
        "480p Quality",
        "1 Screen at a time",
        "Limited Movies & Series",
        "No Offline Downloads",
      ],
    },
    {
      name: "Standard",
      price: "₹499 / month",
      features: [
        "1080p Full HD",
        "2 Screens at a time",
        "Unlimited Movies & Series",
        "Offline Downloads",
      ],
      highlight: true, // This will be styled differently
    },
    {
      name: "Premium",
      price: "₹799 / month",
      features: [
        "4K Ultra HD + HDR",
        "4 Screens at a time",
        "Unlimited Movies & Series",
        "Offline Downloads",
      ],
    },
  ];

  return (
    <div className="pricing-page">
      <h1 className="pricing-title">Choose Your Plan</h1>
      <p className="pricing-subtitle">
        Watch anywhere. Cancel anytime.
      </p>

      <div className="pricing-container">
        {plans.map((plan, index) => (
          <div
            key={index}
            className={`pricing-card ${plan.highlight ? "highlight" : ""}`}
          >
            <h2>{plan.name}</h2>
            <p className="price">{plan.price}</p>
            <ul>
              {plan.features.map((feature, i) => (
                <li key={i}>{feature}</li>
              ))}
            </ul>
            <button className="pricing-btn">Subscribe</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Pricing;
