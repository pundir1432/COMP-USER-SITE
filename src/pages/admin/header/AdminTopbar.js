import { useState } from "react";
import {
  FaBell,
  FaUserCircle,
  FaBars,
} from "react-icons/fa";
import { Dropdown } from "react-bootstrap";
import { getOwnerFromSession } from "../../../helpers/api/apiCore";
import { NavLink } from "react-router-dom";

const AdminTopbar = ({ onToggleSidebar, onToggleCollapse, sidebarCollapsed }) => {
  const user = getOwnerFromSession();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header
      className={`admin-topbar d-flex justify-content-between align-items-center px-3 px-md-4 py-2 ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}
      style={{ backgroundColor: "#fff" }}
    >
      {/* Mobile Hamburger Menu */}
      <button
        className="btn btn-link d-lg-none p-0 border-0 text-dark"
        onClick={onToggleSidebar}
        style={{ fontSize: "1.2rem" }}
      >
        <FaBars />
      </button>

      {/* Desktop Collapse Toggle */}
      <button
        className="btn btn-link d-none d-lg-block p-0 border-0 text-dark"
        onClick={onToggleCollapse}
        style={{ fontSize: "1.2rem" }}
      >
        <FaBars />
      </button>
    
    

      {/* User Dropdown + Bell Icon */}
      <div className="d-flex align-items-center gap-2 gap-md-4">
        <div
          className="d-flex rounded-circle align-items-center"
          style={{
            cursor: "pointer",
            backgroundColor: "#CBD6FF54",
            padding: "8px",
          }}
        >
          <FaBell className="text-muted" size={18} />
        </div>

        <Dropdown align="end" onToggle={(isOpen) => setIsOpen(isOpen)}>
          <Dropdown.Toggle
            variant="white"
            className="d-flex align-items-center gap-2 text-dark text-decoration-none p-0 border-0 shadow-none"
          >
            <div className="text-end d-none d-md-block">
              <div className="fw-semibold">
                {user?.name || "Danielle Campbell"}
              </div>
              <div className="text-muted small">
                {user?.role
                  .slice(0, 1)
                  .toUpperCase()
                  .concat(user?.role.slice(1)) || "Owner"}
              </div>
            </div>
            {user?.profilePic ? (
              <img
                src={user?.profilePic}
                alt="user"
                className="rounded-circle bg-secondary"
                width="40"
                height="40"
                loading="lazy"
              />
            ) : (
              <div className="bg-secondary rounded-circle">
                <FaUserCircle size={40} />
              </div>
            )}

          </Dropdown.Toggle>

          <Dropdown.Menu
            className="table-data fw-medium"
            style={{ color: "#374151", minWidth: "200px" }}
          >
            <Dropdown.Item as={NavLink} to="/admin/profile">
              Edit Profile
            </Dropdown.Item>
            <Dropdown.Item as={NavLink} to="/admin/customer-reviews">
              Review & Rating
            </Dropdown.Item>
            <Dropdown.Item as={NavLink} to="/admin/help-support">
              Help & Support
            </Dropdown.Item>
            <Dropdown.Item as={NavLink} to="/admin/privacy">
              Privacy
            </Dropdown.Item>
            <Dropdown.Item
              as={NavLink}
              to="/admin/login"
            >
              Logout
            </Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>
      </div>
    </header>
  );
};

export default AdminTopbar;
