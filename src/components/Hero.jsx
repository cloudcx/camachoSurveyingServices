import React from "react";
import { siteContent } from "../data/content";

const Hero = () => {
  return (
    <section
      style={{
        padding: "4rem 2rem",
        textAlign: "center",
        background: "#f4f4f4",
      }}
    >
      <h1>{siteContent.hero.headline}</h1>
      <p style={{ fontSize: "1.2rem", color: "#555" }}>
        {siteContent.hero.subheadline}
      </p>
      <button
        style={{ padding: "10px 20px", marginTop: "20px", cursor: "pointer" }}
      >
        {siteContent.hero.ctaText}
      </button>
    </section>
  );
};

export default Hero;
