import React from "react";
import Card from "./Components/Card";
import "./Components.css";

const Components = () => {
  const CardArr = [
    {
      id: "f1",
      image:
        "https://assets.paystack.com/assets/img/content/Collect-Payments-for-Multiple-Channels-1.1.gif",
      titleOne: "Delight customers with a seamless payments experience",
      position: "row",
      descriptionOne:
        "Give your customers the gift of modern, frictionless, painless payments. Integrate Paystack once and let your customers pay you however they want.",
      
      benefitOne: [
        "Card",
        "Bank Account",
        "Bank transfer",
        "USSD",
      ],

      benefitTwo: [
        "Apple Pay",
        "Visa QR",
        "Mobile money",
        "POS",
      ],

      
      titleTwo: "Enjoy phenomenal transaction success rates",
      descriptionTwo: "We automatically route payments through the most optimal channels, ensuring the highest transaction success rates in the market.",
      link: "https://paystack.com/success-rates",
      layout:"row"
    },
    {
      id: "f2",
      title:
        "Build custom payments experiences with well-documented APIs",
      position: "row-reverse",
      description:
        "Developers love our thorough, well-documented APIs that let you to build everything from simple weekend projects, to complex financial products serving hundreds of thousands of customers. If you can imagine it, you can build it with Paystack.",
      image:
        "https://assets.paystack.com/assets/img/content/_800x714_crop_center-center_82_line/Robust-Suite-of-APIs-Opt.png",
      benefits: [
        "Collect one-time and recurring payments",
        "Make instant transfers",
        "Retrieve transaction data",
        "Verify customer identity",
      ],
      layout:"row-reverse"
    },
    {
      id: "f3",
      title:
        "Protect yourself and your customers with advanced fraud detection",
      position: "row",
      description:
        "Paystack’s combination of automated and manual fraud systems protect you from fraudulent transactions and associated chargeback claims.",
      image:
        "https://assets.paystack.com/assets/video/content/Advanced-Fraud-Protection.mp4",
      titleTwo: "Detailed reporting for accounting, reconciliation, and audits",
      descriptionTwo: "Understand your customers’ purchase patterns and do easy reconciliations with a robust data Dashboard and easy exports.",
        layout:"row"
    },
  ];

  return (
    <div className="component_body">
      <div className="component_wrapper">
        <h2>Simple, easy payments</h2>
        <h4>Building a business is hard. Getting paid shouldn't be.</h4>

        {CardArr?.map((item) => (
          <Card key={item.id} data={item} />
        ))}
      </div>
    </div>
  );
};

export default Components;