export interface AuditEvent {
  id: string;
  timestamp: string;
  operator: string;
  operatorId: string;
  action: string;
  module: string;
  targetResource: string;
  ipAddress: string;
  severity: "Info" | "Success" | "Warning" | "Critical";
  metaPayload: string; // JSON string representing raw logs metadata
}

export const mockAuditEvents: AuditEvent[] = [
  {
    id: "AUD-10024",
    timestamp: "15-07-2026 18:02:15 UTC",
    operator: "ADMIN OPERATOR",
    operatorId: "USR-001",
    action: "Access Role Configuration Console",
    module: "Roles (M-01)",
    targetResource: "role_registry_write",
    ipAddress: "192.168.1.45",
    severity: "Info",
    metaPayload: JSON.stringify({ roleRequested: "Administrator", outcome: "granted", interfaceLoaded: "RolesManagementGrid" }, null, 2)
  },
  {
    id: "AUD-10023",
    timestamp: "15-07-2026 17:45:02 UTC",
    operator: "SYSTEM (OCR-AI)",
    operatorId: "SYSTEM-OCR",
    action: "Extract Text Entity Vectors",
    module: "OCR Engine (M-07)",
    targetResource: "warrant_log.pdf",
    ipAddress: "127.0.0.1",
    severity: "Success",
    metaPayload: JSON.stringify({ documentId: "DOC-902", textConfidenceRating: "0.982", entitiesIdentified: ["Suspect Name", "Address Locator", "Warrant Issuer Signature"] }, null, 2)
  },
  {
    id: "AUD-10022",
    timestamp: "15-07-2026 17:12:40 UTC",
    operator: "DETECTIVE MILLS",
    operatorId: "USR-002",
    action: "Modify Physical Custody Ledger",
    module: "Evidence Vault (M-07)",
    targetResource: "EV-902",
    ipAddress: "10.0.4.12",
    severity: "Success",
    metaPayload: JSON.stringify({ evidenceItem: "EV-902", custodyTransferredFrom: "Mills (Badge #224)", custodyTransferredTo: "Secure Locker B", verificationKey: "sha256:d8a23b9c..." }, null, 2)
  },
  {
    id: "AUD-10021",
    timestamp: "15-07-2026 16:50:11 UTC",
    operator: "SYSTEM (AI-SEC)",
    operatorId: "SYSTEM-AI",
    action: "Generate Case Synthesis Summary",
    module: "AI Assistant (M-02)",
    targetResource: "Operation Blue Light",
    ipAddress: "127.0.0.1",
    severity: "Info",
    metaPayload: JSON.stringify({ queryPromptTokens: 2450, responseCompletionTokens: 580, safetyClearance: "Passed", parameters: { temperature: 0.1, topP: 0.95 } }, null, 2)
  },
  {
    id: "AUD-10020",
    timestamp: "15-07-2026 15:30:19 UTC",
    operator: "SYSTEM (SEC-FIRE)",
    operatorId: "SYSTEM-FW",
    action: "Block Unauthorized IP Route Handshake",
    module: "Security & Firewall (M-10)",
    targetResource: "Gateway /auth/login",
    ipAddress: "198.51.100.4",
    severity: "Critical",
    metaPayload: JSON.stringify({ unauthorizedPortAttempt: 8443, triggerRule: "BLOCK_BLACKLIST_CIDR", requestOriginCountry: "Unknown", headerPayload: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) ..." }, null, 2)
  },
  {
    id: "AUD-10019",
    timestamp: "15-07-2026 14:15:32 UTC",
    operator: "ANALYST CHEN",
    operatorId: "USR-005",
    action: "Suspension Triggered: Inactive Clearance Period",
    module: "Users (M-01)",
    targetResource: "USR-005",
    ipAddress: "10.0.2.14",
    severity: "Warning",
    metaPayload: JSON.stringify({ lastActivityThresholdDays: 30, actionExecutedBy: "SYSTEM-DAEMON-CRON", accessVectorsRevoked: ["cases:read", "ai:execute"] }, null, 2)
  },
  {
    id: "AUD-10018",
    timestamp: "14-07-2026 09:30:45 UTC",
    operator: "AGENT SOMERSET",
    operatorId: "USR-004",
    action: "Initialize Session Authorization",
    module: "Auth Layout (M-01)",
    targetResource: "Session start success",
    ipAddress: "192.168.1.102",
    severity: "Success",
    metaPayload: JSON.stringify({ sessionKey: "sess:9a32c24f...", durationLimitMinutes: 480, clearanceTierMatched: "Level 3" }, null, 2)
  }
];
