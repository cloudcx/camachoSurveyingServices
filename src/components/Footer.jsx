import React from "react";
import { siteContent } from "../data/content";

const Footer = () => {
  return (
    <footer
      style={{
        padding: "2rem",
        textAlign: "center",
        background: "#333",
        color: "#fff",
        marginTop: "auto",
      }}
    >
      <p>{siteContent.footer.text}</p>
    </footer>
  );
};

export default Footer;
