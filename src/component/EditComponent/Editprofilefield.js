import axios from "axios";
import { useState } from "react";
import { __userapiurl } from "../../API_URL";
import { useNavigate } from "react-router-dom";

function Editprofilefield() {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [gender, setGender] = useState("");
  const [output, setOutput] = useState("");
  const [email] = useState(localStorage.getItem("email"));
  const navigate = useNavigate();

  const handelupdate = () => {
    const update_details = {
      condition_obj: { email: email },
      content_obj: { name, mobile, address, city, gender },
    };

    axios
      .patch(__userapiurl + "update", update_details)
      .then((response) => {
        setOutput("✅ Profile updated successfully...");
        setTimeout(() => {
          navigate("/editprofile");
        }, 1000);
      })
      .catch((error) => {
        setOutput("❌ Update failed, please try again...");
      });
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
            fontSize: "28px",
            marginBottom: "20px",
            color: "#00796b",
          }}
        >
          Edit Your Profile
        </h2>

        {output && (
          <p
            style={{
              color: output.startsWith("✅") ? "green" : "red",
              marginBottom: "20px",
            }}
          >
            {output}
          </p>
        )}

        <form>
          <div style={{ marginBottom: "15px" }}>
            <label style={{ fontWeight: "bold" }}>Name:</label>
            <input
              type="text"
              style={inputStyle}
              placeholder="Enter Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label style={{ fontWeight: "bold" }}>Mobile:</label>
            <input
              type="number"
              style={inputStyle}
              placeholder="Enter Mobile"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label style={{ fontWeight: "bold" }}>Address:</label>
            <textarea
              rows="3"
              style={{ ...inputStyle, resize: "none" }}
              placeholder="Enter Address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label style={{ fontWeight: "bold" }}>City:</label>
            <select
              style={inputStyle}
              value={city}
              onChange={(e) => setCity(e.target.value)}
            >
              <option value="">-- Select City --</option>
              <option value="Indore">Indore</option>
              <option value="Dewas">Dewas</option>
              <option value="Ujjain">Ujjain</option>
            </select>
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label style={{ fontWeight: "bold", display: "block", marginBottom: "8px" }}>
              Gender:
            </label>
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

          <button
            type="button"
            onClick={handelupdate}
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
            Save
          </button>
        </form>
      </div>
    </section>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  fontSize: "14px",
  outline: "none",
  boxSizing: "border-box",
};

export default Editprofilefield;
