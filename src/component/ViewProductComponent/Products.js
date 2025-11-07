import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { __productapiurl } from "../../API_URL";

function Products() {
  const { subcatnm } = useParams();
  const [useremail] = useState(localStorage.getItem("email"));
  const [productDetails, setProductDetails] = useState([]);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [bidValues, setBidValues] = useState({}); // ✅ har product ka bid store hoga

  useEffect(() => {
    axios
      .get(__productapiurl + "fetch", { params: { subcatgorynm: subcatnm } })
      .then((response) => {
        console.log("✅ Fetched products:", response.data);
        setProductDetails(response.data);
      })
      .catch((error) => {
        console.log("❌ Fetch error:", error);
      });
  }, [subcatnm]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const getCountdown = (date) => {
    const diff = new Date(date) - currentTime;
    if (diff <= 0) return "Auction Ended";

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / (1000 * 60)) % 60);
    const s = Math.floor((diff / 1000) % 60);

    return `${d}d ${h}h ${m}m ${s}s`;
  };

  // ✅ Auction check function
  const isAuctionEnded = (date) => {
    return new Date(date) - currentTime <= 0;
  };

  // ✅ Bid place handler
  const handleBidPlace = (prod) => {
    if (!bidValues[prod._id]) {
      alert("⚠️ Please enter your bid amount");
      return;
    }

    console.log("📤 Placing bid:", {
      productId: prod._id,
      productName: prod.productnm,
      useremail,
      bidAmount: bidValues[prod._id],
    });

    // Yaha API call karni hogi
    // axios.post(__productapiurl + "placebid", { ... })
  };

  return (
    <div className="container py-4">
      <h3 className="mb-4 text-center text-primary fw-bold">
        Products in {subcatnm} <br />
        <span className="fs-6 text-dark">UserEmail: {useremail}</span>
      </h3>

      <div className="row g-4">
        {productDetails.length > 0 ? (
          productDetails.map((prod, index) => {
            const auctionEnded = isAuctionEnded(prod.date);

            return (
              <div className="col-md-4" key={index}>
                <div className="card shadow-sm h-100">
                  <img
                    src={`/assets/upload/producticon/${prod.producticon}`}
                    alt={prod.productnm}
                    className="card-img-top"
                    style={{ height: "200px", objectFit: "cover" }}
                  />

                  <div className="card-body">
                    <h5 className="fw-bold">{prod.productnm}</h5>

                    <p className="text-muted mb-1">
                      <strong>Category:</strong> {prod.catnm} →{" "}
                      {prod.subcatgorynm}
                    </p>

                    <p className="mb-1">
                      <strong>Description:</strong> {prod.description}
                    </p>

                    <p className="mb-1">
                      <strong>Address:</strong> {prod.address}, {prod.city}
                    </p>

                    <p className="mb-1 text-primary fw-bold">
                      Base Price: ₹{prod.bidprice}
                    </p>

                    <p className="mb-1 text-success fw-bold">
                      Current Bid: ₹{prod.bidvalue}
                    </p>

                    <p className="mb-1 text-danger">
                      Auction End: {prod.date}
                    </p>

                    <p className="end-time">
                      <i className="bi bi-clock"></i> {getCountdown(prod.date)}
                    </p>

                    <input
                      type="number"
                      className="form-control mb-2"
                      placeholder="Enter your bid"
                      value={bidValues[prod._id] || ""}
                      onChange={(e) =>
                        setBidValues({
                          ...bidValues,
                          [prod._id]: e.target.value,
                        })
                      }
                      disabled={auctionEnded}
                    />

                    <button
                      className="btn btn-primary w-100"
                      onClick={() => handleBidPlace(prod)}
                      disabled={auctionEnded}
                    >
                      {auctionEnded ? "Auction Ended" : "Place Bid"}
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <p className="text-center">No Products Found</p>
        )}
      </div>
    </div>
  );
}

export default Products;
