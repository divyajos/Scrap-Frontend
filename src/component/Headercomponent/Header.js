function Header() {
  return (
    <>
      <div
        style={{
          background: "linear-gradient(135deg, #4facfe, #00f2fe)",
          color: "white",
          padding: "10px 0",
          fontSize: "14px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            padding: "0 20px",
          }}
        >
          {/* Social Links */}
          <div
            style={{
              display: "flex",
              gap: "15px",
              fontSize: "18px",
              flexWrap: "wrap",
            }}
          >
            {socialLink("#", "fab fa-instagram", "Instagram")}
            {socialLink("#", "fab fa-facebook-f", "Facebook")}
            {socialLink("#", "fab fa-linkedin-in", "LinkedIn")}
            {socialLink("#", "fab fa-github", "GitHub")}
            {socialLink("#", "fab fa-whatsapp", "WhatsApp")}
          </div>

          {/* Contact Info */}
          <div
            style={{
              marginTop: "5px",
              fontSize: "15px",
              textAlign: "right",
              fontWeight: "500",
              flex: "1",
              color: "white",
            }}
          >
            📞 <a href="tel:+911234567890" style={contactStyle}>+91-1234567890</a> | 📧{" "}
            <a href="mailto:info@example.com" style={contactStyle}>auction@gmail.com</a>
          </div>
        </div>
      </div>
    </>
  );
}

// Function to generate social icon links with hover effects
const socialLink = (href, iconClass, title) => (
  <a
    href={href}
    title={title}
    target="_blank"
    rel="noopener noreferrer"
    style={{
      color: "white",
      textDecoration: "none",
      transition: "all 0.3s ease",
    }}
    onMouseOver={(e) => {
      e.target.style.color = "#222";
      e.target.style.transform = "scale(1.2)";
    }}
    onMouseOut={(e) => {
      e.target.style.color = "white";
      e.target.style.transform = "scale(1)";
    }}
  >
    <i className={iconClass}></i>
  </a>
);

// Contact link style
const contactStyle = {
  color: "white",
  textDecoration: "none",
  transition: "0.3s",
};

export default Header;
