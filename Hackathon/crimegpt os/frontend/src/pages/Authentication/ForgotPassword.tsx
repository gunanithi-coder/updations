import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ROUTES } from "../../constants/routes";
import authService from "../../services/authService";
import { Mail, ArrowLeft, Loader2, CheckCircle2, AlertTriangle } from "lucide-react";

const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage("");
    setErrorMessage("");
    setIsSuccess(false);

    // Client-side validations
    if (!email.trim()) {
      setErrorMessage("Please input your secure identity email.");
      return;
    }

    if (!email.includes("@")) {
      setErrorMessage("Invalid email format. E.g. operator@crimegpt.gov");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await authService.sendPasswordResetToken(email);
      if (response.success) {
        setIsSuccess(true);
        setStatusMessage(response.message || "Handshake token dispatched.");
      } else {
        setErrorMessage(response.error || "Failed to dispatch recovery token.");
      }
    } catch (err) {
      setErrorMessage("Crypto connection handshake timed out.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={containerStyle}>
      <h3 style={titleStyle}>Recover Clearance Credentials</h3>
      <p style={subtitleStyle}>
        Input your secure identity email below to request a security override token link.
      </p>

      {isSuccess ? (
        <div style={successBoxStyle}>
          <CheckCircle2 size={24} color="#10B981" style={{ flexShrink: 0 }} />
          <div style={{ textAlign: "left" }}>
            <strong style={{ color: "var(--text-primary)", fontSize: "14px" }}>DISPATCHED SUCCESSFUL</strong>
            <p style={successMessageStyle}>{statusMessage}</p>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} style={formStyle}>
          <div style={formGroupStyle}>
            <label style={labelStyle}>SECURE AGENCY EMAIL</label>
            <div style={inputContainerStyle}>
              <Mail size={16} color="#64748B" style={inputIconStyle} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="investigator@crimegpt.gov"
                style={inputStyle}
                required
                disabled={isSubmitting}
              />
            </div>
          </div>

          {errorMessage && (
            <div style={errorContainerStyle}>
              <AlertTriangle size={16} color="#EF4444" style={{ marginRight: "6px", flexShrink: 0 }} />
              <span>{errorMessage}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            style={{
              ...submitBtnStyle,
              opacity: isSubmitting ? 0.75 : 1,
              cursor: isSubmitting ? "not-allowed" : "pointer",
            }}
          >
            {isSubmitting ? (
              <>
                <Loader2 size={18} style={spinnerStyle} />
                DISPATCHING SECURITY TOKEN...
              </>
            ) : (
              "REQUEST RECOVERY LINK"
            )}
          </button>
        </form>
      )}

      {/* Redirect Back to Login */}
      <div style={footerLinksStyle}>
        <Link to={ROUTES.LOGIN} style={backLinkStyle}>
          <ArrowLeft size={14} style={{ marginRight: "6px" }} />
          Return to Console Sign In
        </Link>
      </div>
    </div>
  );
};

// Inline Layout Styling
const containerStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "15px",
  width: "100%",
};

const titleStyle: React.CSSProperties = {
  fontSize: "16px",
  fontWeight: "600",
  color: "var(--text-primary)",
  letterSpacing: "0.5px",
  margin: 0,
};

const subtitleStyle: React.CSSProperties = {
  fontSize: "13px",
  color: "#94A3B8",
  lineHeight: "1.5",
  margin: "0 0 10px 0",
};

const formStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "18px",
};

const formGroupStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "6px",
};

const labelStyle: React.CSSProperties = {
  fontSize: "10px",
  fontWeight: "700",
  color: "var(--text-secondary)",
  letterSpacing: "1px",
};

const inputContainerStyle: React.CSSProperties = {
  position: "relative",
  display: "flex",
  alignItems: "center",
};

const inputIconStyle: React.CSSProperties = {
  position: "absolute",
  left: "12px",
  pointerEvents: "none",
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  paddingLeft: "36px",
  background: "var(--bg-tertiary)",
  border: "1px solid var(--border-color)",
  borderRadius: "6px",
  color: "var(--text-primary)",
  fontSize: "13px",
  outline: "none",
};

const errorContainerStyle: React.CSSProperties = {
  background: "rgba(239, 68, 68, 0.08)",
  border: "1px solid rgba(239, 68, 68, 0.2)",
  borderRadius: "6px",
  padding: "10px 12px",
  fontSize: "12px",
  color: "#EF4444",
  display: "flex",
  alignItems: "center",
};

const successBoxStyle: React.CSSProperties = {
  display: "flex",
  gap: "12px",
  background: "rgba(16, 185, 129, 0.08)",
  border: "1px solid rgba(16, 185, 129, 0.2)",
  borderRadius: "6px",
  padding: "16px",
  lineHeight: "1.4",
  marginBottom: "10px",
};

const successMessageStyle: React.CSSProperties = {
  fontSize: "12.5px",
  color: "var(--text-secondary)",
  margin: "4px 0 0 0",
};

const submitBtnStyle: React.CSSProperties = {
  width: "100%",
  backgroundColor: "var(--accent-blue)",
  color: "var(--text-primary)",
  border: "none",
  borderRadius: "6px",
  padding: "12px",
  fontSize: "13px",
  fontWeight: "700",
  letterSpacing: "1px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "8px",
  transition: "all 0.2s ease",
  boxShadow: "0 4px 12px var(--accent-blue-glow)",
};

const footerLinksStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "center",
  marginTop: "10px",
  borderTop: "1px solid rgba(255, 255, 255, 0.05)",
  paddingTop: "15px",
};

const backLinkStyle: React.CSSProperties = {
  fontSize: "12.5px",
  color: "var(--text-secondary)",
  textDecoration: "none",
  display: "inline-flex",
  alignItems: "center",
};

const spinnerStyle: React.CSSProperties = {
  animation: "spin 1s linear infinite",
};

export default ForgotPassword;
