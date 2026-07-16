import React from "react";
import { Outlet, Navigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { ROUTES } from "../../constants/routes";
import { Shield } from "lucide-react";

const AuthLayout: React.FC = () => {
  const { isAuthenticated } = useAuth();

  // If already logged in, redirect to dashboard automatically
  if (isAuthenticated) {
    return <Navigate to={ROUTES.DASHBOARD} replace />;
  }

  return (
    <div style={containerStyle}>
      <div style={glowBg1}></div>
      <div style={glowBg2}></div>
      
      <div className="glass-panel" style={cardStyle}>
        <div style={headerStyle}>
          <div style={logoWrapperStyle}>
            <img src="/logo.png" alt="Gujarat Police Logo" style={{ height: "48px" }} />
          </div>
          <h1 style={titleStyle}>GUJARAT POLICE</h1>
          <p style={subtitleStyle}>Enterprise AI Platform for Police & Legal Intelligence</p>
        </div>
        
        <div style={contentStyle}>
          <Outlet />
        </div>
        
        <div style={footerStyle}>
          SECURE CHANNEL // CLASSIFIED ACCESS ONLY
        </div>
      </div>
    </div>
  );
};

// Inline Styles for layouts to avoid Tailwind dependency and keep code clean
const containerStyle: React.CSSProperties = {
  position: "relative",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  minHeight: "100vh",
  width: "100vw",
  backgroundColor: "var(--bg-primary)",
  color: "var(--text-primary)",
  overflow: "hidden",
  padding: "20px",
  fontFamily: "var(--font-sans)",
};

const glowBg1: React.CSSProperties = {
  position: "absolute",
  width: "500px",
  height: "500px",
  background: "radial-gradient(circle, rgba(37, 99, 235, 0.15) 0%, rgba(0, 0, 0, 0) 70%)",
  top: "-100px",
  left: "-100px",
  zIndex: 1,
  pointerEvents: "none",
};

const glowBg2: React.CSSProperties = {
  position: "absolute",
  width: "600px",
  height: "600px",
  background: "radial-gradient(circle, rgba(6, 182, 212, 0.1) 0%, rgba(0, 0, 0, 0) 70%)",
  bottom: "-150px",
  right: "-100px",
  zIndex: 1,
  pointerEvents: "none",
};

const cardStyle: React.CSSProperties = {
  position: "relative",
  zIndex: 2,
  width: "100%",
  maxWidth: "460px",
  padding: "40px 30px",
  textAlign: "center",
  boxSizing: "border-box",
};

const headerStyle: React.CSSProperties = {
  marginBottom: "30px",
};

const logoWrapperStyle: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "12px",
  borderRadius: "12px",
  background: "rgba(37, 99, 235, 0.1)",
  border: "1px solid rgba(37, 99, 235, 0.2)",
  marginBottom: "16px",
  boxShadow: "0 0 15px rgba(37, 99, 235, 0.2)",
};

const titleStyle: React.CSSProperties = {
  fontSize: "24px",
  fontWeight: "700",
  letterSpacing: "2px",
  color: "var(--text-primary)",
  margin: "0 0 8px 0",
};

const subtitleStyle: React.CSSProperties = {
  fontSize: "13px",
  color: "#94A3B8",
  lineHeight: "1.6",
  margin: 0,
};

const contentStyle: React.CSSProperties = {
  textAlign: "left",
};

const footerStyle: React.CSSProperties = {
  marginTop: "30px",
  fontSize: "10px",
  color: "#64748B",
  letterSpacing: "1px",
  borderTop: "1px solid rgba(255, 255, 255, 0.05)",
  paddingTop: "20px",
};

export default AuthLayout;
