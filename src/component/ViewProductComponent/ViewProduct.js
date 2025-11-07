import { useEffect, useState } from "react";
import axios from "axios";
import { __categoryapiurl, __subcategoryapiurl } from "../../API_URL";
import { useNavigate } from "react-router-dom";

function ViewProduct() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);

  // Fetch categories
  useEffect(() => {
    axios
      .get(__categoryapiurl + "fetch")
      .then((res) => setCategories(res.data))
      .catch((err) => console.log("Category fetch error:", err));
  }, []);

  // Fetch subcategories
  useEffect(() => {
    axios
      .get(__subcategoryapiurl + "fetch")
      .then((res) => setSubcategories(res.data))
      .catch((err) => console.log("Subcategory fetch error:", err));
  }, []);

  const handleSubcategoryClick = (subcatnm) => {
    navigate(`/products/${subcatnm}`);
  };

  return (
    <section style={{ padding: "40px 20px", background: "#f0f4f8", minHeight: "100vh" }}>
      <div style={{ maxWidth: "1200px", margin: "auto" }}>
        <h2
          style={{
            textAlign: "center",
            fontSize: "2.5rem",
            marginBottom: "30px",
            background: "linear-gradient(90deg, #00c6ff, #0072ff)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            fontWeight: "bold",
          }}
        >
          🛒 View Products
        </h2>

        {/* Categories Grid */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", justifyContent: "center" }}>
          {categories.map((cat) => (
            <div
              key={cat._id}
              onClick={() => setSelectedCategory(cat.catnm)}
              style={{
                flex: "1 1 200px",
                maxWidth: "220px",
                background: selectedCategory === cat.catnm ? "linear-gradient(135deg, #667eea, #764ba2)" : "#fff",
                color: selectedCategory === cat.catnm ? "#fff" : "#333",
                padding: "20px",
                borderRadius: "12px",
                boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
                cursor: "pointer",
                textAlign: "center",
                transition: "0.3s",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = "scale(1.05)";
                e.currentTarget.style.boxShadow = "0 12px 30px rgba(0,0,0,0.2)";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.1)";
              }}
            >
              <h4>{cat.catnm}</h4>
              <p style={{ fontSize: "0.85rem", marginTop: "5px" }}>Click to view subcategories</p>
            </div>
          ))}
        </div>

        {/* Subcategories Grid */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "25px",
            justifyContent: "center",
            marginTop: "40px",
          }}
        >
          {subcategories
            .filter((sub) => sub.catnm === selectedCategory)
            .map((sub) => (
              <div
                key={sub._id}
                onClick={() => handleSubcategoryClick(sub.subcatnm)}
                style={{
                  flex: "1 1 250px",
                  maxWidth: "300px",
                  background: "#fff",
                  borderRadius: "15px",
                  boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
                  padding: "15px",
                  textAlign: "center",
                  cursor: "pointer",
                  transition: "0.3s",
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = "scale(1.05)";
                  e.currentTarget.style.boxShadow = "0 12px 35px rgba(0,0,0,0.2)";
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow = "0 8px 25px rgba(0,0,0,0.1)";
                }}
              >
                <img
                  src={`/assets/upload/subcaticon/${sub.subcaticon}`}
                  alt={sub.subcatnm}
                  style={{ width: "200px", height: "200px", objectFit: "cover", borderRadius: "12px" }}
                />
                <h5 style={{ marginTop: "15px", fontWeight: "bold" }}>{sub.subcatnm}</h5>
                <p style={{ fontSize: "0.9rem", color: "#555" }}>{sub.description}</p>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
}

export default ViewProduct;
