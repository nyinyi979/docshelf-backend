export interface Settings {
  general?: Record<string, unknown>;
  storage?: Record<string, unknown>;
  email?: Record<string, unknown>;
  permissions?: Record<string, Record<string, boolean>>;
}

export interface RuntimeSettings {
  general: {
    siteName: string;
    supportEmail: string;
    defaultVisibility: "public" | "private";
  };
  storage: { maxFileSizeMb: number; allowedExtensions: string[] };
  permissions: Record<string, boolean>;
}
