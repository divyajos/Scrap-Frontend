import axios from 'axios';
import { useState } from 'react';
import { __categoryapiurl } from '../../API_URL';

function AddCategory() {
  const [file, setFile] = useState(null);
  const [catName, setCatName] = useState("");
  const [output, setOutput] = useState("");

  const handleChange = (event) => {
    setFile(event.target.files[0]);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!catName || !file) {
      setOutput("❌ Please provide category name and icon!");
      return;
    }
    const formData = new FormData();
    formData.append('catnm', catName);
    formData.append('caticon', file);

    try {
      await axios.post(__categoryapiurl + "save", formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setCatName("");
      setFile(null);
      setOutput("✅ Category Added Successfully!");
    } catch (error) {
      setOutput("❌ Failed to add category, please try again.");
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
        <h2
          style={{
            textAlign: "center",
            marginBottom: "20px",
            fontSize: "28px",
            color: "#00796b",
          }}
        >
          Add Category <span style={{ color: "#00bcd4", textTransform: "uppercase" }}>Here!!!</span>
        </h2>

        {output && (
          <p style={{ textAlign: "center", color: output.startsWith("✅") ? "green" : "red", marginBottom: "20px" }}>
            {output}
          </p>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "15px" }}>
            <label style={{ fontWeight: "bold" }}>Category Name:</label>
            <input
              type="text"
              style={inputStyle}
              value={catName}
              onChange={(e) => setCatName(e.target.value)}
              placeholder="Enter Category Name"
              required
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label style={{ fontWeight: "bold" }}>Category Icon:</label>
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
            Add Category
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

export default AddCategory;
