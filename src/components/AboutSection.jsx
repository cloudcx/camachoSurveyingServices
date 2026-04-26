import React from "react";
import { siteContent } from "../data/content";

const AboutSection = () => {
  return (
    <section
      id="about"
      style={{
        padding: "4rem 2rem",
        maxWidth: "800px",
        margin: "0 auto",
        textAlign: "center",
      }}
    >
      <h2>{siteContent.about.title}</h2>
      <p style={{ lineHeight: "1.6" }}>{siteContent.about.description}</p>
    </section>
  );
};

export default AboutSection;
