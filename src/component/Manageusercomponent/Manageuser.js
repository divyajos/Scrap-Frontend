import axios from 'axios';
import { useEffect, useState } from 'react';
import { __userapiurl } from '../../API_URL';
import { useNavigate } from 'react-router-dom';

function Manageuser() {
  const navigate = useNavigate();
  const [user, setUser] = useState([]);

  useEffect(() => {
    axios
      .get(__userapiurl + "fetch", { params: { role: 'user' } })
      .then((response) => {
        setUser(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  const changestatususer = (_id, s) => {
    if (s === "verify") {
      const user_Details = { condition_obj: { _id }, content_obj: { status: 1 } };
      axios.patch(__userapiurl + "update", user_Details).then(() => {
        alert("User verified successfully");
        navigate("/manageuser");
      });
    } else if (s === "block") {
      const user_Details = { condition_obj: { _id }, content_obj: { status: 0 } };
      axios.patch(__userapiurl + "update", user_Details).then(() => {
        alert("User blocked successfully");
        navigate("/manageuser");
      });
    } else {
      const Delete_Details = { data: { _id } };
      axios.delete(__userapiurl + "delete", Delete_Details).then(() => {
        alert("User deleted successfully");
        navigate("/manageuser");
      });
    }
  };

  return (
    <section
      style={{
        minHeight: "100vh",
        padding: "40px 20px",
        background: "linear-gradient(135deg, #e0f7fa, #ffffff)",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "30px",
          borderRadius: "15px",
          boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
          maxWidth: "1200px",
          margin: "auto",
        }}
      >
        <h2
          style={{
            fontSize: "28px",
            marginBottom: "20px",
            color: "#00796b",
            textAlign: "center",
          }}
        >
          Manage Users
        </h2>

        <div style={{ overflowX: "auto" }}>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              textAlign: "center",
              fontSize: "14px",
            }}
          >
            <thead
              style={{
                background: "#00796b",
                color: "white",
              }}
            >
              <tr>
                <th>Id</th>
                <th>Name</th>
                <th>Email</th>
                <th>Password</th>
                <th>Mobile</th>
                <th>Address</th>
                <th>City</th>
                <th>Gender</th>
                <th>Info</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {user.map((row) => (
                <tr key={row._id} style={{ borderBottom: "1px solid #ccc" }}>
                  <td>{row._id}</td>
                  <td>{row.name}</td>
                  <td>{row.email}</td>
                  <td>{row.password}</td>
                  <td>{row.mobile}</td>
                  <td>{row.address}</td>
                  <td>{row.city}</td>
                  <td>{row.gender}</td>
                  <td>{row.info}</td>
                  <td style={{ color: row.status === 1 ? "green" : "orange" }}>
                    {row.status === 1 ? "Verified" : "Blocked"}
                  </td>
                  <td>
                    <span
                      onClick={() =>
                        changestatususer(row._id, row.status === 1 ? "block" : "verify")
                      }
                      style={{
                        cursor: "pointer",
                        color: "#00796b",
                        display: "block",
                        marginBottom: "5px",
                      }}
                    >
                      Change Status
                    </span>
                    <span
                      onClick={() => changestatususer(row._id, "delete")}
                      style={{ cursor: "pointer", color: "red" }}
                    >
                      Delete
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default Manageuser;
