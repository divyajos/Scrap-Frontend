import axios from "axios";
import { useEffect, useState } from "react";
import { __userapiurl } from "../../API_URL";
import { useNavigate } from "react-router-dom";

function Editprofile() {
  const email = localStorage.getItem("email");
  const [user, setUser] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(__userapiurl + "fetch", { params: { email: email } })
      .then((response) => {
        setUser(response.data[0]);
      })
      .catch((error) => {
        console.log(error);
      });
  }, [email]);

  const handellsubmit = () => {
    navigate("/editprofilefield");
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
          Edit Profile
        </h2>

        <div style={{ marginBottom: "20px", lineHeight: "1.6", color: "#333" }}>
          <p><b>Reg.Id:</b> {user._id}</p>
          <p><b>Name:</b> {user.name}</p>
          <p><b>Email:</b> {user.email}</p>
          <p><b>Mobile:</b> {user.mobile}</p>
          <p><b>Address:</b> {user.address}</p>
          <p><b>City:</b> {user.city}</p>
          <p><b>Gender:</b> {user.gender}</p>
        </div>

        <button
          type="button"
          onClick={handellsubmit}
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
          Edit Profile
        </button>
      </div>
    </section>
  );
}

export default Editprofile;
