import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { ROUTES } from "../../constants/routes";
import { LoginForm } from "../../components/forms/LoginForm";
import { ShieldAlert } from "lucide-react";

const Login: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [sessionError, setSessionError] = useState("");

  const handleLoginSuccess = async (email: string, role: string) => {
    setSessionError("");
    try {
      const success = await login(email, role);
      if (success) {
        navigate(ROUTES.DASHBOARD);
      } else {
        setSessionError("Digital token handshake rejected by access gateway.");
      }
    } catch (err) {
      setSessionError("Connection timeout. Security gateway failed to resolve session.");
    }
  };

  return (
    <div style={containerStyle}>
      {/* Compliance Warning Banner */}
      <div style={warningBannerStyle}>
        <ShieldAlert size={16} color="#F59E0B" style={{ flexShrink: 0, marginTop: "2px" }} />
        <div>
          <strong>LAW ENFORCEMENT AUDIT BANNER:</strong> Unauthorized access to this tactical mainframe is strictly prohibited. All activities are recorded, logged, and audited.
        </div>
      </div>

      {/* Render Reusable Login Form */}
      <LoginForm onLoginSuccess={handleLoginSuccess} />

      {sessionError && <div style={errorContainerStyle}>{sessionError}</div>}

      {/* Auth Links */}
      <div style={linksContainerStyle}>
        <Link to={ROUTES.FORGOT_PASSWORD} style={linkStyle}>
          Forgot Secure Passkey?
        </Link>
      </div>
    </div>
  );
};

// Inline layouts styles
const containerStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "20px",
  width: "100%",
};

const warningBannerStyle: React.CSSProperties = {
  display: "flex",
  gap: "10px",
  background: "rgba(245, 158, 11, 0.08)",
  border: "1px solid rgba(245, 158, 11, 0.2)",
  borderRadius: "6px",
  padding: "12px",
  fontSize: "11px",
  color: "#F59E0B",
  lineHeight: "1.4",
};

const linksContainerStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "center",
  marginTop: "5px",
};

const linkStyle: React.CSSProperties = {
  fontSize: "12.5px",
  color: "var(--accent-blue-hover)",
  textDecoration: "none",
  transition: "color 0.2s ease",
};

const errorContainerStyle: React.CSSProperties = {
  background: "rgba(239, 68, 68, 0.08)",
  border: "1px solid rgba(239, 68, 68, 0.2)",
  borderRadius: "6px",
  padding: "10px 12px",
  fontSize: "12px",
  color: "#EF4444",
  textAlign: "center",
};

export default Login;
