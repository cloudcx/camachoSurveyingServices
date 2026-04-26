import React from "react";
import { Link } from "react-router-dom";
import { siteContent } from "../data/content";

const Navbar = () => {
  return (
    <nav
      style={{
        padding: "1rem",
        background: "#333",
        color: "#fff",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <Link
        to="/"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "15px",
          textDecoration: "none",
          color: "#fff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
          <img
            src={siteContent.sitelogo.photo}
            style={{ height: "40px", width: "auto", borderRadius: "0px" }}
          />
        </div>
      </Link>
      <div>
        <Link
          to="/about"
          style={{
            color: "#fff",
            margin: "0 15px",
            textDecoration: "none",
            fontWeight: "500",
          }}
        >
          About
        </Link>
        <Link
          to="/services"
          style={{
            color: "#fff",
            margin: "0 15px",
            textDecoration: "none",
            fontWeight: "500",
          }}
        >
          Services
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
