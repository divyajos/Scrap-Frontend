import axios from "axios";
import { useState } from "react";
import { __userapiurl } from "../../API_URL";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [output, setOutput] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const userDetails = { email, password };

    try {
      const response = await axios.post(__userapiurl + "login", userDetails);
      const users = response.data.userDetails;

      localStorage.setItem("token", response.data.token);
      Object.keys(users).forEach((key) => {
        localStorage.setItem(key, users[key]);
      });

      users.role === "admin" ? navigate("/admin") : navigate("/user");
    } catch (error) {
      setOutput("❌ Invalid login, please try again.");
      setEmail("");
      setPassword("");
    }
  };

  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #a2d4f7, #d0e9ff)", // light blue background
        padding: "20px",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "35px 30px",
          borderRadius: "15px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
          maxWidth: "400px",
          width: "100%",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "25px",
            color: "#0077b6", // dark blue text
            fontWeight: "bold",
          }}
        >
          Login Here
        </h2>
        {output && (
          <p style={{ textAlign: "center", color: "red", marginBottom: "15px" }}>
            {output}
          </p>
        )}

        <form onSubmit={handleSubmit}>
          {/* Email Field */}
          <div style={{ marginBottom: "18px" }}>
            <label style={{ fontWeight: "bold", color: "#444" }}>Email</label>
            <input
              type="email"
              style={inputStyle}
              placeholder="Enter Email"
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              required
            />
            <small style={{ color: "#777" }}>
              We'll never share your email with anyone else.
            </small>
          </div>

          {/* Password Field */}
          <div style={{ marginBottom: "18px" }}>
            <label style={{ fontWeight: "bold", color: "#444" }}>
              Password
            </label>
            <input
              type="password"
              style={inputStyle}
              placeholder="Enter Password"
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              background: "linear-gradient(135deg, #4facfe, #00c6ff)", // light blue gradient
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
            Submit
          </button>
        </form>
      </div>
    </section>
  );
}

// Common input styling
const inputStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "6px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  fontSize: "14px",
  outline: "none",
  boxSizing: "border-box",
};

export default Login;
