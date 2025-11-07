import { useEffect, useState } from "react";
import axios from 'axios';
import { __categoryapiurl, __subcategoryapiurl } from "../../API_URL";

function AddSubCategory() {
  const [file, setFile] = useState(null);
  const [catnm, setCatname] = useState("");
  const [subcatgorynm, setSubcatgorynm] = useState("");
  const [description, setDescription] = useState("");
  const [Output, setOutput] = useState("");
  const [category, setCategory] = useState([]);

  const handleChange = (event) => {
    setFile(event.target.files[0]);
  };

  useEffect(() => {
    axios.get(__categoryapiurl + "fetch")
      .then((response) => setCategory(response.data))
      .catch((error) => console.log(error));
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!catnm || !subcatgorynm || !description || !file) {
      setOutput("❌ Please fill all fields and select an icon!");
      return;
    }
    const formData = new FormData();
    formData.append('catnm', catnm);
    formData.append('subcatnm', subcatgorynm);
    formData.append('description', description);
    formData.append('subcaticon', file);

    try {
      await axios.post(__subcategoryapiurl + "save", formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setCatname("");
      setSubcatgorynm("");
      setDescription("");
      setFile(null);
      setOutput("✅ Subcategory uploaded successfully!");
    } catch (error) {
      setOutput("❌ Failed to upload subcategory, please try again.");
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
          maxWidth: "500px",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "20px", color: "#00796b" }}>
          Add Subcategory
        </h2>

        {Output && (
          <p style={{ textAlign: "center", color: Output.startsWith("✅") ? "green" : "red", marginBottom: "20px" }}>
            {Output}
          </p>
        )}

        <form onSubmit={handleSubmit}>
          {/* Category Select */}
          <div style={{ marginBottom: "15px" }}>
            <label style={{ fontWeight: "bold" }}>Select Category:</label>
            <select
              style={inputStyle}
              value={catnm}
              onChange={(e) => setCatname(e.target.value)}
              required
            >
              <option value="">-* Select *-</option>
              {category.map((row) => (
                <option key={row.catnm} value={row.catnm}>{row.catnm}</option>
              ))}
            </select>
          </div>

          {/* Subcategory Name */}
          <div style={{ marginBottom: "15px" }}>
            <label style={{ fontWeight: "bold" }}>Subcategory Name:</label>
            <input
              type="text"
              style={inputStyle}
              placeholder="Enter Subcategory Name"
              value={subcatgorynm}
              onChange={(e) => setSubcatgorynm(e.target.value)}
              required
            />
          </div>

          {/* Description */}
          <div style={{ marginBottom: "15px" }}>
            <label style={{ fontWeight: "bold" }}>Description:</label>
            <textarea
              style={{ ...inputStyle, resize: "none" }}
              rows="3"
              placeholder="Enter Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          {/* Icon Upload */}
          <div style={{ marginBottom: "15px" }}>
            <label style={{ fontWeight: "bold" }}>Subcategory Icon:</label>
            <input
              type="file"
              style={{ ...inputStyle, padding: "5px" }}
              onChange={handleChange}
              required
            />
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
            Add Subcategory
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

export default AddSubCategory;
