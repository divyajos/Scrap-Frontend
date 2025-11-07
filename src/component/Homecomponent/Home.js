function Home() {
  return (
    <>
      <div
        style={{
          background: "linear-gradient(120deg, #e0f7fa, #ffffff)", // light blue background
          minHeight: "100vh",
          padding: "40px 20px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            maxWidth: "950px",
            background: "linear-gradient(135deg, #ffffff, #f3f9ff)", // soft white-blue card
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
              fontSize: "clamp(1.8rem, 3vw, 2.8rem)",
              background: "linear-gradient(90deg, #00c6ff, #0072ff)", // blue gradient heading
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              fontStyle: "italic",
              marginBottom: "20px",
              textShadow: "0px 0px 6px rgba(0,114,255,0.3)",
            }}
          >
            Welcome to Scrap Auction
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
            We help industries buy and sell scrap materials with ease. Our
            platform is <b>fast, transparent and trusted</b> by thousands of
            businesses worldwide. From <i>industrial waste</i> to{" "}
            <i>electronic scraps</i>, everything is available in one place for
            better recycling and profit.
            <br /> <br />
            Join us today and turn your scrap into <b>valuable opportunities ♻️</b>.
          </p>
        </div>
        

      </div>
    

      
    </>
  );
}

export default Home;
