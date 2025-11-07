import React from "react";

function Adminhome() {
  return (
    <section
      style={{
        minHeight: "100vh",
        padding: "40px 20px",
        background: "linear-gradient(135deg, #e0f7fa, #ffffff)",
      }}
    >
      <div
        style={{
          maxWidth: "950px",
          margin: "auto",
          background: "linear-gradient(135deg, #ffffff, #f3f9ff)",
          padding: "40px",
          borderRadius: "15px",
          boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
          textAlign: "justify",
          transition: "transform 0.3s ease, box-shadow 0.3s ease",
        }}
        onMouseOver={(e) => {
          e.currentTarget.style.transform = "scale(1.02)";
          e.currentTarget.style.boxShadow = "0 12px 40px rgba(0,0,0,0.2)";
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.transform = "scale(1)";
          e.currentTarget.style.boxShadow = "0 8px 25px rgba(0,0,0,0.1)";
        }}
      >
        <h2
          style={{
            fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
            background: "linear-gradient(90deg, #00c6ff, #0072ff)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            fontStyle: "italic",
            marginBottom: "20px",
            textAlign: "center",
            textShadow: "0px 0px 6px rgba(0,114,255,0.3)",
          }}
        >
          Welcome to Admin Home
        </h2>

        <p
          style={{
            fontSize: "clamp(1rem, 1.2vw, 1.1rem)",
            lineHeight: "1.7",
            color: "#333",
            textAlign: "justify",
            fontFamily: "'Roboto', sans-serif",
          }}
        >
          We help industries buy and sell scrap materials with ease. Our
          platform is fast, transparent, and trusted by thousands. Lorem ipsum
          dolor sit amet consectetur, adipisicing elit. Possimus, sed! Laborum
          quidem, nam repellat minima sit, incidunt, debitis voluptatibus fugit
          inventore iusto a in nulla voluptates deserunt error perspiciatis
          blanditiis dolore fugiat dicta. Dolores quasi obcaecati quis! ...
        </p>
      </div>
    </section>
  );
}

export default Adminhome;
