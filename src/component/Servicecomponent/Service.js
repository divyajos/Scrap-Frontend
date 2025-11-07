import React from "react";

function Service() {
  return (
    <section
      id="services"
      style={{
        padding: "60px 20px",
        background: "linear-gradient(to right, #e0f7fa, #ffffff)", // light blue bg
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          maxWidth: "950px",
          background: "linear-gradient(135deg, #ffffff, #f3f9ff)", // card style
          padding: "40px",
          borderRadius: "15px",
          boxShadow: "0 8px 30px rgba(0,0,0,0.1)",
          textAlign: "center",
          transition: "transform 0.3s ease, box-shadow 0.3s ease",
        }}
        onMouseOver={(e) => {
          e.currentTarget.style.transform = "scale(1.02)";
          e.currentTarget.style.boxShadow = "0 12px 40px rgba(0,0,0,0.2)";
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.transform = "scale(1)";
          e.currentTarget.style.boxShadow = "0 8px 30px rgba(0,0,0,0.1)";
        }}
      >
        <h2
          style={{
            fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
            background: "linear-gradient(90deg, #00c6ff, #0072ff)", // gradient heading
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            fontStyle: "italic",
            marginBottom: "20px",
            textShadow: "0px 0px 6px rgba(0,114,255,0.3)",
          }}
        >
          Our Services
        </h2>

        <p
          style={{
            fontSize: "clamp(1rem, 2vw, 1.2rem)",
            lineHeight: "1.7",
            color: "#333",
            textAlign: "justify",
            fontFamily: "'Roboto', sans-serif",
          }}
        >
          We provide industries with the best solutions to{" "}
          <b>buy and sell scrap materials</b> with ease. Our platform ensures{" "}
          <i>fast, transparent, and trusted</i> deals for thousands of clients.  
          <br /> <br />
          From <b>Auction Hosting</b> to <b>Scrap Collection</b> and{" "}
          <b>Logistics Support</b>, ScrapAuction makes the entire process{" "}
          <span style={{ color: "#0072ff", fontWeight: "600" }}>
            simple, reliable, and profitable ♻️
          </span>
          .
        </p>
      </div>
    </section>
  );
}

export default Service;
