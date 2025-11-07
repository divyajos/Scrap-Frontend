import { use, useEffect, useState } from "react";
import axios from "axios";
import {
  __categoryapiurl,
  __subcategoryapiurl,
  __addproductapiurl,
} from "../../API_URL";

function AddProduct() {
  const [productnm, setProductnm] = useState("");
  const [catnm, setCatname] = useState("");
  const [subcatgorynm, setSubcatgorynm] = useState("");
  const [description, setDescription] = useState("");
  const [Output, setOutput] = useState("");
  const [category, setCategory] = useState([]);
  const [subcategory, setSubCategory] = useState([]);
  const [address, setAddress] = useState("");
  const [bidprice, setBidprice] = useState("");
  const [city, setCity] = useState("");
  const [date, setDate] = useState("");
  const [producticon, setProducticon] = useState(null);
  const [email] = useState(localStorage.getItem("email"));
  

  const handleFileChange = (event) => {
    setProducticon(event.target.files[0]);
  };

  useEffect(() => {
    axios
      .get(__categoryapiurl + "fetch")
      .then((res) => setCategory(res.data))
      .catch((err) => console.log(err));

    axios
      .get(__subcategoryapiurl + "fetch")
      .then((res) => setSubCategory(res.data))
      .catch((err) => console.log(err));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!productnm || !catnm || !subcatgorynm || !description || !bidprice || !city || !date  || !producticon ) {
      setOutput("❌ Please fill all fields and upload an image!");
      return;
    }

    const formData = new FormData();
    formData.append("productnm", productnm);
    formData.append("catnm", catnm);
    formData.append("subcatgorynm", subcatgorynm);
    formData.append("description", description);
    formData.append("address", address);
    formData.append("bidprice", bidprice);
    formData.append("city", city);
    formData.append("date", date);
    formData.append("email", email);
    formData.append("producticon", producticon);
    


    try {
      await axios.post(__addproductapiurl + "save", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      // Reset form
      setProductnm("");
      setCatname("");
      setSubcatgorynm("");
      setDescription("");
      setAddress("");
      setBidprice("");
      setCity("");
      setDate("");

      setProducticon(null);
      setOutput("✅ Product uploaded successfully!");
    } catch (err) {
      console.error(err);
      setOutput("❌ Failed to upload product");
    }
  };

  return (
    <section
      style={{
        minHeight: "100vh",
        padding: "40px 20px",
        background: "linear-gradient(135deg, #e0f7fa, #ffffff)",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "30px",
          borderRadius: "15px",
          boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
          width: "100%",
          maxWidth: "600px",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "20px",
            color: "#00796b",
          }}
        >
          Add Product
        </h2>

        {Output && (
          <p
            style={{
              textAlign: "center",
              color: Output.startsWith("✅") ? "green" : "red",
              marginBottom: "20px",
            }}
          >
            {Output}
          </p>
        )}

        <form onSubmit={handleSubmit}>
          {/* Product Name */}
          <div style={{ marginBottom: "15px" }}>
            <label style={{ fontWeight: "bold" }}>Product Name</label>
            <input
              type="text"
              style={inputStyle}
              placeholder="Enter product name"
              value={productnm}
              onChange={(e) => setProductnm(e.target.value)}
            />
          </div>

          {/* Category */}
          <div style={{ marginBottom: "15px" }}>
            <label style={{ fontWeight: "bold" }}>Select Category</label>
            <select
              style={inputStyle}
              value={catnm}
              onChange={(e) => setCatname(e.target.value)}
            >
              <option value="">-* Select *-</option>
              {category.map((row) => (
                <option key={row.catnm} value={row.catnm}>
                  {row.catnm}
                </option>
              ))}
            </select>
          </div>

          {/* Subcategory */}
          <div style={{ marginBottom: "15px" }}>
            <label style={{ fontWeight: "bold" }}>Select Sub Category</label>
            <select
              style={inputStyle}
              value={subcatgorynm}
              onChange={(e) => setSubcatgorynm(e.target.value)}
            >
              <option value="">-* Select Subcategory *-</option>
              {subcategory.map((sub) => (
                <option key={sub.subcatnm} value={sub.subcatnm}>
                  {sub.subcatnm}
                </option>
              ))}
            </select>
          </div>

          {/* Description */}
          <div style={{ marginBottom: "15px" }}>
            <label style={{ fontWeight: "bold" }}>Description</label>
            <textarea
              style={{ ...inputStyle, resize: "none" }}
              rows="3"
              placeholder="Enter Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {/* Base Price */}
          <div style={{ marginBottom: "15px" }}>
            <label style={{ fontWeight: "bold" }}>Base Price</label>
            <input
              type="number"
              step="0.01"
              style={inputStyle}
              value={bidprice}
              onChange={(e) => setBidprice(e.target.value)}
            />
          </div>

          {/* City */}
          <div style={{ marginBottom: "15px" }}>
            <label style={{ fontWeight: "bold" }}>City</label>
            <select
              style={inputStyle}
              value={city}
              onChange={(e) => setCity(e.target.value)}
            >
              <option value="">-- Select City --</option>
              <option value="Indore">Indore</option>
              <option value="Bhopal">Bhopal</option>
              <option value="Delhi">Delhi</option>
              <option value="Mumbai">Mumbai</option>
              <option value="Pune">Pune</option>
            </select>
          </div>

          {/* Address */}
          <div style={{ marginBottom: "15px" }}>
            <label style={{ fontWeight: "bold" }}>Address</label>
            <textarea
              style={{ ...inputStyle, resize: "none" }}
              rows="3"
              placeholder="Enter Address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>

          {/* Auction End Date */}
          <div style={{ marginBottom: "15px" }}>
            <label style={{ fontWeight: "bold" }}>Auction End Date</label>
            <input
              type="date"
              style={inputStyle}
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          {/* Upload Image */}
          <div style={{ marginBottom: "15px" }}>
            <label style={{ fontWeight: "bold" }}>Upload Image</label>
            <input type="file" style={inputStyle} onChange={handleFileChange} />
          </div>

         

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              background: "linear-gradient(135deg, #667eea, #764ba2)",
              color: "white",
              border: "none",
              borderRadius: "8px",
              fontSize: "16px",
              fontWeight: "bold",
              cursor: "pointer",
              transition: "0.3s",
            }}
            onMouseOver={(e) => (e.target.style.opacity = "0.9")}
            onMouseOut={(e) => (e.target.style.opacity = "1")}
          >
            Add Product
          </button>
        </form>
      </div>
    </section>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginTop: "5px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  fontSize: "14px",
  outline: "none",
  boxSizing: "border-box",
};

export default AddProduct;
