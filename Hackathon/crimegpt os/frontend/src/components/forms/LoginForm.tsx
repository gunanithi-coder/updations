import React, { useState } from "react";
import { Mail, KeyRound, Eye, EyeOff, Loader2 } from "lucide-react";

interface LoginFormProps {
  onLoginSuccess: (email: string, role: string) => void;
}

export const LoginForm: React.FC<LoginFormProps> = ({ onLoginSuccess }) => {
  // Input parameters
  const [email, setEmail] = useState("admin@crimegpt.gov");
  const [password, setPassword] = useState("password123");
  const [role, setRole] = useState("Admin");
  
  // Status states
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [validationError, setValidationError] = useState("");

  const handleRoleSelect = (selectedRole: string, defaultEmail: string) => {
    setRole(selectedRole);
    setEmail(defaultEmail);
    setPassword("password123");
    setValidationError("");
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError("");
    
    // Client-side validations
    if (!email.trim() || !password.trim()) {
      setValidationError("All credential vector fields are required.");
      return;
    }

    if (!email.includes("@")) {
      setValidationError("Invalid secure email address structure.");
      return;
    }

    if (password.length < 6) {
      setValidationError("Passkey length must contain at least 6 tokens.");
      return;
    }

    setIsSubmitting(true);

    try {
      // simulated request delay
      await new Promise((resolve) => setTimeout(resolve, 800));
      onLoginSuccess(email, role);
    } catch (err) {
      setValidationError("Authentication handshake aborted.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleFormSubmit} style={formStyle}>
      {/* Profile Selectors */}
      <div style={formGroupStyle}>
        <label style={labelStyle}>SELECT CLEARANCE PROFILE</label>
        <div style={roleSelectorGridStyle}>
          <button
            type="button"
            onClick={() => handleRoleSelect("Admin", "admin@crimegpt.gov")}
            style={{
              ...roleTabStyle,
              backgroundColor: role === "Admin" ? "rgba(37, 99, 235, 0.15)" : "transparent",
              borderColor: role === "Admin" ? "#3B82F6" : "rgba(255, 255, 255, 0.08)",
              color: role === "Admin" ? "var(--text-primary)" : "#94A3B8",
            }}
          >
            System Admin
          </button>
          <button
            type="button"
            onClick={() => handleRoleSelect("Investigator", "detective.mills@crimegpt.gov")}
            style={{
              ...roleTabStyle,
              backgroundColor: role === "Investigator" ? "rgba(37, 99, 235, 0.15)" : "transparent",
              borderColor: role === "Investigator" ? "#3B82F6" : "rgba(255, 255, 255, 0.08)",
              color: role === "Investigator" ? "var(--text-primary)" : "#94A3B8",
            }}
          >
            Investigator
          </button>
          <button
            type="button"
            onClick={() => handleRoleSelect("Legal Counsel", "prosecutor.dent@crimegpt.gov")}
            style={{
              ...roleTabStyle,
              backgroundColor: role === "Legal Counsel" ? "rgba(37, 99, 235, 0.15)" : "transparent",
              borderColor: role === "Legal Counsel" ? "#3B82F6" : "rgba(255, 255, 255, 0.08)",
              color: role === "Legal Counsel" ? "var(--text-primary)" : "#94A3B8",
            }}
          >
            Legal Counsel
          </button>
        </div>
      </div>

      {/* Email Vector */}
      <div style={formGroupStyle}>
        <label style={labelStyle}>SECURE IDENTITY EMAIL</label>
        <div style={inputContainerStyle}>
          <Mail size={16} color="#64748B" style={inputIconStyle} />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="operator@crimegpt.gov"
            style={inputStyle}
            required
            disabled={isSubmitting}
          />
        </div>
      </div>

      {/* Password Vector */}
      <div style={formGroupStyle}>
        <label style={labelStyle}>SECURITY PASSKEY</label>
        <div style={inputContainerStyle}>
          <KeyRound size={16} color="#64748B" style={inputIconStyle} />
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

      {/* Error Feedback */}
      {validationError && <div style={errorContainerStyle}>{validationError}</div>}

      {/* Submit Trigger */}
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
            VERIFYING DIGITAL TOKENS...
          </>
        ) : (
          "AUTHENTICATE & LOG IN"
        )}
      </button>
    </form>
  );
};

// Inline Layout Form Styles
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

const roleSelectorGridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr 1fr",
  gap: "8px",
  marginBottom: "5px",
};

const roleTabStyle: React.CSSProperties = {
  padding: "8px 4px",
  fontSize: "11px",
  fontWeight: "600",
  border: "1px solid",
  borderRadius: "4px",
  background: "none",
  textAlign: "center",
  cursor: "pointer",
  transition: "all 0.2s ease",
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
  transition: "all 0.2s ease",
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
  textAlign: "center",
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

const spinnerStyle: React.CSSProperties = {
  animation: "spin 1s linear infinite",
};

export default LoginForm;
