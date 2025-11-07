import React from "react";

function Contact() {
  return (
    <section
      id="contact"
      style={{
        padding: "60px 20px",
        background: "linear-gradient(to right, #e0f7fa, #ffffff)", // light blue bg
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
      }}
    >
      <div
        style={{
          maxWidth: "650px",
          width: "100%",
          background: "linear-gradient(135deg, #ffffff, #f3f9ff)",
          padding: "40px",
          borderRadius: "15px",
          boxShadow: "0 8px 30px rgba(0,0,0,0.1)",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
            background: "linear-gradient(90deg, #00c6ff, #0072ff)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            fontStyle: "italic",
            marginBottom: "25px",
            textShadow: "0px 0px 6px rgba(0,114,255,0.3)",
          }}
        >
          Contact Us
        </h2>

        <form
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "15px",
          }}
        >
          <input
            type="text"
            placeholder="Your Name"
            required
            style={{
              padding: "12px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              fontSize: "15px",
              outline: "none",
              transition: "all 0.3s ease",
            }}
            onFocus={(e) => (e.target.style.border = "1px solid #0072ff")}
            onBlur={(e) => (e.target.style.border = "1px solid #ccc")}
          />

          <input
            type="email"
            placeholder="Your Email"
            required
            style={{
              padding: "12px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              fontSize: "15px",
              outline: "none",
              transition: "all 0.3s ease",
            }}
            onFocus={(e) => (e.target.style.border = "1px solid #0072ff")}
            onBlur={(e) => (e.target.style.border = "1px solid #ccc")}
          />

          <textarea
            placeholder="Your Message"
            rows="5"
            required
            style={{
              padding: "12px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              fontSize: "15px",
              outline: "none",
              transition: "all 0.3s ease",
            }}
            onFocus={(e) => (e.target.style.border = "1px solid #0072ff")}
            onBlur={(e) => (e.target.style.border = "1px solid #ccc")}
          ></textarea>

          <button
            type="submit"
            style={{
              padding: "14px",
              border: "none",
              background: "linear-gradient(90deg, #00c6ff, #0072ff)",
              color: "white",
              fontWeight: "bold",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "16px",
              transition: "all 0.3s ease",
            }}
            onMouseOver={(e) => {
              e.target.style.transform = "scale(1.05)";
              e.target.style.boxShadow = "0 6px 20px rgba(0, 114, 255, 0.4)";
            }}
            onMouseOut={(e) => {
              e.target.style.transform = "scale(1)";
              e.target.style.boxShadow = "none";
            }}
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
