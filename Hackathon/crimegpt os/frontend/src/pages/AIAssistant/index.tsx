import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { ROUTES } from "../../constants/routes";
import { 
  Send, Mic, Paperclip, MessageSquare, Plus, Cpu, 
  Trash2, Copy, Check, Info, ArrowRight, CornerDownLeft, 
  Sparkles, Scale, Image, Binary, FileText 
} from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  text: string;
  timestamp: string;
}

interface MockConversation {
  id: string;
  title: string;
  messages: Message[];
}

const AI_RESPONSES: Record<string, string> = {
  "Summarize FIR": "Mainframe parsed FIR-2026-0922:\n\n- Complainant Markus Vance (Owner of Midtown Logistics) reports entry door lock cylinders sheared off around 03:45 AM.\n- High-value electronic inventory reported stolen. Loss valuation: $12,500.\n- Suspect remained unidentified (stature matches camera feed, ~6ft height, dark hooded jacket).\n- First responder: Officer Mills. Patrol dispatched at 04:12 AM.",
  
  "Analyse Evidence": "Analyzing Item EV-902 (security footage clip):\n\n- Entity Detected: Adult male, wearing reflective gloves and a dark face mask, carrying a battery-operated grinder drill.\n- Timeline Match: Enters perimeter gates at 03:32:15, exits with storage container at 03:48:10.\n- License Plate Status: Mapped black sedan vehicle. Plate details obscured due to high-beam glare, but body lines match a 2018 Ford Fusion model.",
  
  "Recommend IPC Sections": "Recommended IPC/Statutes charging counts for case file:\n\n1. IPC Section 379 (Punishment for theft) - Standard larceny definition.\n2. IPC Section 461 (Dishonestly breaking open closed receptacle containing property) - Applicable for lock destruction.\n3. IPC Section 457 (Lurking house-trespass or house-breaking by night) - Night entry felony classification.",
  
  "Generate Chargesheet": "Drafting chargesheet summary template:\n\n- Court District: Southern District Criminal Division\n- Defendant: Suspect Unknown (Aliases pending camera vector match)\n- Charged Violations: Larceny under Sect 379 / Property Breakage Sect 461\n- Prosecution Evidence: Incident CCTV feed log EV-902, statement of security officer Clara Cooper, and cylinder metal shavings analysis.",
  
  "Prepare Witness Questions": "Proposed interrogatives for witness Clara Cooper (security guard):\n\n1. At what exact timestamp did you first hear drilling noise vectors near sector 4?\n2. Did you notice any dark sedans patrolling the frontage lanes prior to the incident?\n3. Did the suspect communicate via radio or mobile device during the trespass timeline?",
  
  "Legal Advice": "Statutory consultation logs:\n\nUnder NY Penal Law 140.25 (Burglary in the second degree), building entry at night constitutes a Class C felony when accompanied by auxiliary indicators (such as carrying drilling instruments or committing larceny). Recommended action: draft arrest warrant profiles immediately.",
  
  "Investigation Suggestions": "Investigative actions checklist:\n\n- Check local pawn registries for matching electronics serial ids.\n- Retrieve CCTV logs from the neighboring intersection (3rd and 5th Ave) to isolate the escape sedan's plate.\n- Interview the janitorial staff regarding gate padlock access history."
};

const mockConversationsList: MockConversation[] = [
  {
    id: "conv-1",
    title: "Logistics Theft Linkage",
    messages: [
      { id: "m1", role: "user", text: "Summarize FIR details for CAS-402", timestamp: "15-07-2026 10:30" },
      { id: "m2", role: "assistant", text: "FIR-2026-0922 details parsed. Complainant Markus Vance reports entry door lock cylinders sheared off. Value of missing electronics assets exceeds $12,000.", timestamp: "15-07-2026 10:30" }
    ]
  },
  {
    id: "conv-2",
    title: "Subway Assault Analysis",
    messages: [
      { id: "m3", role: "user", text: "What charging sections apply to subway assault?", timestamp: "14-07-2026 16:45" },
      { id: "m4", role: "assistant", text: "IPC Section 323 (Voluntarily causing hurt) and Section 352 (Assault without grave provocation) are recommended for transit platform altercations.", timestamp: "14-07-2026 16:46" }
    ]
  }
];

