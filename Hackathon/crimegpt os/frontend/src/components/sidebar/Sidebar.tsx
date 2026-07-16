import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { ROUTES } from "../../constants/routes";
import { 
  LayoutDashboard, Briefcase, MessageSquare, Binary, Scale, 
  Image, FileText, Search, BarChart3, Users, UserCheck, Key, 
  History, Bell, Settings, User, LogOut, ShieldAlert, X
} from "lucide-react";

interface SidebarProps {
  isSidebarCollapsed: boolean;
  isMobileOpen: boolean;
  setIsMobileOpen: (open: boolean) => void;
}

interface MenuItem {
  name: string;
  path: string;
  icon: React.ReactNode;
  module?: string;
  action?: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isSidebarCollapsed,
  isMobileOpen,
  setIsMobileOpen,
}) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate(ROUTES.LOGIN);
  };

  const menuItems: MenuItem[] = [
    { name: "Dashboard", path: ROUTES.DASHBOARD, icon: <LayoutDashboard size={18} /> },
    { name: "Cases", path: ROUTES.CASES, icon: <Briefcase size={18} />, module: "M-04" },
    { name: "AI Assistant", path: ROUTES.AI_ASSISTANT, icon: <MessageSquare size={18} />, module: "M-02" },
    ...(user?.role?.toLowerCase() !== 'legal counsel' ? [
      { name: "Investigation", path: ROUTES.INVESTIGATION, icon: <Binary size={18} />, module: "M-03" },
    ] : []),
    ...(user?.role?.toLowerCase() !== 'admin' ? [
      { name: "Legal Intelligence", path: ROUTES.LEGAL, icon: <Scale size={18} />, module: "M-05" },
    ] : []),
    { name: "OCR", path: ROUTES.OCR, icon: <Binary size={18} />, module: "M-07" },
    { name: "Documents", path: ROUTES.DOCUMENTS, icon: <FileText size={18} />, module: "M-06" },
    ...(user?.role?.toLowerCase() !== 'legal counsel' ? [
      { name: "Analytics", path: ROUTES.ANALYTICS, icon: <BarChart3 size={18} />, module: "M-09" },
    ] : []),
  ];

  const renderNavLinks = () => {
    return menuItems.map((item, idx) => {
      const isActive = location.pathname === item.path;
      
      if (item.action) {
        return (
          <button
            key={idx}
            onClick={handleLogout}
            style={{
              ...navItemStyle,
              color: "#EF4444",
              background: "none",
              border: "none",
              cursor: "pointer",
              width: "100%",
              textAlign: "left",
            }}
          >
            <div style={navIconStyle}>{item.icon}</div>
            {!isSidebarCollapsed && <span style={navTextStyle}>{item.name}</span>}
          </button>
        );
      }

      return (
        <Link
          key={idx}
          to={item.path}
          onClick={() => setIsMobileOpen(false)}
          style={{
            ...navItemStyle,
            backgroundColor: isActive ? "rgba(37, 99, 235, 0.15)" : "transparent",
            borderLeft: isActive ? "3px solid #3B82F6" : "3px solid transparent",
            color: isActive ? "var(--text-primary)" : "#94A3B8",
          }}
        >
          <div style={navIconStyle}>{item.icon}</div>
          {!isSidebarCollapsed && (
            <div style={navTextContainerStyle}>
              <span style={navTextStyle}>{item.name}</span>
              {item.module && <span style={navTagStyle}>{item.module}</span>}
            </div>
          )}
        </Link>
      );
    });
  };

  return (
    <>
      {/* Sidebar - Desktop Layout */}
      <aside
        style={{
          ...sidebarStyle,
          width: isSidebarCollapsed ? "var(--sidebar-collapsed-width)" : "var(--sidebar-width)",
        }}
        className="glass-panel layout-transition"
      >
        <div style={scrollContainerStyle}>
          <div style={sidebarHeaderStyle}>
            {!isSidebarCollapsed && "TACTICAL MAINFRAME"}
          </div>
          <nav style={navGroupStyle}>
            {renderNavLinks()}
          </nav>
        </div>
      </aside>

      {/* Sidebar - Mobile Layout Drawer */}
      {isMobileOpen && (
        <div style={mobileOverlayStyle} onClick={() => setIsMobileOpen(false)}>
          <aside style={mobileDrawerStyle} className="glass-panel" onClick={(e) => e.stopPropagation()}>
            <div style={mobileDrawerHeaderStyle}>
              <div style={brandContainerStyle}>
                <img src="/logo.png" alt="Gujarat Police Logo" style={{ height: "28px", marginRight: "10px" }} />
                <span style={brandTitleStyle}>GUJARAT POLICE</span>
              </div>
              <button style={iconBtnStyle} onClick={() => setIsMobileOpen(false)}>
                <X size={20} color="#94A3B8" />
              </button>
            </div>
            <div style={scrollContainerStyle}>
              <nav style={navGroupStyle}>
                {menuItems.map((item, idx) => {
                  const isActive = location.pathname === item.path;
                  if (item.action) {
                    return (
                      <button
                        key={idx}
                        onClick={() => {
                          setIsMobileOpen(false);
                          handleLogout();
                        }}
                        style={{
                          ...navItemStyle,
                          color: "#EF4444",
                          background: "none",
                          border: "none",
                          cursor: "pointer",
                          width: "100%",
                          textAlign: "left",
                        }}
                      >
                        <div style={navIconStyle}>{item.icon}</div>
                        <span style={navTextStyle}>{item.name}</span>
                      </button>
                    );
                  }
                  return (
                    <Link
                      key={idx}
                      to={item.path}
                      onClick={() => setIsMobileOpen(false)}
                      style={{
                        ...navItemStyle,
                        backgroundColor: isActive ? "rgba(37, 99, 235, 0.15)" : "transparent",
                        borderLeft: isActive ? "3px solid #3B82F6" : "3px solid transparent",
                        color: isActive ? "var(--text-primary)" : "#94A3B8",
                      }}
                    >
                      <div style={navIconStyle}>{item.icon}</div>
                      <div style={navTextContainerStyle}>
                        <span style={navTextStyle}>{item.name}</span>
                        {item.module && <span style={navTagStyle}>{item.module}</span>}
                      </div>
                    </Link>
                  );
                })}
              </nav>
            </div>
          </aside>
        </div>
      )}
    </>
  );
};

