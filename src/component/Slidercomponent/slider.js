import React from "react";
import { motion } from "framer-motion";
import Typewriter from "typewriter-effect";

function Slider() {
  return (
    <>
      <section
        id="hero"
        className="hero section light-background"
        style={{
          position: "relative",
          overflow: "hidden",
          background: "linear-gradient(120deg, #e0f7fa, #ffffff, #b3e5fc)",
          animation: "gradientShift 6s ease infinite",
        }}
      >
        <div className="container" style={{ padding: "70px 20px" }}>
          <div
            className="row gy-4 justify-content-center justify-content-lg-between"
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
            }}
          >
            {/* Text Section */}
            <motion.div
              className="col-lg-5 order-2 order-lg-1"
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                textAlign: "center",
                marginBottom: "30px",
              }}
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
            >
              <motion.h1
                style={{
                  fontSize: "3.2rem",
                  fontWeight: "700",
                  lineHeight: "1.3",
                  fontFamily: "'Poppins', sans-serif",
                  background: "linear-gradient(90deg, #00c6ff, #0072ff)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  fontStyle: "italic",
                  textShadow: "0px 0px 8px rgba(0, 183, 255, 0.6)",
                  marginBottom: "20px",
                  letterSpacing: "1px",
                }}
                whileHover={{ scale: 1.03 }}
              >
                Scrap Auction <br /> Buy & Sell Scrap Easily
              </motion.h1>

              {/* Dynamic typing text */}
              <div
                style={{
                  color: "#01579b",
                  fontSize: "1.3rem",
                  fontWeight: "500",
                  marginBottom: "15px",
                }}
              >
                <Typewriter
                  options={{
                    strings: [
                      "Buy • Sell • Earn • Recycle ♻️",
                      "Live Auctions 🔥 Real Bidders 💰",
                      "Best Scrap Prices Near You 📦",
                    ],
                    autoStart: true,
                    loop: true,
                    delay: 60,
                  }}
                />
              </div>

              <p
                style={{
                  fontSize: "1.1rem",
                  color: "blue",
                  maxWidth: "600px",
                  margin: "0 auto 25px",
                  lineHeight: "1.7",
                  fontFamily: "'Roboto', sans-serif",
                  fontStyle: "italic",
                }}
              >
                “Industrial & electronic scrap at your fingertips — Bid, Sell,
                and Earn effortlessly!”
              </p>

              {/* Call to Action */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  background:
                    "linear-gradient(90deg, #00bcd4, #0288d1, #26c6da)",
                  border: "none",
                  color: "white",
                  padding: "12px 35px",
                  borderRadius: "30px",
                  fontSize: "1rem",
                  cursor: "pointer",
                  fontWeight: "600",
                  boxShadow: "0 5px 15px rgba(0, 188, 212, 0.4)",
                  transition: "all 0.4s ease",
                }}
              >
                🚀 Start Bidding Now
              </motion.button>
            </motion.div>

            {/* Image Section */}
            <motion.div
              className="col-lg-5 order-1 order-lg-2 hero-img"
              style={{ textAlign: "center" }}
              initial={{ opacity: 0, x: 80 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
            >
              <motion.img
                src="https://images.unsplash.com/photo-1581090700227-1e37b190418e?auto=format&fit=crop&w=1000&q=80"
                alt="Scrap Auction Hero"
                style={{
                  maxWidth: "100%",
                  height: "auto",
                  borderRadius: "15px",
                  boxShadow: "0 15px 40px rgba(0,0,0,0.25)",
                }}
                whileHover={{ scale: 1.05, rotate: 1 }}
                transition={{ type: "spring", stiffness: 120 }}
              />
            </motion.div>
          </div>
        </div>

        {/* Floating bubbles animation */}
        <ul className="bubbles">
          {Array(10)
            .fill()
            .map((_, i) => (
              <li key={i}></li>
            ))}
        </ul>

        <style>{`
          @keyframes gradientShift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          .bubbles {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            overflow: hidden;
            z-index: 0;
          }
          .bubbles li {
            position: absolute;
            list-style: none;
            display: block;
            width: 20px;
            height: 20px;
            background: rgba(0, 150, 255, 0.2);
            bottom: -150px;
            animation: float 20s infinite;
            border-radius: 50%;
          }
          .bubbles li:nth-child(1) { left: 25%; width: 80px; height: 80px; animation-delay: 0s; }
          .bubbles li:nth-child(2) { left: 10%; width: 20px; height: 20px; animation-delay: 2s; }
          .bubbles li:nth-child(3) { left: 70%; width: 20px; height: 20px; animation-delay: 4s; }
          .bubbles li:nth-child(4) { left: 40%; width: 60px; height: 60px; animation-delay: 6s; }
          .bubbles li:nth-child(5) { left: 65%; width: 20px; height: 20px; animation-delay: 8s; }
          @keyframes float {
            0% { transform: translateY(0) scale(1); opacity: 0.5; }
            50% { opacity: 1; }
            100% { transform: translateY(-1000px) scale(1.5); opacity: 0; }
          }
        `}</style>
      </section>
    </>
  );
}

export default Slider;
