import React, { useState } from "react";
import { User, Shield, KeyRound, Fingerprint, CheckCircle, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../constants/routes";

const Profile: React.FC = () => {
  // Simulated form states
  const [name, setName] = useState("INSP. ALEXANDER MILLS");
  const [officerId] = useState("OFF-301");
  const [rank, setRank] = useState("Inspector");
  const [role] = useState("Investigation Officer");
  const [station, setStation] = useState("Precinct 7 Command");
  const [district, setDistrict] = useState("Manhattan South");
  const [email, setEmail] = useState("mills@command.gov");
  const [phone, setPhone] = useState("+1 555-0192");
  
  const [isEditing, setIsEditing] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [showToast, setShowToast] = useState("");

  const navigate = useNavigate();

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      setSaveSuccess(true);
      setIsEditing(false);
      setTimeout(() => setSaveSuccess(false), 3000);
    }, 1000);
  };

  const handleTriggerToast = (text: string) => {
    setShowToast(text);
    setTimeout(() => setShowToast(""), 3000);
  };

  return (
    <div style={containerStyle}>
      {showToast && (
        <div style={toastAlertStyle}>
          <CheckCircle size={16} style={{ marginRight: "8px" }} />
          <span>{showToast}</span>
        </div>
      )}

      <div style={gridContainerStyle}>
        
        {/* Left Card: Account Card with profile placeholder */}
        <div style={leftColStyle}>
          <div className="glass-panel" style={cardStyle}>
            <div style={avatarSectionStyle}>
              {/* Profile Photo Placeholder */}
              <div style={avatarWrapperStyle}>
                <User size={48} color="#3B82F6" />
              </div>
              <h3 style={userNameStyle}>{name}</h3>
              <span style={userRoleBadgeStyle}>{role}</span>
              <span style={userRankLabelStyle}>{rank} // {officerId}</span>
            </div>

            <div style={dividerStyle}></div>

            <div style={badgeDetailsStyle}>
              <div style={detailRowStyle}>
                <span style={detailLabelStyle}>Clearance</span>
                <span style={detailValueStyle}>
                  <Shield size={12} color="#10B981" style={{ marginRight: "4px", display: "inline-block" }} /> 
                  Level 3 (Secret)
                </span>
              </div>
              <div style={detailRowStyle}>
                <span style={detailLabelStyle}>Police Station</span>
                <span style={detailValueStyle}>{station}</span>
              </div>
              <div style={detailRowStyle}>
                <span style={detailLabelStyle}>District Zone</span>
                <span style={detailValueStyle}>{district}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Right Card: Officer Details Forms */}
        <div style={rightColStyle} className="glass-panel">
          <div style={cardHeaderStyle}>
            <Fingerprint size={20} color="#3B82F6" style={{ marginRight: "8px" }} />
            <h4 style={cardTitleStyle}>Officer Identity Parameters</h4>
          </div>

          {saveSuccess && (
            <div style={successAlertStyle}>
              <CheckCircle size={16} style={{ marginRight: "8px" }} />
              <span>Officer profile synchronized successfully.</span>
            </div>
          )}

          <form onSubmit={handleUpdateProfile} style={formStyle}>
            <div style={formRowStyle}>
              <div style={{ ...formGroupStyle, flex: 1 }}>
                <label style={formLabelStyle}>OFFICER ID</label>
                <input
                  type="text"
                  value={officerId}
                  style={{ ...inputStyle, opacity: 0.6, cursor: "not-allowed" }}
                  disabled
                />
              </div>

              <div style={{ ...formGroupStyle, flex: 1 }}>
                <label style={formLabelStyle}>OFFICER RANK</label>
                <input
                  type="text"
                  value={rank}
                  onChange={(e) => setRank(e.target.value)}
                  style={inputStyle}
                  disabled={!isEditing}
                />
              </div>
            </div>

            <div style={formGroupStyle}>
              <label style={formLabelStyle}>OFFICER FULL NAME</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={inputStyle}
                disabled={!isEditing}
                required
              />
            </div>

            <div style={formRowStyle}>
              <div style={{ ...formGroupStyle, flex: 1 }}>
                <label style={formLabelStyle}>POLICE STATION</label>
                <input
                  type="text"
                  value={station}
                  onChange={(e) => setStation(e.target.value)}
                  style={inputStyle}
                  disabled={!isEditing}
                />
              </div>

              <div style={{ ...formGroupStyle, flex: 1 }}>
                <label style={formLabelStyle}>DISTRICT</label>
                <input
                  type="text"
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  style={inputStyle}
                  disabled={!isEditing}
                />
              </div>
            </div>

            <div style={formRowStyle}>
              <div style={{ ...formGroupStyle, flex: 1 }}>
                <label style={formLabelStyle}>SECURE EMAIL ADDRESS</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={inputStyle}
                  disabled={!isEditing}
                  required
                />
              </div>

              <div style={{ ...formGroupStyle, flex: 1 }}>
                <label style={formLabelStyle}>PHONE REGISTRATION</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  style={inputStyle}
                  disabled={!isEditing}
                />
              </div>
            </div>

            <div style={dividerStyle}></div>

            {/* Actions */}
            <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end" }}>
              {isEditing ? (
                <>
                  <button type="button" onClick={() => setIsEditing(false)} style={cancelBtnStyle}>
                    Cancel
                  </button>
                  <button type="submit" style={submitBtnStyle} disabled={saving}>
                    {saving ? "Saving..." : "Save Identity Parameters"}
                  </button>
                </>
              ) : (
                <>
                  <button type="button" onClick={() => setIsEditing(true)} style={submitBtnStyle}>
                    Edit Profile
                  </button>
                  <button type="button" onClick={() => setShowPasswordModal(true)} style={secondaryBtnStyle}>
                    Change Password
                  </button>
                </>
              )}
            </div>
          </form>
        </div>

      </div>

      {/* CHANGE PASSWORD MODAL */}
      {showPasswordModal && (
        <div style={modalOverlayStyle} onClick={() => setShowPasswordModal(false)}>
          <div style={modalContentStyle} className="glass-panel" onClick={(e) => e.stopPropagation()}>
            <div style={modalHeaderStyle}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <KeyRound size={18} color="#3B82F6" />
                <h4 style={modalTitleStyle}>Rotate Security Password</h4>
              </div>
              <button style={modalCloseBtnStyle} onClick={() => setShowPasswordModal(false)}><X size={18} /></button>
            </div>
            
            <div style={formStyle}>
              <div style={formGroupStyle}>
                <label style={formLabelStyle}>CURRENT PASSWORD</label>
                <input type="password" placeholder="••••••••" style={inputStyle} />
              </div>
              <div style={formGroupStyle}>
                <label style={formLabelStyle}>NEW PASSWORD</label>
                <input type="password" placeholder="••••••••" style={inputStyle} />
              </div>
              <div style={formGroupStyle}>
                <label style={formLabelStyle}>CONFIRM NEW PASSWORD</label>
                <input type="password" placeholder="••••••••" style={inputStyle} />
              </div>
            </div>

            <div style={modalActionsStyle}>
              <button onClick={() => setShowPasswordModal(false)} style={cancelBtnStyle}>Cancel</button>
              <button onClick={() => { setShowPasswordModal(false); handleTriggerToast("Security password rotated successfully."); }} style={submitBtnStyle}>Change Password</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

// Inline Styles
const containerStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "20px",
  flex: 1,
};

const gridContainerStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "1fr 1.8fr",
  gap: "25px",
  alignItems: "start",
};

const leftColStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "25px",
};

const rightColStyle: React.CSSProperties = {
  padding: "30px",
};

const cardStyle: React.CSSProperties = {
  padding: "25px",
  display: "flex",
  flexDirection: "column",
  gap: "15px",
};

const avatarSectionStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  textAlign: "center",
};

const avatarWrapperStyle: React.CSSProperties = {
  width: "80px",
  height: "80px",
  borderRadius: "50%",
  background: "rgba(37, 99, 235, 0.1)",
  border: "1px solid rgba(37, 99, 235, 0.2)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginBottom: "15px",
  boxShadow: "0 0 15px rgba(37, 99, 235, 0.15)",
};

const userNameStyle: React.CSSProperties = {
  fontSize: "18px",
  fontWeight: "600",
  color: "var(--text-primary)",
  margin: 0,
};

const userRoleBadgeStyle: React.CSSProperties = {
  fontSize: "11px",
  fontWeight: "700",
  color: "#3B82F6",
  textTransform: "uppercase",
  letterSpacing: "1px",
  marginTop: "4px",
};

const userRankLabelStyle: React.CSSProperties = {
  fontSize: "11.5px",
  color: "var(--text-muted)",
  marginTop: "2px",
};

const dividerStyle: React.CSSProperties = {
  height: "1px",
  background: "rgba(255, 255, 255, 0.05)",
  margin: "5px 0",
};

const badgeDetailsStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "10px",
};

const detailRowStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  fontSize: "12.5px",
};

const detailLabelStyle: React.CSSProperties = {
  color: "#64748B",
};

const detailValueStyle: React.CSSProperties = {
  color: "var(--text-primary)",
  fontWeight: "500",
};

const cardHeaderStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  borderBottom: "1px solid var(--border-color)",
  paddingBottom: "12px",
  marginBottom: "18px",
};

const cardTitleStyle: React.CSSProperties = {
  fontSize: "15px",
  fontWeight: "600",
  margin: 0,
};

const rotateBtnStyle: React.CSSProperties = {
  background: "rgba(255, 255, 255, 0.03)",
  border: "1px solid var(--border-color)",
  color: "var(--text-primary)",
  borderRadius: "6px",
  padding: "10px",
  fontSize: "12.5px",
  fontWeight: "600",
  cursor: "pointer",
  transition: "all 0.2s ease",
  textAlign: "center",
};

const successAlertStyle: React.CSSProperties = {
  background: "rgba(16, 185, 129, 0.08)",
  border: "1px solid rgba(16, 185, 129, 0.2)",
  borderRadius: "6px",
  padding: "12px",
  fontSize: "13px",
  color: "#10B981",
  display: "flex",
  alignItems: "center",
  marginBottom: "20px",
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

const formRowStyle: React.CSSProperties = {
  display: "flex",
  gap: "15px",
};

const formLabelStyle: React.CSSProperties = {
  fontSize: "10px",
  fontWeight: "700",
  color: "#94A3B8",
  letterSpacing: "0.5px",
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  background: "var(--bg-tertiary)",
  border: "1px solid var(--border-color)",
  borderRadius: "6px",
  color: "var(--text-primary)",
  fontSize: "13px",
  outline: "none",
  padding: "10px 14px",
};

const submitBtnStyle: React.CSSProperties = {
  backgroundColor: "var(--accent-blue)",
  color: "var(--text-primary)",
  border: "none",
  borderRadius: "6px",
  padding: "12px 24px",
  fontSize: "13px",
  fontWeight: "600",
  cursor: "pointer",
  boxShadow: "0 2px 8px var(--accent-blue-glow)",
};

const secondaryBtnStyle: React.CSSProperties = {
  background: "rgba(255, 255, 255, 0.03)",
  border: "1px solid var(--border-color)",
  color: "var(--text-primary)",
  borderRadius: "6px",
  padding: "12px 24px",
  fontSize: "13px",
  fontWeight: "600",
  cursor: "pointer",
};

const cancelBtnStyle: React.CSSProperties = {
  background: "rgba(255, 255, 255, 0.05)",
  border: "1px solid var(--border-color)",
  color: "var(--text-primary)",
  borderRadius: "6px",
  padding: "12px 24px",
  fontSize: "13px",
  fontWeight: "600",
  cursor: "pointer",
};

const toastAlertStyle: React.CSSProperties = {
  background: "rgba(16, 185, 129, 0.08)",
  border: "1px solid rgba(16, 185, 129, 0.2)",
  borderRadius: "6px",
  padding: "12px 16px",
  fontSize: "13px",
  color: "#10B981",
  display: "flex",
  alignItems: "center",
};

/* Modal Overlay */
const modalOverlayStyle: React.CSSProperties = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "rgba(0, 0, 0, 0.7)",
  zIndex: 1000,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "20px",
  backdropFilter: "blur(6px)",
};

const modalContentStyle: React.CSSProperties = {
  width: "100%",
  maxWidth: "480px",
  padding: "30px",
  background: "var(--bg-secondary)",
};

const modalHeaderStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  borderBottom: "1px solid var(--border-color)",
  paddingBottom: "15px",
  marginBottom: "20px",
};

const modalTitleStyle: React.CSSProperties = {
  fontSize: "16px",
  fontWeight: "600",
  letterSpacing: "0.5px",
  margin: 0,
};

const modalCloseBtnStyle: React.CSSProperties = {
  background: "none",
  border: "none",
  color: "#64748B",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
};

const modalActionsStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "flex-end",
  gap: "12px",
  marginTop: "20px",
  borderTop: "1px solid var(--border-color)",
  paddingTop: "15px",
};

export default Profile;
