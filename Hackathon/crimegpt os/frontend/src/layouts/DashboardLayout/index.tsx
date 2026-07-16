import React, { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../../components/navbar/Navbar";
import Sidebar from "../../components/sidebar/Sidebar";
import Breadcrumbs from "../../components/common/Breadcrumbs";

export const DashboardLayout: React.FC = () => {
  const location = useLocation();
  
  // Collapse and overlay controls
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Helper to resolve title from pathname
  const getCurrentTitle = () => {
    const pathnames = location.pathname.split("/").filter((x) => x);
    if (pathnames.length === 0) return "Dashboard Mainframe";

    const name = pathnames[pathnames.length - 1];
    return name
      .replace(/-/g, " ")
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  const currentTitle = getCurrentTitle();

  return (
    <div style={layoutContainerStyle}>
      {/* Background radial highlight */}
      <div style={glowBg}></div>

      {/* Modular Header Navbar */}
      <Navbar
        isSidebarCollapsed={isSidebarCollapsed}
        setIsSidebarCollapsed={setIsSidebarCollapsed}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />

      {/* Main Body */}
      <div style={mainBodyStyle}>
        
        {/* Modular Left Sidebar */}
        <Sidebar
          isSidebarCollapsed={isSidebarCollapsed}
          isMobileOpen={isMobileOpen}
          setIsMobileOpen={setIsMobileOpen}
        />

        {/* Content Workspace Area */}
        <main
          style={{
            ...contentAreaStyle,
            marginLeft: isSidebarCollapsed
              ? "var(--sidebar-collapsed-width)"
              : "var(--sidebar-width)",
          }}
          className="layout-transition"
        >
          {/* Header page details row */}
          <div style={contentHeaderStyle}>
            <div>
              <Breadcrumbs />
              <h2 style={pageTitleStyle}>{currentTitle}</h2>
            </div>

            {/* Secure status tags */}
            <div style={systemBadgeContainerStyle}>

              <div style={{ ...badgeStyle, color: "#06B6D4" }}>
                <span style={{ ...badgeIndicatorStyle, backgroundColor: "#06B6D4" }}></span>
                API CONNECTED
              </div>
            </div>
          </div>

          {/* Child routes workspace */}
          <div style={pageInnerContainerStyle}>
            <Outlet />
          </div>
        </main>

      </div>
    </div>
  );
};

// CSS-in-JS Layout structures
const layoutContainerStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  minHeight: "100vh",
  width: "100vw",
  backgroundColor: "var(--bg-primary)",
  color: "var(--text-primary)",
  overflowX: "hidden",
  fontFamily: "var(--font-sans)",
};

const glowBg: React.CSSProperties = {
  position: "absolute",
  width: "800px",
  height: "800px",
  background: "radial-gradient(circle, rgba(37, 99, 235, 0.05) 0%, rgba(0, 0, 0, 0) 75%)",
  top: "0px",
  right: "0px",
  zIndex: 0,
  pointerEvents: "none",
};

const mainBodyStyle: React.CSSProperties = {
  display: "flex",
  flex: 1,
  paddingTop: "var(--navbar-height)",
  position: "relative",
  zIndex: 1,
};

const contentAreaStyle: React.CSSProperties = {
  flex: 1,
  padding: "30px",
  minHeight: "calc(100vh - var(--navbar-height))",
  overflowY: "auto",
  boxSizing: "border-box",
  display: "flex",
  flexDirection: "column",
};

const contentHeaderStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "flex-start",
  justifyContent: "space-between",
  marginBottom: "25px",
  borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
  paddingBottom: "15px",
  flexWrap: "wrap",
  gap: "15px",
};

const pageTitleStyle: React.CSSProperties = {
  fontSize: "24px",
  fontWeight: "600",
  letterSpacing: "-0.5px",
  margin: 0,
};

const systemBadgeContainerStyle: React.CSSProperties = {
  display: "flex",
  gap: "10px",
};

const badgeStyle: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  padding: "4px 8px",
  borderRadius: "4px",
  background: "rgba(255, 255, 255, 0.03)",
  border: "1px solid var(--border-color)",
  fontSize: "10px",
  fontWeight: "700",
  color: "#10B981",
  letterSpacing: "0.5px",
};

const badgeIndicatorStyle: React.CSSProperties = {
  width: "6px",
  height: "6px",
  borderRadius: "50%",
  backgroundColor: "#10B981",
  marginRight: "6px",
  display: "inline-block",
};

const pageInnerContainerStyle: React.CSSProperties = {
  flex: 1,
  display: "flex",
  flexDirection: "column",
  position: "relative",
  zIndex: 1,
};

export default DashboardLayout;
