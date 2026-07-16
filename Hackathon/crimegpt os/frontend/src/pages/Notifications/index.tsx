import React, { useState } from "react";
import { Bell, BellOff, Check, ShieldAlert, Info, Trash2, CheckCircle2, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../constants/routes";

interface NotificationItem {
  id: string;
  timestamp: string;
  type: "Case Updates" | "Evidence Uploaded" | "AI Analysis Complete" | "Document Generated" | "System Alerts";
  title: string;
  message: string;
  read: boolean;
}

const initialNotifications: NotificationItem[] = [
  {
    id: "NTF-901",
    timestamp: "15-07-2026 18:02 UTC",
    type: "Case Updates",
    title: "CASE STATUS ESCALATION",
    message: "Case file CAS-402 (Commercial Theft) has been marked as 'Chargesheet Submission Pending'.",
    read: false
  },
  {
    id: "NTF-902",
    timestamp: "15-07-2026 17:45 UTC",
    type: "Evidence Uploaded",
    title: "DIGITAL EVIDENCE REGISTERED",
    message: "Security video cctv_footage_clp.mp4 (EV-902) cataloged in vault. SHA-256 verified.",
    read: false
  },
  {
    id: "NTF-903",
    timestamp: "15-07-2026 16:50 UTC",
    type: "AI Analysis Complete",
    title: "AI ENTITY PARSING RESULT",
    message: "CrimeGPT parsed Midtown break-in facts. Isolated 2 key IPC statutes sections matches.",
    read: false
  },
  {
    id: "NTF-904",
    timestamp: "15-07-2026 15:10 UTC",
    type: "Document Generated",
    title: "FIR DRAFT EXPORTED",
    message: "First Information Report document generated for complainant Markus Vance. Stored as PDF.",
    read: true
  },
  {
    id: "NTF-905",
    timestamp: "15-07-2026 11:20 UTC",
    type: "System Alerts",
    title: "API HANDSHAKE FAILURE ALERT",
    message: "CCTNS integration gateway timeout. Attempting automated reconnection socket.",
    read: true
  }
];

const Notifications: React.FC = () => {
  const [notifications, setNotifications] = useState<NotificationItem[]>(initialNotifications);
  const [activeFilter, setActiveFilter] = useState<string>("All");
  
  const [showToast, setShowToast] = useState("");

  const navigate = useNavigate();

  const handleTriggerToast = (text: string) => {
    setShowToast(text);
    setTimeout(() => setShowToast(""), 3000);
  };

  const handleMarkRead = (id: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
    handleTriggerToast("Notification marked as read.");
  };

  const handleClearAll = () => {
    setNotifications([]);
    handleTriggerToast("Clear all notifications placeholders triggered.");
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const filteredNotifications = notifications.filter(n => {
    if (activeFilter === "All") return true;
    return n.type === activeFilter;
  });

  return (
    <div style={containerStyle}>
      
      {showToast && (
        <div style={toastAlertStyle}>
          <CheckCircle2 size={16} style={{ marginRight: "8px" }} />
          <span>{showToast}</span>
        </div>
      )}

      {/* Header controls toolbar */}
      <div style={controlsRowStyle} className="glass-panel">
        <div style={countContainerStyle}>
          <Bell size={20} color="#3B82F6" style={{ marginRight: "10px" }} />
          <h4 style={panelTitleStyle}>Command Alerts Ledger</h4>
          {unreadCount > 0 && (
            <span style={unreadBadgeCountStyle}>{unreadCount} UNREAD</span>
          )}
        </div>

        <div style={actionsGroupStyle}>
          <button 
            style={clearBtnStyle} 
            onClick={handleClearAll}
            disabled={notifications.length === 0}
          >
            <Trash2 size={14} style={{ marginRight: "6px" }} />
            Clear All Alerts
          </button>
        </div>
      </div>

      {/* Filter Categories badges */}
      <div style={categoriesRowStyle} className="glass-panel">
        {["All", "Case Updates", "Evidence Uploaded", "AI Analysis Complete", "Document Generated", "System Alerts"].map(filterVal => (
          <button
            key={filterVal}
            onClick={() => setActiveFilter(filterVal)}
            style={{
              ...categoryBadgeBtnStyle,
              backgroundColor: activeFilter === filterVal ? "rgba(37, 99, 235, 0.15)" : "transparent",
              borderColor: activeFilter === filterVal ? "#3B82F6" : "rgba(255,255,255,0.05)",
              color: activeFilter === filterVal ? "var(--text-primary)" : "#94A3B8"
            }}
          >
            {filterVal}
          </button>
        ))}
      </div>

      {/* Main notifications list cards */}
      <div style={listContainerStyle}>
        {filteredNotifications.length > 0 ? (
          filteredNotifications.map((notif) => (
            <div
              key={notif.id}
              className="glass-panel"
              style={{
                ...notifCardStyle,
                borderLeft: notif.type === "System Alerts" ? "4px solid #EF4444" : 
                             notif.type === "Evidence Uploaded" ? "4px solid #10B981" : 
                             notif.type === "AI Analysis Complete" ? "4px solid #06B6D4" : "4px solid #3B82F6",
                opacity: notif.read ? 0.75 : 1,
              }}
            >
              <div style={notifHeaderStyle}>
                <div style={notifTitleGroupStyle}>
                  {notif.type === "System Alerts" ? (
                    <ShieldAlert size={16} color="#EF4444" />
                  ) : notif.type === "Evidence Uploaded" ? (
                    <Info size={16} color="#10B981" />
                  ) : (
                    <Bell size={16} color="#3B82F6" />
                  )}
                  <strong style={notifTitleStyle}>{notif.title}</strong>
                  <span style={notifIdStyle}>{notif.id} // {notif.type}</span>
                </div>
                
                <span style={notifTimeStyle}>{notif.timestamp}</span>
              </div>

              <p style={notifMessageStyle}>{notif.message}</p>

              <div style={notifFooterStyle}>
                {!notif.read ? (
                  <button
                    onClick={() => handleMarkRead(notif.id)}
                    style={markReadBtnStyle}
                  >
                    <Check size={14} style={{ marginRight: "4px" }} />
                    Mark as Read
                  </button>
                ) : (
                  <span style={acknowledgedTextStyle}>
                    <CheckCheckIcon />
                    Acknowledged
                  </span>
                )}
              </div>
            </div>
          ))
        ) : (
          <div style={noResultsContainerStyle} className="glass-panel">
            <BellOff size={28} color="#64748B" style={{ marginBottom: "8px" }} />
            <div>No alerts registered in this category.</div>
          </div>
        )}
      </div>


    </div>
  );
};

// Check check icon placeholder
const CheckCheckIcon = () => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="14" 
    height="14" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="#10B981" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
    style={{ marginRight: "4px" }}
  >
    <path d="M18 6 7 17l-5-5" />
    <path d="m22 10-7.5 7.5L13 16" />
  </svg>
);

// Layout styles matching dark navy Portal theme
const containerStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "20px",
  flex: 1,
};

const controlsRowStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "16px 20px",
  flexWrap: "wrap",
  gap: "15px",
};

const countContainerStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
};

const panelTitleStyle: React.CSSProperties = {
  fontSize: "14px",
  fontWeight: "600",
  color: "var(--text-primary)",
  margin: 0,
};

const unreadBadgeCountStyle: React.CSSProperties = {
  fontSize: "9px",
  fontWeight: "700",
  padding: "2px 6px",
  borderRadius: "4px",
  backgroundColor: "rgba(239, 68, 68, 0.15)",
  color: "#EF4444",
  marginLeft: "10px",
  letterSpacing: "0.5px",
};

const actionsGroupStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "15px",
};

const clearBtnStyle: React.CSSProperties = {
  backgroundColor: "rgba(255, 255, 255, 0.05)",
  border: "1px solid var(--border-color)",
  color: "var(--text-primary)",
  borderRadius: "6px",
  padding: "10px 16px",
  fontSize: "12.5px",
  fontWeight: "600",
  display: "flex",
  alignItems: "center",
  cursor: "pointer",
  transition: "all 0.2s ease",
};

const categoriesRowStyle: React.CSSProperties = {
  display: "flex",
  gap: "8px",
  flexWrap: "wrap",
  padding: "14px 20px",
};

const categoryBadgeBtnStyle: React.CSSProperties = {
  border: "1px solid",
  borderRadius: "30px",
  padding: "4px 14px",
  fontSize: "11.5px",
  cursor: "pointer",
  transition: "all 0.2s ease",
};

const listContainerStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "15px",
};

const notifCardStyle: React.CSSProperties = {
  padding: "20px",
  display: "flex",
  flexDirection: "column",
  gap: "10px",
};

const notifHeaderStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const notifTitleGroupStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "8px",
};

const notifTitleStyle: React.CSSProperties = {
  fontSize: "13.5px",
  color: "var(--text-primary)",
  letterSpacing: "0.5px",
};

const notifIdStyle: React.CSSProperties = {
  fontSize: "10px",
  fontFamily: "monospace",
  color: "#64748B",
};

const notifTimeStyle: React.CSSProperties = {
  fontSize: "11px",
  color: "#64748B",
  fontFamily: "monospace",
};

const notifMessageStyle: React.CSSProperties = {
  fontSize: "13px",
  color: "var(--text-secondary)",
  lineHeight: "1.5",
  margin: 0,
};

const notifFooterStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "flex-end",
  borderTop: "1px solid rgba(255, 255, 255, 0.03)",
  paddingTop: "10px",
  marginTop: "5px",
};

const markReadBtnStyle: React.CSSProperties = {
  background: "none",
  border: "1px solid rgba(16, 185, 129, 0.3)",
  color: "#10B981",
  borderRadius: "4px",
  padding: "6px 12px",
  fontSize: "11.5px",
  fontWeight: "600",
  cursor: "pointer",
  display: "inline-flex",
  alignItems: "center",
  transition: "all 0.2s ease",
};

const acknowledgedTextStyle: React.CSSProperties = {
  fontSize: "11.5px",
  color: "#64748B",
  display: "inline-flex",
  alignItems: "center",
};

const noResultsContainerStyle: React.CSSProperties = {
  padding: "45px",
  textAlign: "center",
  color: "#64748B",
};

/* Quick Actions Card */
const quickActionsCardStyle: React.CSSProperties = {
  padding: "20px",
  display: "flex",
  flexDirection: "column",
  gap: "15px",
};

const quickActionsHeaderStyle: React.CSSProperties = {
  margin: 0,
  fontSize: "13px",
  fontWeight: "700",
  color: "var(--text-secondary)",
  letterSpacing: "0.5px",
};

const quickActionsRowStyle: React.CSSProperties = {
  display: "flex",
  gap: "12px",
  flexWrap: "wrap",
};

const actionBtnStyle: React.CSSProperties = {
  background: "rgba(255, 255, 255, 0.03)",
  border: "1px solid var(--border-color)",
  color: "var(--text-primary)",
  borderRadius: "6px",
  padding: "10px 16px",
  fontSize: "12px",
  fontWeight: "600",
  cursor: "pointer",
  display: "inline-flex",
  alignItems: "center",
  transition: "all 0.2s ease",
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

export default Notifications;
