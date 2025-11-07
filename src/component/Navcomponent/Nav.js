import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

function Nav() {
  const [navContent, setNavContent] = useState();

  useEffect(() => {
    const interval = setInterval(() => {
      const role = localStorage.getItem("role");

      if (role === "admin") {
        setNavContent(
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <Link to="/admin">
                <li className="nav-item"><a className="nav-link">Admin Home</a></li>
              </Link>

              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle" id="navbarDropdown" role="button" data-bs-toggle="dropdown">Data Manager</a>
                <ul className="dropdown-menu">
                  <Link to="/manageuser"><li><a className="dropdown-item">Manage User</a></li></Link>
                  <Link to="/managecategory"><li><a className="dropdown-item">Manage Category</a></li></Link>
                  <Link to="/managesubcategory"><li><a className="dropdown-item">Manage SubCategory</a></li></Link>
                  <Link to="/manageproduct"><li><a className="dropdown-item">Manage Product</a></li></Link>
                  <Link to="/managecharity"><li><a className="dropdown-item">Manage Charity</a></li></Link>
                </ul>
              </li>

              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle" id="navbarDropdown2" role="button" data-bs-toggle="dropdown">Category</a>
                <ul className="dropdown-menu">
                  <Link to="/addcategory"><li><a className="dropdown-item">Add Category</a></li></Link>
                  <Link to="/addsubcategory"><li><a className="dropdown-item">Add Sub Category</a></li></Link>
                </ul>
              </li>

              <Link to="/changepassword"><li className="nav-item"><a className="nav-link">Change Password</a></li></Link>
              <Link to="/editprofile"><li className="nav-item"><a className="nav-link">Edit Profile</a></li></Link>
              <Link to="/logout"><li className="nav-item"><a className="nav-link">Logout</a></li></Link>
            </ul>
          </div>
        );
      } else if (role === "user") {
        setNavContent(
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <Link to="/user"><li className="nav-item"><a className="nav-link">User Home</a></li></Link>
              <Link to="/viewproduct"><li className="nav-item"><a className="nav-link">View Product</a></li></Link>
              <Link to="/changepassword"><li className="nav-item"><a className="nav-link">Change Password</a></li></Link>
              <Link to="/editprofile"><li className="nav-item"><a className="nav-link">Edit Profile</a></li></Link>
              <Link to="/charity"><li className="nav-item"><a className="nav-link">Charity</a></li></Link>
              <Link to="/addproduct"><li className="nav-item"><a className="nav-link">Add Product</a></li></Link>
              <Link to="/logout"><li className="nav-item"><a className="nav-link">Logout</a></li></Link>
            </ul>
          </div>
        );
      } else {
        setNavContent(
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <Link to="/"><li className="nav-item"><a className="nav-link">Home</a></li></Link>
              <Link to="/about"><li className="nav-item"><a className="nav-link">About</a></li></Link>
              <Link to="/service"><li className="nav-item"><a className="nav-link">Services</a></li></Link>
              <Link to="/contact"><li className="nav-item"><a className="nav-link">Contact</a></li></Link>
              <Link to="/register"><li className="nav-item"><a className="nav-link">Register</a></li></Link>
              <Link to="/login"><li className="nav-item"><a className="nav-link">Login</a></li></Link>
              <Link to="/liveauction"><li className="nav-item"><a className="nav-link">LiveAuction</a></li></Link>
            </ul>
          </div>
        );
      }
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-light sticky-top w-100 custom-navbar">
        <div className="container py-2">
          <a className="navbar-brand fw-bold d-flex align-items-center" href="#">
            <img
              src="./assets/img/logo-fff.png"
              alt="logo"
              style={{
                width: "60px",
                height: "50px",
                marginRight: "10px",
              }}
            />
            <span className="text-dark">Scrap Auction</span>
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          {navContent}
        </div>
      </nav>

      {/* 💙 Light Blue Custom Styles */}
      <style>{`
        .custom-navbar {
          background: linear-gradient(90deg, #b3e5fc, #81d4fa);
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
          transition: all 0.4s ease;
        }
        .nav-link {
          color: #004a7c !important;
          font-weight: 500;
          transition: color 0.3s ease, transform 0.2s;
        }
        .nav-link:hover {
          color: #01579b !important;
          transform: scale(1.05);
        }
        .dropdown-menu {
          border-radius: 10px;
          box-shadow: 0 4px 10px rgba(0,0,0,0.15);
        }
        .navbar-brand span {
          font-size: 1.3rem;
          letter-spacing: 1px;
        }
        .navbar-toggler {
          border-color: rgba(0,0,0,0.2);
        }
        .navbar-toggler-icon {
          background-color: rgba(0,0,0,0.5);
        }
      `}</style>
    </>
  );
}

export default Nav;
