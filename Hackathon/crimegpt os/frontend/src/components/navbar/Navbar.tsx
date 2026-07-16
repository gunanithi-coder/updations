import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { ROUTES } from "../../constants/routes";
import { 
  Shield, Menu, X, Bell, LogOut, User, Settings, Search, Sun, Moon,
  Users, UserCheck, Key, History
} from "lucide-react";

interface NavbarProps {
  isSidebarCollapsed: boolean;
  setIsSidebarCollapsed: (collapsed: boolean) => void;
  isMobileOpen: boolean;
  setIsMobileOpen: (open: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  isSidebarCollapsed,
  setIsSidebarCollapsed,
  isMobileOpen,
  setIsMobileOpen,
}) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Dropdown & UI States
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isDarkTheme, setIsDarkTheme] = useState(true);
  const [isAdminMenuOpen, setIsAdminMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const adminMenuRef = useRef<HTMLDivElement>(null);

  // Simulated notifications count
  const notificationCount = 3;

  // Handle outside click to close dropdowns
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsDropdownOpen(false);
      }
      if (adminMenuRef.current && !adminMenuRef.current.contains(e.target as Node)) {
        setIsAdminMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const handleLogout = () => {
    logout();
    navigate(ROUTES.LOGIN);
  };

  return (
    <header style={navbarStyle} className="glass-panel">
      {/* Brand Logo & Sidebar Toggle */}
      <div style={navLeftSectionStyle} ref={adminMenuRef}>
        <button
          style={menuToggleBtnStyle}
          onClick={() => {
            const role = user?.role?.toLowerCase();
            if (role === 'admin' || role === 'inspector' || role === 'investigator' || role === 'legal counsel') {
              setIsAdminMenuOpen(!isAdminMenuOpen);
            } else {
              setIsSidebarCollapsed(!isSidebarCollapsed);
              setIsMobileOpen(!isMobileOpen);
            }
          }}
        >
          {(isMobileOpen || isAdminMenuOpen) ? <X size={20} color="#94A3B8" /> : <Menu size={20} color="#94A3B8" />}
        </button>
        {isAdminMenuOpen && (
          <div style={adminMenuDropdownStyle} className="glass-panel">
            <div style={dropdownHeaderStyle}>
              <span style={dropdownTitleStyle}>
                {user?.role?.toLowerCase() === 'admin' ? "ADMINISTRATION" : "USER OPTIONS"}
              </span>
            </div>
            
            {user?.role?.toLowerCase() === 'admin' && (
              <>
                <Link to={ROUTES.USERS} style={dropdownItemStyle} onClick={() => setIsAdminMenuOpen(false)}>
                  <Users size={14} style={{ marginRight: "10px" }} /> Users
                </Link>
                <Link to={ROUTES.ROLES} style={dropdownItemStyle} onClick={() => setIsAdminMenuOpen(false)}>
                  <UserCheck size={14} style={{ marginRight: "10px" }} /> Roles
                </Link>
                <Link to={ROUTES.PERMISSIONS} style={dropdownItemStyle} onClick={() => setIsAdminMenuOpen(false)}>
                  <Key size={14} style={{ marginRight: "10px" }} /> Permissions
                </Link>
                <Link to={ROUTES.AUDIT} style={dropdownItemStyle} onClick={() => setIsAdminMenuOpen(false)}>
                  <History size={14} style={{ marginRight: "10px" }} /> Audit Logs
                </Link>
                <div style={dropdownDividerStyle}></div>
              </>
            )}

            <Link to={ROUTES.SETTINGS} style={dropdownItemStyle} onClick={() => setIsAdminMenuOpen(false)}>
              <Settings size={14} style={{ marginRight: "10px" }} /> Settings
            </Link>
            <Link to={ROUTES.PROFILE} style={dropdownItemStyle} onClick={() => setIsAdminMenuOpen(false)}>
              <User size={14} style={{ marginRight: "10px" }} /> Profile
            </Link>
            <button onClick={handleLogout} style={{ ...dropdownItemStyle, ...logoutBtnStyle }}>
              <LogOut size={14} style={{ marginRight: "10px" }} /> Logout
            </button>
          </div>
        )}
        <Link to={ROUTES.DASHBOARD} style={brandLinkStyle}>
          <img src="/logo.png" alt="Gujarat Police Logo" style={{ height: "32px", marginRight: "10px" }} />
          <span style={brandTitleStyle}>GUJARAT POLICE</span>
        </Link>
      </div>

      {/* Navigation Tools Row */}
      <div style={navRightSectionStyle}>
        
        {/* Theme Toggle Placeholder */}
        <button
          onClick={() => setIsDarkTheme(!isDarkTheme)}
          style={iconBtnStyle}
          title={isDarkTheme ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {isDarkTheme ? <Sun size={18} color="#94A3B8" /> : <Moon size={18} color="#94A3B8" />}
        </button>

        {/* Notifications Icon with Badge */}
        <Link to={ROUTES.NOTIFICATIONS} style={notificationsBtnStyle} title="Notifications Broadcasts">
          <Bell size={18} color="#94A3B8" />
          {notificationCount > 0 && (
            <span style={badgeCountStyle}>{notificationCount}</span>
          )}
        </Link>

        {/* Profile Dropdown Container */}
        <div style={{ position: "relative" }} ref={dropdownRef}>
          <button 
            style={userTriggerBtnStyle} 
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          >
            <div style={avatarStyle}>
              <User size={14} color="#3B82F6" />
            </div>
            <div style={userInfoStyle}>
              <div style={userNameStyle}>{user?.name || "INVESTIGATOR"}</div>
              <div style={userRoleStyle}>{user?.role || "Admin"}</div>
            </div>
          </button>

          {/* User Profile Dropdown Menu */}
          {isDropdownOpen && (
            <div style={dropdownMenuStyle} className="glass-panel">
              <Link 
                to={ROUTES.PROFILE} 
                style={dropdownItemStyle}
                onClick={() => setIsDropdownOpen(false)}
              >
                <User size={14} style={{ marginRight: "10px" }} />
                View Secure Profile
              </Link>
              
              <Link 
                to={ROUTES.SETTINGS} 
                style={dropdownItemStyle}
                onClick={() => setIsDropdownOpen(false)}
              >
                <Settings size={14} style={{ marginRight: "10px" }} />
                Mainframe Settings
              </Link>
              
              <div style={dropdownDividerStyle}></div>
              
              <button 
                onClick={handleLogout} 
                style={{ ...dropdownItemStyle, ...logoutBtnStyle }}
              >
                <LogOut size={14} style={{ marginRight: "10px" }} />
                Logout
              </button>
            </div>
          )}
        </div>

      </div>
    </header>
  );
};

// CSS-in-JS Styles matching dark navy Portal theme
const navbarStyle: React.CSSProperties = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  height: "var(--navbar-height)",
  zIndex: 10,
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "0 20px",
  borderRadius: 0,
  background: "var(--bg-primary)",
  borderBottom: "1px solid var(--border-color)",
};

const navLeftSectionStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
};

const menuToggleBtnStyle: React.CSSProperties = {
  background: "none",
  border: "none",
  marginRight: "15px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "8px",
  borderRadius: "6px",
  cursor: "pointer",
};

const brandLinkStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  textDecoration: "none",
};

const brandTitleStyle: React.CSSProperties = {
  fontSize: "18px",
  fontWeight: "700",
  letterSpacing: "1.5px",
  color: "var(--text-primary)",
};

const searchFormStyle: React.CSSProperties = {
  position: "relative",
  display: "flex",
  alignItems: "center",
  flex: 1,
  maxWidth: "360px",
  margin: "0 20px",
};

const searchIconStyle: React.CSSProperties = {
  position: "absolute",
  left: "12px",
  pointerEvents: "none",
};

const searchInputStyle: React.CSSProperties = {
  width: "100%",
  padding: "6px 12px 6px 36px",
  background: "var(--bg-tertiary)",
  border: "1px solid var(--border-color)",
  borderRadius: "6px",
  color: "var(--text-primary)",
  fontSize: "12.5px",
  outline: "none",
};

const searchDropdownStyle: React.CSSProperties = {
  position: "absolute",
  top: "100%",
  left: 0,
  right: 0,
  marginTop: "5px",
  borderRadius: "6px",
  background: "var(--bg-secondary)",
  border: "1px solid var(--border-color)",
  display: "flex",
  flexDirection: "column",
  padding: "5px 0",
  zIndex: 100,
  boxShadow: "0 10px 25px rgba(0, 0, 0, 0.5)",
};