const AIAssistant: React.FC = () => {
  const [conversations, setConversations] = useState<MockConversation[]>(mockConversationsList);
  const [activeConvId, setActiveConvId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [copiedMsgId, setCopiedMsgId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleStartNewChat = () => {
    setActiveConvId(null);
    setMessages([]);
    setInputValue("");
  };

  const handleSelectConversation = (conv: MockConversation) => {
    setActiveConvId(conv.id);
    setMessages(conv.messages);
    setInputValue("");
  };

  const handleCopyMessage = (msgId: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedMsgId(msgId);
    setTimeout(() => setCopiedMsgId(null), 2000);
  };

  const handleClearChat = () => {
    setMessages([]);
    if (activeConvId) {
      setConversations(prev => prev.map(c => c.id === activeConvId ? { ...c, messages: [] } : c));
    }
  };

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: `usr-${Date.now()}`,
      role: "user",
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };

    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setInputValue("");
    setIsTyping(true);

    // Save to conversation list if active
    if (activeConvId) {
      setConversations(prev => prev.map(c => c.id === activeConvId ? { ...c, messages: updatedMessages } : c));
    }

    // Delay simulated response
    setTimeout(() => {
      let aiText = "Mainframe feed synchronized. Analysis complete. I have cross-referenced parameters against the database. Recommend deploying patrol units near Midtown logistics zone.";
      
      // Check for prompt matches
      const promptMatch = Object.keys(AI_RESPONSES).find(key => 
        text.toLowerCase().includes(key.toLowerCase())
      );

      if (promptMatch) {
        aiText = AI_RESPONSES[promptMatch];
      }

      const aiMsg: Message = {
        id: `ai-${Date.now()}`,
        role: "assistant",
        text: aiText,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      };

      const finalMessages = [...updatedMessages, aiMsg];
      setMessages(finalMessages);
      setIsTyping(false);

      if (activeConvId) {
        setConversations(prev => prev.map(c => c.id === activeConvId ? { ...c, messages: finalMessages } : c));
      } else {
        // Create new session in sidebar list
        const newId = `conv-${Date.now()}`;
        const newTitle = text.length > 22 ? `${text.substring(0, 22)}...` : text;
        const newConv: MockConversation = { id: newId, title: newTitle, messages: finalMessages };
        setConversations(prev => [newConv, ...prev]);
        setActiveConvId(newId);
      }
    }, 1200);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage(inputValue);
    }
  };

  return (
    <div style={containerStyle}>
      
      {/* 1. Sidebar - History & Actions */}
      <aside style={sidebarStyle} className="glass-panel">
        <button style={newChatBtnStyle} onClick={handleStartNewChat}>
          <Plus size={16} style={{ marginRight: "6px" }} />
          New Investigation Chat
        </button>

        <div style={sidebarTitleStyle}>CONVERSATION HISTORY</div>

        <div style={historyListStyle}>
          {conversations.map((conv) => (
            <button
              key={conv.id}
              onClick={() => handleSelectConversation(conv)}
              style={{
                ...historyItemStyle,
                backgroundColor: activeConvId === conv.id ? "rgba(37, 99, 235, 0.15)" : "transparent",
                borderColor: activeConvId === conv.id ? "#3B82F6" : "rgba(255,255,255,0.03)",
                color: activeConvId === conv.id ? "var(--text-primary)" : "#94A3B8"
              }}
            >
              <MessageSquare size={14} style={{ marginRight: "8px", flexShrink: 0 }} />
              <span style={historyItemTitleStyle}>{conv.title}</span>
            </button>
          ))}
        </div>

        <div style={sidebarTitleStyle}>RELATED OPERATIONS</div>
        <div style={operationsGroupStyle}>
          <Link to={ROUTES.EVIDENCE} style={opLinkStyle}>
            <Image size={14} style={{ marginRight: "8px" }} /> Seal Evidence
          </Link>
          <Link to={ROUTES.OCR} style={opLinkStyle}>
            <Binary size={14} style={{ marginRight: "8px" }} /> Open OCR Engine
          </Link>
          <Link to={ROUTES.LEGAL} style={opLinkStyle}>
            <Scale size={14} style={{ marginRight: "8px" }} /> Legal Intelligence
          </Link>
          <Link to={ROUTES.DOCUMENTS} style={opLinkStyle}>
            <FileText size={14} style={{ marginRight: "8px" }} /> Warrant Documents
          </Link>
        </div>
      </aside>

      {/* 2. Main Chat Panel */}
      <div style={chatMainPanelStyle}>
        
        {messages.length === 0 ? (
          /* Welcome/Home View */
          <div style={welcomeContainerStyle}>
            <div style={welcomeLogoStyle}>
              <Cpu size={32} color="#06B6D4" />
            </div>
            <h3 style={welcomeTitleStyle}>CrimeGPT Co-Investigator</h3>
            <p style={welcomeDescStyle}>
              Mainframe connected. Ask questions regarding FIR entries, evidence objects, statutory codes, or legal documents templates.
            </p>

            <div style={suggestedPromptsHeaderStyle}>
              <Sparkles size={14} color="#EAB308" />
              <span>SUGGESTED INVESTIGATION PROMPTS</span>
            </div>

            <div style={promptsGridStyle}>
              {Object.keys(AI_RESPONSES).map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(prompt)}
                  style={promptCardStyle}
                  className="glass-panel"
                >
                  <span style={promptTitleStyle}>{prompt}</span>
                  <ArrowRight size={12} style={promptArrowStyle} />
                </button>
              ))}
            </div>
          </div>
        ) : (
          /* Active Chat Feed */
          <div style={chatWorkspaceStyle}>
            <div style={chatHeaderRowStyle}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={secureLiveDotStyle}></span>
                <span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: "0.5px" }}>ACTIVE IN-MEMORY SESSION</span>
              </div>
              <button style={clearChatBtnStyle} onClick={handleClearChat} title="Clear conversation">
                <Trash2 size={14} style={{ marginRight: "4px" }} /> Clear feed
              </button>
            </div>

            <div style={messagesFeedStyle}>
              {messages.map((msg) => (
                <div 
                  key={msg.id}
                  style={{
                    ...messageRowStyle,
                    justifyContent: msg.role === "user" ? "flex-end" : "flex-start"
                  }}
                >
                  <div 
                    style={{
                      ...messageBubbleStyle,
                      backgroundColor: msg.role === "user" ? "rgba(37, 99, 235, 0.2)" : "rgba(255, 255, 255, 0.02)",
                      border: msg.role === "user" ? "1px solid rgba(37, 99, 235, 0.3)" : "1px solid rgba(255, 255, 255, 0.04)",
                      borderRadius: msg.role === "user" ? "12px 12px 2px 12px" : "12px 12px 12px 2px"
                    }}
                  >
                    <div style={bubbleHeaderStyle}>
                      <span style={{ 
                        ...bubbleRoleStyle, 
                        color: msg.role === "user" ? "#60A5FA" : "#22D3EE" 
                      }}>
                        {msg.role === "user" ? "OPERATOR" : "CRIMEGPT AI"}
                      </span>
                      <span style={bubbleTimeStyle}>{msg.timestamp}</span>
                    </div>
                    
                    <p style={bubbleTextStyle}>{msg.text}</p>

                    {msg.role === "assistant" && (
                      <button 
                        style={copyBtnStyle} 
                        onClick={() => handleCopyMessage(msg.id, msg.text)}
                        title="Copy Response"
                      >
                        {copiedMsgId === msg.id ? (
                          <>
                            <Check size={12} style={{ marginRight: "4px" }} color="#10B981" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy size={12} style={{ marginRight: "4px" }} />
                            Copy Response
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div style={messageRowStyle}>
                  <div style={{ ...messageBubbleStyle, background: "rgba(255,255,255,0.01)", border: "1px solid rgba(255,255,255,0.03)" }}>
                    <div style={typingIndicatorStyle}>
                      <span style={typingDotStyle}></span>
                      <span style={{ ...typingDotStyle, animationDelay: "0.2s" }}></span>
                      <span style={{ ...typingDotStyle, animationDelay: "0.4s" }}></span>
                    </div>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef}></div>
            </div>
          </div>
        )}

        {/* Input Controls Row */}
        <div style={inputContainerRowStyle}>
          <div style={textareaWrapperStyle} className="glass-panel">
            <textarea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Ask CrimeGPT AI about statutory sections, cases profiles, or evidence items..."
              rows={2}
              style={textareaStyle}
            />
            <div style={inputBottomActionsRowStyle}>
              <div style={actionButtonsGroupStyle}>
                <button style={inputIconBtnStyle} title="Attach evidence logs placeholder">
                  <Paperclip size={16} />
                </button>
                <button style={inputIconBtnStyle} title="Voice dictate placeholder">
                  <Mic size={16} />
                </button>
              </div>

              <button 
                style={{
                  ...sendBtnStyle,
                  opacity: inputValue.trim() ? 1 : 0.5,
                  cursor: inputValue.trim() ? "pointer" : "default"
                }}
                disabled={!inputValue.trim()}
                onClick={() => handleSendMessage(inputValue)}
              >
                <Send size={14} style={{ marginRight: "6px" }} />
                Send Request
                <span style={enterHintStyle}><CornerDownLeft size={10} /></span>
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* 3. Right Sidebar - AI Telemetry Info */}
      <aside style={telemetryPanelStyle} className="glass-panel">
        <div style={telemetryHeaderStyle}>
          <Cpu size={16} color="#06B6D4" />
          <h4 style={{ margin: 0, fontSize: "12.5px" }}>AI STATUS TELEMETRY</h4>
        </div>

        <div style={telemetrySectionStyle}>
          <span style={telemetryLabelStyle}>CORE MODEL SPECIFICATION</span>
          <span style={telemetryValStyle}>Llama-3-CrimeGPT-70B</span>
        </div>

        <div style={telemetrySectionStyle}>
          <span style={telemetryLabelStyle}>MODES STATE</span>
          <span style={{ ...telemetryValStyle, color: "#10B981" }}>ONLINE // DUAL PIPELINES</span>
        </div>

        <div style={telemetryDividerStyle}></div>

        <div style={telemetrySectionStyle}>
          <span style={telemetryLabelStyle}>CONNECTED MODULES</span>
          <div style={modulesListStyle}>
            <span style={moduleBadgeStyle}>M-04 cases</span>
            <span style={moduleBadgeStyle}>M-07 OCR</span>
            <span style={moduleBadgeStyle}>M-05 Legal API</span>
          </div>
        </div>

        <div style={telemetryDividerStyle}></div>

        <div style={telemetrySectionStyle}>
          <span style={telemetryLabelStyle}>SESSION TOKENS CONSUMED</span>
          <span style={telemetryValStyle}>3,412 / 100,000 max</span>
        </div>

        <div style={telemetrySectionStyle}>
          <span style={telemetryLabelStyle}>SYSTEM LATENCY RATE</span>
          <span style={telemetryValStyle}>180ms</span>
        </div>

        <div style={telemetryDividerStyle}></div>

        <div style={disclaimerBoxStyle}>
          <Info size={14} color="#3B82F6" style={{ flexShrink: 0, marginTop: "2px" }} />
          <span style={disclaimerTextStyle}>
            SYSTEM DISCLAIMER: CrimeGPT responses constitute technical summaries and advisory legal options only. Verify citations against updated Penal Code files.
          </span>
        </div>
      </aside>

    </div>
  );
};

// CSS-in-JS Layout Styles matching modern glass navy UI
const containerStyle: React.CSSProperties = {
  display: "flex",
  gap: "25px",
  flex: 1,
  height: "calc(100vh - var(--navbar-height) - 60px)",
  alignItems: "stretch",
};

/* Sidebar styles */
const sidebarStyle: React.CSSProperties = {
  width: "250px",
  padding: "20px 15px",
  display: "flex",
  flexDirection: "column",
  background: "var(--bg-secondary)",
  borderRight: "1px solid var(--border-color)",
};

const newChatBtnStyle: React.CSSProperties = {
  width: "100%",
  backgroundColor: "var(--accent-blue)",
  color: "var(--text-primary)",
  border: "none",
  borderRadius: "6px",
  padding: "10px",
  fontSize: "12px",
  fontWeight: "600",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
  boxShadow: "0 2px 8px var(--accent-blue-glow)",
  marginBottom: "20px",
};

const sidebarTitleStyle: React.CSSProperties = {
  fontSize: "9px",
  fontWeight: "700",
  color: "var(--text-secondary)",
  letterSpacing: "1px",
  marginBottom: "8px",
};

const historyListStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "6px",
  flex: 1,
  overflowY: "auto",
  marginBottom: "20px",
};

const historyItemStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  padding: "8px 12px",
  background: "none",
  border: "1px solid transparent",
  borderRadius: "6px",
  textAlign: "left",
  fontSize: "12px",
  cursor: "pointer",
  transition: "all 0.2s ease",
  fontFamily: "inherit",
};

const historyItemTitleStyle: React.CSSProperties = {
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
  width: "100%",
};

const operationsGroupStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "8px",
};

const opLinkStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  fontSize: "12px",
  color: "#94A3B8",
  textDecoration: "none",
  padding: "6px 12px",
  borderRadius: "6px",
  transition: "all 0.2s ease",
};

/* Main Chat Workspace */
const chatMainPanelStyle: React.CSSProperties = {
  flex: 1,
  display: "flex",
  flexDirection: "column",
  height: "100%",
  position: "relative",
};

const welcomeContainerStyle: React.CSSProperties = {
  flex: 1,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  textAlign: "center",
  padding: "20px",
  maxWidth: "600px",
  margin: "0 auto",
};

const welcomeLogoStyle: React.CSSProperties = {
  width: "60px",
  height: "60px",
  borderRadius: "12px",
  background: "rgba(6, 182, 212, 0.1)",
  border: "1px solid rgba(6, 182, 212, 0.2)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginBottom: "15px",
  boxShadow: "0 0 15px rgba(6, 182, 212, 0.15)",
};

