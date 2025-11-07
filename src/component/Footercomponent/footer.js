function Footer() {
  return (
    <>
      <footer
        style={{
          backgroundColor: "#f9f9f9", // light background
          color: "#333", // dark text
          padding: "40px 20px",
          marginTop: "40px",
          fontFamily: "Arial, sans-serif",
        }}
      >
        {/* Main Footer Content */}
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "flex",
            flexWrap: "wrap",
            gap: "30px",
            justifyContent: "space-between",
          }}
        >
          {/* Contact Form */}
          <div style={{ flex: "1 1 250px", minWidth: "250px" }}>
            <h5 style={{ color: "#0072ff", marginBottom: "15px" }}>Contact Us</h5>
            <form>
              <input
                type="text"
                placeholder="Your Name"
                required
                style={{
                  width: "100%",
                  padding: "8px",
                  marginBottom: "10px",
                  borderRadius: "5px",
                  border: "1px solid #ccc",
                  fontSize: "14px",
                }}
              />
              <input
                type="email"
                placeholder="Your Email"
                required
                style={{
                  width: "100%",
                  padding: "8px",
                  marginBottom: "10px",
                  borderRadius: "5px",
                  border: "1px solid #ccc",
                  fontSize: "14px",
                }}
              />
              <textarea
                rows="3"
                placeholder="Your Message"
                required
                style={{
                  width: "100%",
                  padding: "8px",
                  marginBottom: "10px",
                  borderRadius: "5px",
                  border: "1px solid #ccc",
                  fontSize: "14px",
                }}
              ></textarea>
              <input
                type="submit"
                value="Send"
                style={{
                  width: "100%",
                  padding: "8px",
                  border: "none",
                  borderRadius: "5px",
                  backgroundColor: "#0072ff",
                  color: "#fff",
                  cursor: "pointer",
                  fontWeight: "bold",
                  fontSize: "14px",
                }}
                onMouseOver={(e) => (e.target.style.backgroundColor = "#0056cc")}
                onMouseOut={(e) => (e.target.style.backgroundColor = "#0072ff")}
              />
            </form>
          </div>

          {/* Quick Links */}
          <div style={{ flex: "1 1 150px", minWidth: "150px" }}>
            <h5 style={{ color: "#0072ff", marginBottom: "15px" }}>Quick Links</h5>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {["Home", "About", "Services"].map((link, index) => (
                <li key={index} style={{ marginBottom: "8px" }}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    style={{
                      color: "#555",
                      textDecoration: "none",
                      fontSize: "14px",
                    }}
                    onMouseOver={(e) => (e.target.style.color = "#0072ff")}
                    onMouseOut={(e) => (e.target.style.color = "#555")}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div style={{ flex: "1 1 150px", minWidth: "150px" }}>
            <h5 style={{ color: "#0072ff", marginBottom: "15px" }}>Services</h5>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {["Auction Hosting", "Scrap Collection", "Logistics Support"].map(
                (service, index) => (
                  <li key={index} style={{ marginBottom: "8px" }}>
                    <a
                      href="#"
                      style={{
                        color: "#555",
                        textDecoration: "none",
                        fontSize: "14px",
                      }}
                      onMouseOver={(e) => (e.target.style.color = "#0072ff")}
                      onMouseOut={(e) => (e.target.style.color = "#555")}
                    >
                      {service}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact Info */}
          <div style={{ flex: "1 1 200px", minWidth: "200px" }}>
            <h5 style={{ color: "#0072ff", marginBottom: "15px" }}>Contact Info</h5>
            <p style={{ fontSize: "14px", margin: "5px 0" }}>📍 Indore, India</p>
            <p style={{ fontSize: "14px", margin: "5px 0" }}>📞 +91-1234567890</p>
            <p style={{ fontSize: "14px", margin: "5px 0" }}>✉ info@scrapauction.com</p>
          </div>
        </div>

        {/* Bottom Footer */}
        <div
          style={{
            borderTop: "1px solid #ddd",
            marginTop: "20px",
            paddingTop: "10px",
            textAlign: "center",
            fontSize: "14px",
            color: "#666",
          }}
        >
          © 2025 Scrap Auction. All Rights Reserved.
        </div>
      </footer>
    </>
  );
}

export default Footer;
