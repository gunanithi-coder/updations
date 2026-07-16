// Mock Authentication Service for future API integration

export interface AuthResponse {
  success: boolean;
  token?: string;
  user?: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
  error?: string;
}

export const authService = {
  login: async (email: string, passkey: string, role: string = "Admin"): Promise<AuthResponse> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Validate credentials structure
        if (!email.includes("@")) {
          resolve({ success: false, error: "Invalid credential email signature" });
        } else if (passkey.length < 6) {
          resolve({ success: false, error: "Passkey verification failed. Length must exceed 6 vectors." });
        } else {
          resolve({
            success: true,
            token: "crypto-jwt-session-token-v3",
            user: {
              id: "USR-001",
              name: email.split("@")[0].toUpperCase() || "INVESTIGATOR",
              email: email,
              role: role,
            }
          });
        }
      }, 600);
    });
  },

  sendPasswordResetToken: async (email: string): Promise<{ success: boolean; message?: string; error?: string }> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (!email.includes("@")) {
          resolve({ success: false, error: "Recipient secure channel not verified." });
        } else {
          resolve({ 
            success: true, 
            message: `Handshake reset token has been dispatched to secure gateway: ${email}.` 
          });
        }
      }, 800);
    });
  },

  resetPassword: async (passkey: string, confirmPasskey: string): Promise<{ success: boolean; error?: string }> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (passkey.length < 6) {
          resolve({ success: false, error: "Security passkey must be at least 6 characters in length." });
        } else if (passkey !== confirmPasskey) {
          resolve({ success: false, error: "Mismatched passkeys provided." });
        } else {
          resolve({ success: true });
        }
      }, 800);
    });
  }
};
export default authService;
