import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { __userapiurl } from "../../API_URL";

function ChangePassword() {
  const navigate = useNavigate();
  const [email] = useState(localStorage.getItem("email"));
  const [opassword, setOldPassword] = useState("");
  const [npassword, setNewPassword] = useState("");
  const [cnpassword, setConfirmNewPassword] = useState("");
  const [output, setOutput] = useState("");

  const handleSubmit = async () => {
    try {
      const response = await axios.get(__userapiurl + "fetch", {
        params: { email, password: opassword },
      });

      if (response.data.length === 0) {
        setOutput("❌ Invalid old password, please try again");
        setOldPassword("");
        return;
      }

      if (npassword !== cnpassword) {
        setOutput("❌ New & confirm password mismatch, please try again");
        setNewPassword("");
        setConfirmNewPassword("");
        return;
      }

      const update_details = {
        condition_obj: { email },
        content_obj: { password: cnpassword },
      };

      await axios.patch(__userapiurl + "update", update_details);
      alert("✅ Password updated successfully");
      navigate("/logout");
    } catch (err) {
      console.error(err);
      setOutput("❌ Something went wrong, please try again");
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
            color: "#00796b",
          }}
        >
          Change Password
        </h2>

        {output && (
          <p
            style={{
              textAlign: "center",
              color: output.startsWith("✅") ? "green" : "red",
              marginBottom: "20px",
            }}
          >
            {output}
          </p>
        )}

        <form>
          {/* Old Password */}
          <div style={{ marginBottom: "15px" }}>
            <label style={{ fontWeight: "bold" }}>Old Password</label>
            <input
              type="password"
              style={inputStyle}
              placeholder="Enter Old Password"
              value={opassword}
              onChange={(e) => setOldPassword(e.target.value)}
            />
          </div>

          {/* New Password */}
          <div style={{ marginBottom: "15px" }}>
            <label style={{ fontWeight: "bold" }}>New Password</label>
            <input
              type="password"
              style={inputStyle}
              placeholder="Enter New Password"
              value={npassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
          </div>

          {/* Confirm New Password */}
          <div style={{ marginBottom: "20px" }}>
            <label style={{ fontWeight: "bold" }}>Confirm New Password</label>
            <input
              type="password"
              style={inputStyle}
              placeholder="Confirm New Password"
              value={cnpassword}
              onChange={(e) => setConfirmNewPassword(e.target.value)}
            />
          </div>

          <button
            type="button"
            onClick={handleSubmit}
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

export default ChangePassword;
