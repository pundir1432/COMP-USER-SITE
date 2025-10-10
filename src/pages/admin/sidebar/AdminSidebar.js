import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect, useCallback } from "react";
import {
  FaTachometerAlt,
  FaCalendarAlt,
  FaChevronDown,
  FaChevronUp,
  FaEdit,
  FaUsersCog,
} from "react-icons/fa";
import { RiLogoutCircleLine, RiWallet3Line } from "react-icons/ri";
import { IoTennisballOutline } from "react-icons/io5";
import { getOwnerFromSession } from "../../../helpers/api/apiCore";

const AdminSidebar = ({ isOpen, onClose, isCollapsed }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const Owner = getOwnerFromSession();
  const ownerId = Owner?._id || Owner?.generatedBy;

  const [isBookingOpen, setBookingOpen] = useState(false);
  const [clubLogo, setClubLogo] = useState(null);
  const [hoveredItem, setHoveredItem] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const participatePaths = ["/admin/all-participated", "/admin/applyed", "/admin/add-participated"];

  useEffect(() => {
    if (participatePaths.includes(location.pathname)) {
      setBookingOpen(true);
    } else {
      setBookingOpen(false);
    }
  }, [location.pathname]);

  const linkClasses = ({ isActive }) =>
    `d-flex align-items-center px-4 py-2 my-1 text-decoration-none mx-3 rounded-2 cursor-pointer ${
      isActive ? "active-parent-link" : "bg-transparent"
    }`;

  const isDropdownActive = participatePaths.includes(location.pathname);

  const handleLogoChange = useCallback(
    (e) => {
      const file = e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onloadend = () => {
        setClubLogo(reader.result);
      };
      reader.readAsDataURL(file);
    },
    []
  );

  const handleNavigation = (path) => {
    navigate(path);
    if (window.innerWidth <= 768) {
      onClose();
    }
  };

  return (
    <aside
      className={`admin-sidebar text-white vh-100 d-flex flex-column ${isOpen ? "mobile-open" : ""} ${
        isCollapsed ? "collapsed" : ""
      }`}
      style={{
        width: isCollapsed ? "70px" : "250px",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      }}
    >
      <div
        className="d-flex align-items-center justify-content-center mb-2 pb-2"
        style={{ marginTop: "10px" }}
      >
        <div className={`position-relative ${isCollapsed ? "" : "me-3"}`}>
          {clubLogo ? (
            <img
              src={clubLogo}
              alt="Profile"
              className="rounded-circle"
              loading="lazy"
              style={{
                width: isCollapsed ? "60px" : window.innerWidth <= 768 ? "90px" : "110px",
                height: isCollapsed ? "60px" : window.innerWidth <= 768 ? "90px" : "110px",
                objectFit: "cover",
                cursor: "pointer",
                marginTop: "13px",
              }}
              onClick={() => handleNavigation("/admin/dashboard")}
            />
          ) : (
            <div className="bg-secondary rounded-circle p-2">
              <IoTennisballOutline
                size={isCollapsed ? 24 : window.innerWidth <= 768 ? 110 : 80}
              />
            </div>
          )}
          {(!isCollapsed || window.innerWidth <= 768) && (
            <label
              htmlFor="clubLogoUpload"
              className="position-absolute bottom-0 end-0 rounded-circle p-0"
              style={{
                width: window.innerWidth <= 768 ? "30px" : "25px",
                height: window.innerWidth <= 768 ? "30px" : "25px",
                backgroundColor: "rgba(255,255,255,0.3)",
                opacity: 0.8,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
            >
              <FaEdit
                style={{
                  color: "white",
                  fontSize: window.innerWidth <= 768 ? "16px" : "14px",
                }}
              />
            </label>
          )}
        </div>
        <input
          type="file"
          id="clubLogoUpload"
          accept="image/*"
          hidden
          onChange={handleLogoChange}
        />
      </div>

      <nav className="flex-grow-1 mt-2">
        {!isCollapsed && (
          <p className="px-4 py-0 mb-1" style={{ color: "rgba(255,255,255,0.7)" }}>
            MENU
          </p>
        )}
        
        <div
          className="position-relative"
          onMouseEnter={() =>
            isCollapsed && window.innerWidth > 768 && setHoveredItem("dashboard")
          }
          onMouseLeave={() => setHoveredItem(null)}
        >
          <NavLink
            to="/admin/dashboard"
            className={
              isCollapsed && window.innerWidth > 768
                ? "d-flex align-items-center justify-content-center py-3 my-1 text-decoration-none mx-2 rounded-2 cursor-pointer"
                : linkClasses
            }
            style={({ isActive }) => ({
              backgroundColor: isActive ? "rgba(255,255,255,0.2)" : "transparent",
              color: "#ffffff",
              fontSize: "15px",
              fontWeight: "500",
              fontFamily: "Poppins",
              boxShadow: isActive ? "0 4px 15px rgba(0,0,0,0.1)" : "none",
              minHeight: isCollapsed && window.innerWidth > 768 ? "48px" : "auto",
              width: isCollapsed && window.innerWidth > 768 ? "48px" : "auto",
              borderRadius: "8px",
            })}
            onClick={() => window.innerWidth <= 768 && onClose()}
          >
            <FaTachometerAlt
              className={isCollapsed && window.innerWidth > 768 ? "" : "me-4"}
              size={isCollapsed && window.innerWidth > 768 ? 18 : 20}
            />
            {(!isCollapsed || window.innerWidth <= 768) && "Dashboard"}
          </NavLink>
          {isCollapsed && window.innerWidth > 768 && hoveredItem === "dashboard" && (
            <div
              className="position-absolute px-2 py-1 rounded"
              style={{
                left: "75px",
                top: "50%",
                transform: "translateY(-50%)",
                zIndex: 1200,
                fontSize: "15px",
                fontWeight: "500",
                fontFamily: "Poppins",
                color: "#ffffff",
                backgroundColor: "rgba(0,0,0,0.8)",
                whiteSpace: "nowrap",
              }}
            >
              Dashboard
            </div>
          )}
        </div>

        <div
          className="position-relative"
          onMouseEnter={() => {
            if (isCollapsed && window.innerWidth > 768) {
              setHoveredItem("booking");
              setShowDropdown(true);
            }
          }}
          onMouseLeave={() => {
            setHoveredItem(null);
            if (isCollapsed && window.innerWidth > 768) setShowDropdown(false);
          }}
        >
          <button
            onClick={() => {
              if (!isCollapsed || window.innerWidth <= 768) {
                setBookingOpen((prev) => !prev);
              }
            }}
            className={`btn ${
              isCollapsed && window.innerWidth > 768
                ? "w-auto d-flex align-items-center justify-content-center py-3 my-1 text-decoration-none mx-2 rounded-2"
                : "w-75 d-flex align-items-center px-4 py-2 my-1 text-decoration-none mx-3 rounded-2"
            } ${isDropdownActive ? "active-parent-link" : "bg-transparent"}`}
            style={{
              backgroundColor: isDropdownActive ? "rgba(255,255,255,0.2)" : "transparent",
              color: "#ffffff",
              fontSize: "15px",
              fontWeight: "500",
              fontFamily: "Poppins",
              boxShadow: isDropdownActive ? "0 4px 15px rgba(0,0,0,0.1)" : "none",
              minHeight: isCollapsed && window.innerWidth > 768 ? "48px" : "auto",
              width: isCollapsed && window.innerWidth > 768 ? "48px" : "auto",
              borderRadius: "8px",
            }}
          >
            <div
              className={`d-flex align-items-center fs-6 ${
                isCollapsed && window.innerWidth > 768 ? "" : "w-100"
              }`}
            >
              <FaCalendarAlt
                className={isCollapsed && window.innerWidth > 768 ? "" : "me-4"}
                size={isCollapsed && window.innerWidth > 768 ? 18 : 20}
              />
              {(!isCollapsed || window.innerWidth <= 768) && "Participate"}
            </div>
            {(!isCollapsed || window.innerWidth <= 768) &&
              (isBookingOpen ? <FaChevronUp /> : <FaChevronDown />)}
          </button>

          {isCollapsed && window.innerWidth > 768 && showDropdown && (
            <div
              className="position-absolute"
              style={{
                left: "60px",
                top: "0",
                zIndex: 1100,
                backgroundColor: "rgba(0,0,0,0.9)",
                borderRadius: "8px",
                padding: "8px",
                minWidth: "150px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
              }}
              onMouseEnter={() => setShowDropdown(true)}
              onMouseLeave={() => setShowDropdown(false)}
            >
              <NavLink
                to="/admin/all-participated"
                className="d-block px-3 py-2 my-1 text-decoration-none rounded"
                style={({ isActive }) => ({
                  backgroundColor: isActive ? "rgba(255,255,255,0.2)" : "transparent",
                  color: "#ffffff",
                  fontSize: "15px",
                  fontWeight: "500",
                  fontFamily: "Poppins",
                  transition: "background-color 0.2s",
                  whiteSpace: "nowrap",
                })}
                onClick={() => {
                  setShowDropdown(false);
                  window.innerWidth <= 768 && onClose();
                }}
              >
                All Participated
              </NavLink>
              <NavLink
                to="/admin/applyed"
                className="d-block px-3 py-2 my-1 text-decoration-none rounded"
                style={({ isActive }) => ({
                  backgroundColor: isActive ? "rgba(255,255,255,0.2)" : "transparent",
                  color: "#ffffff",
                  fontSize: "15px",
                  fontWeight: "500",
                  fontFamily: "Poppins",
                  transition: "background-color 0.2s",
                  whiteSpace: "nowrap",
                })}
                onClick={() => {
                  setShowDropdown(false);
                  window.innerWidth <= 768 && onClose();
                }}
              >
                Applied
              </NavLink>
            </div>
          )}
        </div>

        {isBookingOpen && (!isCollapsed || window.innerWidth <= 768) && (
          <div className="ms-4 d-flex flex-column me-2">
            <NavLink
              to="/admin/all-participated"
              className={({ isActive }) =>
                `d-flex align-items-center px-4 py-2 my-1 text-decoration-none ${
                  isActive ? "active-child-link" : ""
                }`
              }
              style={({ isActive }) => ({
                backgroundColor: isActive ? "rgba(255,255,255,0.2)" : "transparent",
                color: "#ffffff",
                fontSize: "15px",
                fontWeight: "500",
                fontFamily: "Poppins",
                borderRadius: "8px",
                whiteSpace: "nowrap",
              })}
              onClick={() => window.innerWidth <= 768 && onClose()}
            >
              All Participated
            </NavLink>
            <NavLink
              to="/admin/applyed"
              className={({ isActive }) =>
                `d-flex align-items-center px-4 py-2 my-1 text-decoration-none ${
                  isActive ? "active-child-link" : ""
                }`
              }
              style={({ isActive }) => ({
                backgroundColor: isActive ? "rgba(255,255,255,0.2)" : "transparent",
                color: "#ffffff",
                fontSize: "15px",
                fontWeight: "500",
                fontFamily: "Poppins",
                borderRadius: "8px",
                whiteSpace: "nowrap",
              })}
              onClick={() => window.innerWidth <= 768 && onClose()}
            >
              Applied
            </NavLink>
          </div>
        )}

        <div
          className="position-relative"
          onMouseEnter={() =>
            isCollapsed && window.innerWidth > 768 && setHoveredItem("users")
          }
          onMouseLeave={() => setHoveredItem(null)}
        >
          <NavLink
            to="/admin/users"
            className={
              isCollapsed && window.innerWidth > 768
                ? "d-flex align-items-center justify-content-center py-3 my-1 text-decoration-none mx-2 rounded-2 cursor-pointer"
                : linkClasses
            }
            style={({ isActive }) => ({
              backgroundColor: isActive ? "rgba(255,255,255,0.2)" : "transparent",
              color: "#ffffff",
              fontSize: "15px",
              fontWeight: "500",
              fontFamily: "Poppins",
              boxShadow: isActive ? "0 4px 15px rgba(0,0,0,0.1)" : "none",
              minHeight: isCollapsed && window.innerWidth > 768 ? "48px" : "auto",
              width: isCollapsed && window.innerWidth > 768 ? "48px" : "auto",
              borderRadius: "8px",
            })}
            onClick={() => window.innerWidth <= 768 && onClose()}
          >
            <FaUsersCog
              className={isCollapsed && window.innerWidth > 768 ? "" : "me-4"}
              size={isCollapsed && window.innerWidth > 768 ? 18 : 20}
            />
            {(!isCollapsed || window.innerWidth <= 768) && "Users"}
          </NavLink>
        </div>

        <div
          className="position-relative"
          onMouseEnter={() =>
            isCollapsed && window.innerWidth > 768 && setHoveredItem("payments")
          }
          onMouseLeave={() => setHoveredItem(null)}
        >
          <NavLink
            to="/admin/payments"
            className={
              isCollapsed && window.innerWidth > 768
                ? "d-flex align-items-center justify-content-center py-3 my-1 text-decoration-none mx-2 rounded-2 cursor-pointer"
                : linkClasses
            }
            style={({ isActive }) => ({
              backgroundColor: isActive ? "rgba(255,255,255,0.2)" : "transparent",
              color: "#ffffff",
              fontSize: "15px",
              fontWeight: "500",
              fontFamily: "Poppins",
              boxShadow: isActive ? "0 4px 15px rgba(0,0,0,0.1)" : "none",
              minHeight: isCollapsed && window.innerWidth > 768 ? "48px" : "auto",
              width: isCollapsed && window.innerWidth > 768 ? "48px" : "auto",
              borderRadius: "8px",
            })}
            onClick={() => window.innerWidth <= 768 && onClose()}
          >
            <RiWallet3Line
              className={isCollapsed && window.innerWidth > 768 ? "" : "me-4"}
              size={isCollapsed && window.innerWidth > 768 ? 18 : 20}
            />
            {(!isCollapsed || window.innerWidth <= 768) && "Payment"}
          </NavLink>
        </div>

        <div
          className="position-relative"
          onMouseEnter={() =>
            isCollapsed && window.innerWidth > 768 && setHoveredItem("logout")
          }
          onMouseLeave={() => setHoveredItem(null)}
        >
          <NavLink
            to="/admin/login"
            className={
              isCollapsed && window.innerWidth > 768
                ? "d-flex align-items-center justify-content-center py-3 my-1 text-decoration-none mx-2 rounded-2 cursor-pointer"
                : linkClasses
            }
            style={({ isActive }) => ({
              backgroundColor: isActive ? "rgba(255,255,255,0.2)" : "transparent",
              color: "#ffffff",
              fontSize: "15px",
              fontWeight: "500",
              fontFamily: "Poppins",
              boxShadow: isActive ? "0 4px 15px rgba(0,0,0,0.1)" : "none",
              minHeight: isCollapsed && window.innerWidth > 768 ? "48px" : "auto",
              width: isCollapsed && window.innerWidth > 768 ? "48px" : "auto",
              borderRadius: "8px",
            })}
            onClick={() => {
              navigate('/admin/login');
              window.innerWidth <= 768 && onClose();
            }}
          >
            <RiLogoutCircleLine
              className={isCollapsed && window.innerWidth > 768 ? "" : "me-4"}
              size={isCollapsed && window.innerWidth > 768 ? 18 : 20}
            />
            {(!isCollapsed || window.innerWidth <= 768) && "Log out"}
          </NavLink>
        </div>
      </nav>
    </aside>
  );
};

export default AdminSidebar;