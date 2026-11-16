import {React,useState} from "react";
import { Navbar, Container, Dropdown, Image } from "react-bootstrap";
import { FaUserCircle } from "react-icons/fa";
import { useAuth } from "../../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import {LogoutModal} from "../../Modal/LogoutModal";
import "./TopBar.css";
import { FaBars } from "react-icons/fa";
const Topbar = ({setIsSidebarOpen }) => {
   const { user ,logoutUser } = useAuth(); 
   const [showLogoutModal, setShowLogoutModal] = useState(false);
      const navigate = useNavigate();
  // Example user data (replace later with AuthContext)
  // const user = {
  //   name: "Sonali Vijaywargiya",
  //   role: "Admin",
  // };
  const handleLogout = () => {
    logoutUser();
    // navigate("/login");
  
};

  const handleEditProfile = () => {
    // Navigate to profile page
    //alert("Redirecting to Edit Profile...");
     navigate("/admin/edit-profile")
  };

  const handleChangePassword = () => {
     navigate("/admin/changepasswordadmin")
  };


  return (
    <Navbar expand="lg" className="topbar shadow-sm bg-white px-3">
      <Container fluid className="justify-content-between">
        <FaBars
        size={20}
        style={{ cursor: "pointer" }}
        onClick={() => setIsSidebarOpen(prev => !prev)}
      />

        {/* Left side */}
        <h5 className="m-0 text-primary fw-bold">Dashboard</h5>

        {/* Right side - User Section */}
        <Dropdown align="end">
          <Dropdown.Toggle
            variant="light"
            id="dropdown-user"
            className="d-flex align-items-center border-0 bg-transparent"
          >
            <FaUserCircle size={32} className="text-primary me-2" />
            <div className="text-start">
              <div className="fw-semibold text-dark">{user.username}</div>
              <small className="text-muted">{user.role}</small>
            </div>
          </Dropdown.Toggle>

          <Dropdown.Menu className="shadow-sm border-0 mt-2">
            {user.role !== "ROLE_SHG" && (
            <Dropdown.Item onClick={handleEditProfile}>
              ✏️ Edit Profile
            </Dropdown.Item>
            )}
             {user.role !== "ROLE_SHG" && <Dropdown.Divider />}
            {/* <Dropdown.Divider /> */}
             <Dropdown.Item onClick={handleChangePassword}>
              ✏️ Change Password
            </Dropdown.Item>
            <Dropdown.Divider />
            <Dropdown.Item onClick={() => setShowLogoutModal(true)} className="text-danger">
              🚪 Logout
            </Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>
      </Container>

        <LogoutModal
              show={showLogoutModal}
              onClose={() => setShowLogoutModal(false)}
              onConfirm={handleLogout}
            />
    </Navbar>
  );
};

export default Topbar;
