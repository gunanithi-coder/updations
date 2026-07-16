export interface Role {
  id: string;
  name: string;
  code: string;
  description: string;
  clearanceLevel: string;
  permissionsCount: number;
  assignedUsers: number;
  status: "Active" | "Inactive";
}

export const mockRoles: Role[] = [
  {
    id: "ROL-001",
    name: "System Administrator",
    code: "ADMIN",
    description: "Full configuration control, database modifications, audit verification, user management, and security system override permissions.",
    clearanceLevel: "Level 5 (Max Clearance)",
    permissionsCount: 45,
    assignedUsers: 1,
    status: "Active"
  },
  {
    id: "ROL-002",
    name: "Detective Investigator",
    code: "INVESTIGATOR",
    description: "Read/write access to digital case files, evidence tracking entry, OCR document scanning, search, and AI assistant query processing.",
    clearanceLevel: "Level 3 (Secret)",
    permissionsCount: 28,
    assignedUsers: 3,
    status: "Active"
  },
  {
    id: "ROL-003",
    name: "Legal Counsel / Prosecutor",
    code: "LEGAL",
    description: "Read-only case file lookup, statute database cross-referencing, automatic brief generator access, and compliance checklist updates.",
    clearanceLevel: "Level 4 (Top Secret)",
    permissionsCount: 19,
    assignedUsers: 1,
    status: "Active"
  },
  {
    id: "ROL-004",
    name: "External Auditor",
    code: "AUDITOR",
    description: "Read-only access to investigator command history logs, login registries, and AI compliance audit trail lists.",
    clearanceLevel: "Level 2 (Confidential)",
    permissionsCount: 8,
    assignedUsers: 0,
    status: "Inactive"
  }
];
