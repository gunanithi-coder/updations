import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ROUTES } from "../../constants/routes";
import authService from "../../services/authService";
import { KeyRound, Lock, Eye, EyeOff, Loader2, CheckCircle2, AlertTriangle } from "lucide-react";

const ResetPassword: React.FC = () => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  
  // Status states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setIsSuccess(false);

    // Client-side validations
    if (!password.trim() || !confirmPassword.trim()) {
      setErrorMessage("Please input security tokens in both passkey fields.");
      return;
    }

    if (password.length < 6) {
      setErrorMessage("Passkey length must contain at least 6 tokens.");
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage("Mismatched passkeys provided.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await authService.resetPassword(password, confirmPassword);
      if (response.success) {
        setIsSuccess(true);
      } else {
        setErrorMessage(response.error || "Reset password request rejected.");
      }
    } catch (err) {
      setErrorMessage("Cryptographic handshake aborted.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={containerStyle}>
      <h3 style={titleStyle}>Reset Mainframe Passkey</h3>
      <p style={subtitleStyle}>
        Input your replacement cryptographic passkey sequence below to update access credentials.
      </p>

      {isSuccess ? (
        <div style={successBoxStyle}>
          <CheckCircle2 size={24} color="#10B981" style={{ flexShrink: 0 }} />
          <div style={{ textAlign: "left" }}>
            <strong style={{ color: "var(--text-primary)", fontSize: "14px" }}>PASSKEY UPDATED</strong>
            <p style={successMessageStyle}>
              Your security passkey has been successfully changed in the user registry ledger.
            </p>
            <Link to={ROUTES.LOGIN} style={loginRedirectBtnStyle}>
              Log In to Console
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} style={formStyle}>
          
          {/* New Password */}
          <div style={formGroupStyle}>
            <label style={labelStyle}>NEW SECURITY PASSKEY</label>
            <div style={inputContainerStyle}>
              <Lock size={16} color="#64748B" style={inputIconStyle} />
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                style={{ ...inputStyle, paddingRight: "40px" }}
                required
                disabled={isSubmitting}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={toggleBtnStyle}
                tabIndex={-1}
              >
                {showPassword ? <EyeOff size={16} color="#94A3B8" /> : <Eye size={16} color="#94A3B8" />}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div style={formGroupStyle}>
            <label style={labelStyle}>CONFIRM SECURITY PASSKEY</label>
            <div style={inputContainerStyle}>
              <KeyRound size={16} color="#64748B" style={inputIconStyle} />
              <input
                type={showPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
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
                REGISTRATION IN PROGRESS...
              </>
            ) : (
              "REGISTER REPLACEMENT PASSKEY"
            )}
          </button>
        </form>
      )}

      {/* Footer Back link */}
      {!isSuccess && (
        <div style={footerLinksStyle}>
          <Link to={ROUTES.LOGIN} style={backLinkStyle}>
            Cancel and Return
          </Link>
        </div>
      )}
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

const toggleBtnStyle: React.CSSProperties = {
  position: "absolute",
  right: "12px",
  background: "none",
  border: "none",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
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
  margin: "4px 0 10px 0",
};

const loginRedirectBtnStyle: React.CSSProperties = {
  display: "inline-block",
  backgroundColor: "var(--accent-blue)",
  color: "var(--text-primary)",
  border: "none",
  borderRadius: "4px",
  padding: "8px 16px",
  fontSize: "12px",
  fontWeight: "600",
  textDecoration: "none",
  boxShadow: "0 2px 6px var(--accent-blue-glow)",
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

export default ResetPassword;
