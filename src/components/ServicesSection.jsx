import React from "react";
import { siteContent } from "../data/content";

const ServicesSection = () => {
  return (
    <section
      id="services"
      style={{
        padding: "4rem 2rem",
        background: "#eaeaea",
        textAlign: "center",
      }}
    >
      <h2>{siteContent.services.title}</h2>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          flexWrap: "wrap",
          marginTop: "20px",
        }}
      >
        {siteContent.services.list.map((service) => (
          <div
            key={service.id}
            style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "8px",
              width: "250px",
              boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
            }}
          >
            <h3>{service.name}</h3>
            <p>{service.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