const welcomeTitleStyle: React.CSSProperties = {
  fontSize: "20px",
  fontWeight: "700",
  letterSpacing: "-0.5px",
  margin: 0,
};

const welcomeDescStyle: React.CSSProperties = {
  fontSize: "13px",
  color: "var(--text-secondary)",
  lineHeight: "1.5",
  margin: "6px 0 25px 0",
};

const suggestedPromptsHeaderStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "6px",
  fontSize: "10px",
  fontWeight: "700",
  color: "var(--text-secondary)",
  letterSpacing: "0.5px",
  marginBottom: "12px",
};

const promptsGridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "10px",
  width: "100%",
};

const promptCardStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "12px 16px",
  background: "rgba(255,255,255,0.01)",
  borderRadius: "8px",
  border: "1px solid rgba(255,255,255,0.03)",
  textAlign: "left",
  cursor: "pointer",
  transition: "all 0.2s ease",
  width: "100%",
};

const promptTitleStyle: React.CSSProperties = {
  fontSize: "12px",
  fontWeight: "600",
  color: "var(--text-primary)",
};

const promptArrowStyle: React.CSSProperties = {
  color: "#475569",
};

/* Active Chat styles */
const chatWorkspaceStyle: React.CSSProperties = {
  flex: 1,
  display: "flex",
  flexDirection: "column",
  overflow: "hidden",
};

const chatHeaderRowStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "10px 10px 10px 5px",
  borderBottom: "1px solid var(--border-color)",
};

const secureLiveDotStyle: React.CSSProperties = {
  width: "6px",
  height: "6px",
  borderRadius: "50%",
  backgroundColor: "#10B981",
  boxShadow: "0 0 6px #10B981",
};

const clearChatBtnStyle: React.CSSProperties = {
  background: "none",
  border: "none",
  color: "#EF4444",
  fontSize: "11px",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  padding: "4px 8px",
  borderRadius: "4px",
};

const messagesFeedStyle: React.CSSProperties = {
  flex: 1,
  overflowY: "auto",
  padding: "20px 5px",
  display: "flex",
  flexDirection: "column",
  gap: "15px",
};

const messageRowStyle: React.CSSProperties = {
  display: "flex",
  width: "100%",
};

const messageBubbleStyle: React.CSSProperties = {
  padding: "14px 16px",
  maxWidth: "75%",
  display: "flex",
  flexDirection: "column",
  gap: "6px",
};

const bubbleHeaderStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "30px",
  marginBottom: "2px",
};

const bubbleRoleStyle: React.CSSProperties = {
  fontSize: "9px",
  fontWeight: "700",
  letterSpacing: "0.5px",
};

const bubbleTimeStyle: React.CSSProperties = {
  fontSize: "9.5px",
  color: "#64748B",
  fontFamily: "monospace",
};

const bubbleTextStyle: React.CSSProperties = {
  fontSize: "13px",
  color: "var(--text-primary)",
  lineHeight: "1.5",
  margin: 0,
  whiteSpace: "pre-line",
};

const copyBtnStyle: React.CSSProperties = {
  alignSelf: "flex-start",
  background: "none",
  border: "none",
  padding: "4px 6px",
  fontSize: "10.5px",
  color: "#64748B",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  marginTop: "4px",
};

/* Typing Indicator */
const typingIndicatorStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "4px",
  padding: "6px 0",
};

