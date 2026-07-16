export interface Permission {
  id: string;
  name: string;
  code: string;
  module: string;
  description: string;
  riskCategory: "Low" | "Medium" | "High";
  status: "Active" | "Inactive";
}

export const mockPermissions: Permission[] = [
  {
    id: "PER-001",
    name: "Read Case Details",
    code: "cases:read",
    module: "Cases (M-04)",
    description: "Read-only access to search, retrieve, and view digital case files and suspect sheets.",
    riskCategory: "Low",
    status: "Active"
  },
  {
    id: "PER-002",
    name: "Write Case Evidence",
    code: "cases:write",
    module: "Cases (M-04)",
    description: "Write and modify permissions for creating cases, updating milestones, or attaching files.",
    riskCategory: "Medium",
    status: "Active"
  },
  {
    id: "PER-003",
    name: "AI Prompt Execution",
    code: "ai:execute",
    module: "AI Assistant (M-02)",
    description: "Execute structured prompt requests, generate reports, or cross-examine deposition logs.",
    riskCategory: "Medium",
    status: "Active"
  },
  {
    id: "PER-004",
    name: "OCR Scanner Upload",
    code: "ocr:upload",
    module: "OCR Engine (M-07)",
    description: "Upload scanner logs, receipts, or legal books to extract entities and raw text streams.",
    riskCategory: "Low",
    status: "Active"
  },
  {
    id: "PER-005",
    name: "Modify Command Structure",
    code: "roles:write",
    module: "Roles (M-01)",
    description: "Authorize new command role profiles, modify clearances, and reassign operator clearance tiers.",
    riskCategory: "High",
    status: "Active"
  },
  {
    id: "PER-006",
    name: "Clear Security Audit Trail",
    code: "audit:clear",
    module: "Search & Audit (M-08)",
    description: "CRITICAL: Hard delete or archive immutable operator access history logs.",
    riskCategory: "High",
    status: "Inactive"
  },
  {
    id: "PER-007",
    name: "Export Case Reports",
    code: "cases:export",
    module: "Document Gen (M-06)",
    description: "Export unified case briefs, charging documents, or warrant templates to local disk.",
    riskCategory: "Medium",
    status: "Active"
  }
];
