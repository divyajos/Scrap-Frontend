import axios from "axios";
import { useState } from "react";
import { __userapiurl } from "../../API_URL";

function Register() {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [gender, setGender] = useState("");
  const [output, setOutput] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const userDetails = { name, mobile, address, email, password, city, gender };

    try {
      await axios.post(__userapiurl + "save", userDetails);
      setOutput("✅ User registered successfully!");
      setName("");
      setMobile("");
      setEmail("");
      setPassword("");
      setAddress("");
      setCity("");
      setGender("");
    } catch (error) {
      setOutput("❌ User registration failed, please try again...");
    }
  };

  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #89f7fe, #66a6ff)", // light blue gradient
        padding: "20px",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "35px",
          borderRadius: "18px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
          maxWidth: "500px",
          width: "100%",
          animation: "fadeIn 1s ease-in-out",
        }}
      >
        <h2
  style={{
    textAlign: "center",
    marginBottom: "25px",
    color: "#0077b6", // dark blue for theme
    fontSize: "28px",
    fontWeight: "bold",
  }}
>
  Register Here
</h2>

        <p
          style={{
            textAlign: "center",
            color: output.includes("✅") ? "green" : "red",
            marginBottom: "15px",
            fontWeight: "500",
          }}
        >
          {output}
        </p>

        <form onSubmit={handleSubmit}>
          {/* Name */}
          <div style={{ marginBottom: "15px" }}>
            <label style={labelStyle}>Name:</label>
            <input
              type="text"
              style={inputStyle}
              placeholder="Enter Name"
              onChange={(e) => setName(e.target.value)}
              value={name}
              required
            />
          </div>

          {/* Email */}
          <div style={{ marginBottom: "15px" }}>
            <label style={labelStyle}>Email:</label>
            <input
              type="email"
              style={inputStyle}
              placeholder="Enter Email"
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              required
            />
          </div>

          {/* Password */}
          <div style={{ marginBottom: "15px" }}>
            <label style={labelStyle}>Password:</label>
            <input
              type="password"
              style={inputStyle}
              placeholder="Enter Password"
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              required
            />
          </div>

          {/* Mobile */}
          <div style={{ marginBottom: "15px" }}>
            <label style={labelStyle}>Mobile:</label>
            <input
              type="number"
              style={inputStyle}
              placeholder="Enter Mobile Number"
              onChange={(e) => setMobile(e.target.value)}
              value={mobile}
              required
            />
          </div>

          {/* Address */}
          <div style={{ marginBottom: "15px" }}>
            <label style={labelStyle}>Address:</label>
            <textarea
              style={{ ...inputStyle, resize: "none" }}
              rows="3"
              placeholder="Enter Address"
              onChange={(e) => setAddress(e.target.value)}
              value={address}
              required
            />
          </div>

          {/* City */}
          <div style={{ marginBottom: "15px" }}>
            <label style={labelStyle}>City:</label>
            <select
              style={inputStyle}
              onChange={(e) => setCity(e.target.value)}
              value={city}
              required
            >
              <option value="">Select City</option>
              <option value="Indore">Indore</option>
              <option value="Dewas">Dewas</option>
              <option value="Ujjain">Ujjain</option>
            </select>
          </div>

          {/* Gender */}
          <div style={{ marginBottom: "20px" }}>
            <label style={{ ...labelStyle, display: "block" }}>Gender:</label>
            <label style={{ marginRight: "15px" }}>
              <input
                type="radio"
                value="male"
                checked={gender === "male"}
                onChange={(e) => setGender(e.target.value)}
              />{" "}
              Male
            </label>
            <label>
              <input
                type="radio"
                value="female"
                checked={gender === "female"}
                onChange={(e) => setGender(e.target.value)}
              />{" "}
              Female
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              background: "linear-gradient(135deg, #4facfe, #00f2fe)",
              color: "white",
              border: "none",
              borderRadius: "10px",
              fontSize: "16px",
              fontWeight: "bold",
              cursor: "pointer",
              transition: "0.3s",
            }}
            onMouseOver={(e) => (e.target.style.opacity = "0.9")}
            onMouseOut={(e) => (e.target.style.opacity = "1")}
          >
            Submit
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

const labelStyle = {
  fontWeight: "600",
  color: "#333",
};

export default Register;