// CSS-in-JS layout styles
const sidebarStyle: React.CSSProperties = {
  position: "fixed",
  top: "var(--navbar-height)",
  bottom: 0,
  left: 0,
  zIndex: 9,
  background: "var(--bg-secondary)",
  borderRight: "1px solid var(--border-color)",
  borderRadius: 0,
  overflowY: "auto",
  display: "flex",
  flexDirection: "column",
};

const scrollContainerStyle: React.CSSProperties = {
  flex: 1,
  padding: "15px 0",
  display: "flex",
  flexDirection: "column",
};

const sidebarHeaderStyle: React.CSSProperties = {
  fontSize: "9px",
  fontWeight: "700",
  color: "#475569",
  letterSpacing: "1px",
  padding: "10px 20px 8px 20px",
  textTransform: "uppercase",
};

const navGroupStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "2px",
};

const navItemStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  padding: "9px 20px",
  textDecoration: "none",
  fontSize: "12.5px",
  fontWeight: "500",
  transition: "all 0.15s ease",
  fontFamily: "inherit",
};

const navIconStyle: React.CSSProperties = {
  marginRight: "12px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  minWidth: "18px",
};

const navTextContainerStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  width: "100%",
};

const navTextStyle: React.CSSProperties = {
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
};

const navTagStyle: React.CSSProperties = {
  fontSize: "8.5px",
  padding: "1px 4.5px",
  borderRadius: "3px",
  background: "rgba(6, 182, 212, 0.15)",
  color: "#22D3EE",
  marginLeft: "5px",
};

/* Mobile Overlay Drawer styles */
const mobileOverlayStyle: React.CSSProperties = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "rgba(0, 0, 0, 0.6)",
  zIndex: 100,
  backdropFilter: "blur(4px)",
};

const mobileDrawerStyle: React.CSSProperties = {
  position: "absolute",
  top: 0,
  left: 0,
  bottom: 0,
  width: "260px",
  background: "var(--bg-secondary)",
  borderRight: "1px solid var(--border-color)",
  display: "flex",
  flexDirection: "column",
  padding: "20px",
  overflowY: "auto",
};

const mobileDrawerHeaderStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "15px",
  paddingBottom: "15px",
  borderBottom: "1px solid var(--border-color)",
};

const brandContainerStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
};

const brandTitleStyle: React.CSSProperties = {
  fontSize: "16px",
  fontWeight: "700",
  letterSpacing: "1px",
  color: "var(--text-primary)",
};

const iconBtnStyle: React.CSSProperties = {
  background: "none",
  border: "none",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
};

export default Sidebar;