const searchSuggestionItemStyle: React.CSSProperties = {
  padding: "10px 15px",
  fontSize: "12.5px",
  color: "var(--text-primary)",
  display: "flex",
  alignItems: "center",
  cursor: "pointer",
  transition: "background 0.2s ease",
};

const adminMenuDropdownStyle: React.CSSProperties = {
  position: "absolute",
  top: "calc(var(--navbar-height) + 5px)",
  left: "15px",
  width: "220px",
  borderRadius: "6px",
  background: "var(--bg-secondary)",
  border: "1px solid var(--border-color)",
  display: "flex",
  flexDirection: "column",
  padding: "5px 0",
  zIndex: 100,
  boxShadow: "0 10px 25px rgba(0, 0, 0, 0.5)",
};

const navRightSectionStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "15px",
};

const iconBtnStyle: React.CSSProperties = {
  background: "none",
  border: "none",
  padding: "8px",
  borderRadius: "6px",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  transition: "all 0.2s ease",
};

const notificationsBtnStyle: React.CSSProperties = {
  ...iconBtnStyle,
  position: "relative",
  textDecoration: "none",
};

const badgeCountStyle: React.CSSProperties = {
  position: "absolute",
  top: "2px",
  right: "2px",
  fontSize: "9px",
  fontWeight: "700",
  color: "var(--text-primary)",
  background: "#EF4444",
  borderRadius: "50%",
  width: "14px",
  height: "14px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const userTriggerBtnStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  padding: "4px 12px 4px 6px",
  borderRadius: "30px",
  background: "rgba(255, 255, 255, 0.03)",
  border: "1px solid var(--border-color)",
  cursor: "pointer",
  color: "inherit",
  fontFamily: "inherit",
};

const avatarStyle: React.CSSProperties = {
  width: "26px",
  height: "26px",
  borderRadius: "50%",
  background: "rgba(37, 99, 235, 0.15)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginRight: "8px",
};

const userInfoStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  textAlign: "left",
};

const userNameStyle: React.CSSProperties = {
  fontSize: "11.5px",
  fontWeight: "600",
  color: "var(--text-primary)",
  lineHeight: "1.2",
};

const userRoleStyle: React.CSSProperties = {
  fontSize: "9.5px",
  color: "#64748B",
  lineHeight: "1.1",
};

/* Dropdown Menu Styles */
const dropdownMenuStyle: React.CSSProperties = {
  position: "absolute",
  top: "calc(100% + 10px)",
  right: 0,
  width: "220px",
  background: "var(--bg-secondary)",
  padding: "10px 0",
  display: "flex",
  flexDirection: "column",
};

const dropdownHeaderStyle: React.CSSProperties = {
  padding: "10px 18px",
  display: "flex",
  flexDirection: "column",
  gap: "4px",
};

const dropdownTitleStyle: React.CSSProperties = {
  fontSize: "9px",
  fontWeight: "700",
  color: "#475569",
  letterSpacing: "0.5px",
};

const dropdownClearanceStyle: React.CSSProperties = {
  fontSize: "12px",
  color: "#10B981",
  fontWeight: "600",
};

const dropdownDividerStyle: React.CSSProperties = {
  height: "1px",
  background: "rgba(255, 255, 255, 0.05)",
  margin: "6px 0",
};

const dropdownItemStyle: React.CSSProperties = {
  padding: "10px 18px",
  fontSize: "12.5px",
  color: "#94A3B8",
  textDecoration: "none",
  background: "none",
  border: "none",
  width: "100%",
  textAlign: "left",
  display: "flex",
  alignItems: "center",
  cursor: "pointer",
  transition: "all 0.2s ease",
  fontFamily: "inherit",
};

const logoutBtnStyle: React.CSSProperties = {
  color: "#EF4444",
};

if (typeof document !== "undefined") {
  const style = document.createElement("style");
  style.textContent = `
    a[href]:hover {
      background-color: rgba(255, 255, 255, 0.02) !important;
    }
  `;
  document.head.appendChild(style);
}

export default Navbar;
