import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

function LiveAuction() {
  const [bids, setBids] = useState([
    {
      id: 1,
      name: "Iron Scrap Bundle",
      price: 1200,
      timeLeft: 45,
      image:
        "https://images.pexels.com/photos/3643728/pexels-photo-3643728.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: 2,
      name: "Copper Wire Scrap",
      price: 3000,
      timeLeft: 60,
      image:
        "https://images.pexels.com/photos/3735205/pexels-photo-3735205.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: 3,
      name: "Plastic Recyclables",
      price: 800,
      timeLeft: 75,
      image:
        "https://images.pexels.com/photos/802221/pexels-photo-802221.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: 4,
      name: "Aluminum Sheets",
      price: 1800,
      timeLeft: 90,
      image:
        "https://images.pexels.com/photos/1089306/pexels-photo-1089306.jpeg?auto=compress&cs=tinysrgb&w=800", // ✅ fixed aluminum photo
    },
  ]);

  // ⏱ Timer + live updates
  useEffect(() => {
    const interval = setInterval(() => {
      setBids((prevBids) =>
        prevBids.map((bid) => ({
          ...bid,
          timeLeft: bid.timeLeft > 0 ? bid.timeLeft - 1 : 0,
          price:
            bid.timeLeft > 0
              ? bid.price + Math.floor(Math.random() * 50)
              : bid.price,
        }))
      );
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleBid = (id) => {
    setBids((prevBids) =>
      prevBids.map((bid) =>
        bid.id === id ? { ...bid, price: bid.price + 100 } : bid
      )
    );
  };

  return (
    <div className="container my-5">
      <h2 className="text-center fw-bold mb-4 text-primary">
        🔥 Live Scrap Auctions
      </h2>

      <div className="row g-4">
        {bids.map((item) => (
          <div className="col-md-6 col-lg-3" key={item.id}>
            <motion.div
              className="card auction-card h-100 shadow-sm"
              whileHover={{ scale: 1.05 }}
            >
              <div className="card-body text-center">
                <img
                  src={item.image}
                  alt={item.name}
                  className="rounded mb-3 w-100"
                  style={{
                    height: "150px",
                    objectFit: "cover",
                    borderRadius: "12px",
                  }}
                />
                <h5 className="fw-bold text-dark">{item.name}</h5>
                <p className="text-secondary mb-2">
                  Current Bid:{" "}
                  <span className="fw-bold text-success">
                    ₹{item.price.toLocaleString()}
                  </span>
                </p>
                <p className="text-danger mb-3">
                  Time Left:{" "}
                  <span className="fw-bold">
                    {item.timeLeft > 0 ? `${item.timeLeft}s` : "Ended"}
                  </span>
                </p>
                <button
                  className="btn btn-primary btn-sm px-4"
                  onClick={() => handleBid(item.id)}
                  disabled={item.timeLeft === 0}
                >
                  {item.timeLeft > 0 ? "Place Bid" : "Closed"}
                </button>
              </div>
            </motion.div>
          </div>
        ))}
      </div>

      <style>{`
        .auction-card {
          border-radius: 15px;
          transition: all 0.4s ease;
          background: linear-gradient(180deg, #e1f5fe, #ffffff);
        }
        .auction-card:hover {
          box-shadow: 0 8px 20px rgba(0, 123, 255, 0.25);
        }
        .btn-primary {
          background-color: #0288d1;
          border: none;
          transition: 0.3s;
        }
        .btn-primary:hover {
          background-color: #0277bd;
        }
        h2 {
          background: linear-gradient(90deg, #0288d1, #26c6da);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
      `}</style>
    </div>
  );
}

export default LiveAuction;