const typingDotStyle: React.CSSProperties = {
  width: "6px",
  height: "6px",
  borderRadius: "50%",
  backgroundColor: "#06B6D4",
  animation: "bounce 1.4s infinite ease-in-out both",
};

/* Input elements */
const inputContainerRowStyle: React.CSSProperties = {
  padding: "15px 0 0 0",
  borderTop: "1px solid var(--border-color)",
};

const textareaWrapperStyle: React.CSSProperties = {
  padding: "10px",
  display: "flex",
  flexDirection: "column",
  gap: "10px",
};

const textareaStyle: React.CSSProperties = {
  background: "transparent",
  border: "none",
  outline: "none",
  color: "var(--text-primary)",
  fontSize: "13px",
  resize: "none",
  fontFamily: "inherit",
  width: "100%",
};

const inputBottomActionsRowStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const actionButtonsGroupStyle: React.CSSProperties = {
  display: "flex",
  gap: "8px",
};

const inputIconBtnStyle: React.CSSProperties = {
  background: "rgba(255,255,255,0.03)",
  border: "1px solid var(--border-color)",
  color: "#94A3B8",
  borderRadius: "6px",
  padding: "8px",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const sendBtnStyle: React.CSSProperties = {
  backgroundColor: "var(--accent-blue)",
  color: "var(--text-primary)",
  border: "none",
  borderRadius: "6px",
  padding: "8px 16px",
  fontSize: "12px",
  fontWeight: "600",
  display: "flex",
  alignItems: "center",
  boxShadow: "0 2px 8px var(--accent-blue-glow)",
};

const enterHintStyle: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  background: "rgba(255, 255, 255, 0.12)",
  borderRadius: "3px",
  padding: "2px 4px",
  marginLeft: "8px",
  color: "var(--text-primary)",
};

/* Telemetry Info panel */
const telemetryPanelStyle: React.CSSProperties = {
  width: "240px",
  padding: "20px 15px",
  display: "flex",
  flexDirection: "column",
  background: "var(--bg-secondary)",
  borderLeft: "1px solid var(--border-color)",
  gap: "14px",
};

const telemetryHeaderStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "8px",
  borderBottom: "1px solid var(--border-color)",
  paddingBottom: "10px",
};

const telemetrySectionStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "4px",
};

const telemetryLabelStyle: React.CSSProperties = {
  fontSize: "9px",
  fontWeight: "700",
  color: "var(--text-secondary)",
  letterSpacing: "0.5px",
};

const telemetryValStyle: React.CSSProperties = {
  fontSize: "12px",
  fontWeight: "600",
  color: "var(--text-primary)",
  fontFamily: "monospace",
};

const telemetryDividerStyle: React.CSSProperties = {
  height: "1px",
  background: "rgba(255, 255, 255, 0.05)",
};

const modulesListStyle: React.CSSProperties = {
  display: "flex",
  flexWrap: "wrap",
  gap: "6px",
  marginTop: "4px",
};

const moduleBadgeStyle: React.CSSProperties = {
  fontSize: "9px",
  padding: "2px 6px",
  borderRadius: "3px",
  background: "rgba(6, 182, 212, 0.1)",
  color: "#22D3EE",
  border: "1px solid rgba(6, 182, 212, 0.15)",
};

const disclaimerBoxStyle: React.CSSProperties = {
  display: "flex",
  gap: "8px",
  background: "rgba(59, 130, 246, 0.05)",
  border: "1px solid rgba(59, 130, 246, 0.1)",
  borderRadius: "6px",
  padding: "10px",
  marginTop: "auto",
};

const disclaimerTextStyle: React.CSSProperties = {
  fontSize: "9.5px",
  color: "#60A5FA",
  lineHeight: "1.4",
};

// Add standard keyframe CSS to head for dots animation
if (typeof document !== "undefined") {
  const style = document.createElement("style");
  style.textContent = `
    @keyframes bounce {
      0%, 80%, 100% { transform: scale(0); }
      40% { transform: scale(1.0); }
    }
    .bounce {
      animation: bounce 1.4s infinite ease-in-out both;
    }
    a[href]:hover {
      background-color: rgba(255,255,255,0.02) !important;
    }
    @media (max-width: 1024px) {
      aside[style*="width: 250px"],
      aside[style*="width: 240px"] {
        display: none !important;
      }
    }
  `;
  document.head.appendChild(style);
}

export default AIAssistant;
