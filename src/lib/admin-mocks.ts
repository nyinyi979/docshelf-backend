export const adminUser = {
  name: "Dana Reyes",
  email: "dana@docshelf.app",
  role: "Admin",
  initials: "DR",
};

export type AdminDoc = {
  id: string;
  title: string;
  uploadedBy: string;
  category: string;
  tags: string[];
  size: string;
  fileType: "pdf" | "doc" | "xlsx" | "ppt" | "img";
  visibility: "public" | "private";
  versionCount: number;
  createdAt: string;
  status: "active" | "processing" | "archived";
};

export const adminDocs: AdminDoc[] = [
  { id: "d1", title: "Q4 Budget Report", uploadedBy: "Alex Morgan", category: "Finance", tags: ["Q4", "budget"], size: "2.4 MB", fileType: "pdf", visibility: "private", versionCount: 3, createdAt: "2026-06-28", status: "active" },
  { id: "d2", title: "Engineering Roadmap 2026", uploadedBy: "Priya Shah", category: "Engineering", tags: ["roadmap"], size: "812 KB", fileType: "doc", visibility: "public", versionCount: 2, createdAt: "2026-06-26", status: "active" },
  { id: "d3", title: "Brand Guidelines", uploadedBy: "Jordan Lee", category: "Design", tags: ["final"], size: "5.1 MB", fileType: "pdf", visibility: "public", versionCount: 5, createdAt: "2026-06-22", status: "active" },
  { id: "d4", title: "Employee Handbook", uploadedBy: "Rina Patel", category: "HR", tags: ["policy"], size: "1.8 MB", fileType: "pdf", visibility: "private", versionCount: 1, createdAt: "2026-06-18", status: "active" },
  { id: "d5", title: "Sales Forecast Q3", uploadedBy: "Marcus Chen", category: "Finance", tags: ["report"], size: "640 KB", fileType: "xlsx", visibility: "private", versionCount: 2, createdAt: "2026-06-14", status: "processing" },
  { id: "d6", title: "Customer Interview Notes", uploadedBy: "Elena Rossi", category: "Marketing", tags: ["draft"], size: "420 KB", fileType: "doc", visibility: "public", versionCount: 1, createdAt: "2026-06-10", status: "active" },
  { id: "d7", title: "Vendor Agreement Template", uploadedBy: "Sam Okafor", category: "Legal", tags: ["policy"], size: "220 KB", fileType: "doc", visibility: "private", versionCount: 4, createdAt: "2026-06-05", status: "archived" },
  { id: "d8", title: "Product Spec: Search v2", uploadedBy: "Priya Shah", category: "Engineering", tags: ["spec"], size: "1.1 MB", fileType: "pdf", visibility: "public", versionCount: 2, createdAt: "2026-06-02", status: "active" },
];

export type AdminUser = {
  id: string;
  name: string;
  email: string;
  role: "Admin" | "Member";
  initials: string;
  documentCount: number;
  storageMb: number;
  joinedAt: string;
  lastActive: string;
  active: boolean;
  bookmarks: number;
};

export const adminUsers: AdminUser[] = [
  { id: "u1", name: "Alex Morgan", email: "alex@docshelf.app", role: "Member", initials: "AM", documentCount: 24, storageMb: 340, joinedAt: "2025-11-12", lastActive: "2h ago", active: true, bookmarks: 14 },
  { id: "u2", name: "Priya Shah", email: "priya@docshelf.app", role: "Member", initials: "PS", documentCount: 41, storageMb: 780, joinedAt: "2025-09-04", lastActive: "5m ago", active: true, bookmarks: 22 },
  { id: "u3", name: "Jordan Lee", email: "jordan@docshelf.app", role: "Admin", initials: "JL", documentCount: 12, storageMb: 210, joinedAt: "2025-08-01", lastActive: "1d ago", active: true, bookmarks: 6 },
  { id: "u4", name: "Rina Patel", email: "rina@docshelf.app", role: "Member", initials: "RP", documentCount: 9, storageMb: 88, joinedAt: "2026-01-22", lastActive: "3d ago", active: true, bookmarks: 3 },
  { id: "u5", name: "Marcus Chen", email: "marcus@docshelf.app", role: "Member", initials: "MC", documentCount: 18, storageMb: 402, joinedAt: "2025-12-05", lastActive: "1w ago", active: false, bookmarks: 7 },
  { id: "u6", name: "Elena Rossi", email: "elena@docshelf.app", role: "Member", initials: "ER", documentCount: 6, storageMb: 55, joinedAt: "2026-03-18", lastActive: "12h ago", active: true, bookmarks: 2 },
  { id: "u7", name: "Sam Okafor", email: "sam@docshelf.app", role: "Admin", initials: "SO", documentCount: 33, storageMb: 512, joinedAt: "2025-07-10", lastActive: "30m ago", active: true, bookmarks: 11 },
  { id: "u8", name: "Dana Reyes", email: "dana@docshelf.app", role: "Admin", initials: "DR", documentCount: 51, storageMb: 890, joinedAt: "2025-05-01", lastActive: "now", active: true, bookmarks: 19 },
];

export const uploadsPerMonth = [
  { month: "Jul", uploads: 22 },
  { month: "Aug", uploads: 31 },
  { month: "Sep", uploads: 28 },
  { month: "Oct", uploads: 44 },
  { month: "Nov", uploads: 52 },
  { month: "Dec", uploads: 39 },
  { month: "Jan", uploads: 47 },
  { month: "Feb", uploads: 58 },
  { month: "Mar", uploads: 61 },
  { month: "Apr", uploads: 55 },
  { month: "May", uploads: 72 },
  { month: "Jun", uploads: 84 },
];

export const adminStats = {
  totalDocuments: 1284,
  totalUsers: 342,
  storageUsedGb: 128,
  storageTotalGb: 500,
  uploadsThisMonth: 84,
};

export type AdminCategory = {
  id: string;
  name: string;
  slug: string;
  description: string;
  documentCount: number;
  followerCount: number;
  createdAt: string;
};

export const adminCategories: AdminCategory[] = [
  { id: "c1", name: "Finance", slug: "finance", description: "Budgets, forecasts, reports.", documentCount: 42, followerCount: 28, createdAt: "2025-01-12" },
  { id: "c2", name: "Engineering", slug: "engineering", description: "Specs, roadmaps, architecture.", documentCount: 134, followerCount: 89, createdAt: "2025-01-12" },
  { id: "c3", name: "Design", slug: "design", description: "Brand, UI, and design systems.", documentCount: 58, followerCount: 41, createdAt: "2025-01-15" },
  { id: "c4", name: "HR", slug: "hr", description: "People, policy, onboarding.", documentCount: 29, followerCount: 18, createdAt: "2025-02-02" },
  { id: "c5", name: "Legal", slug: "legal", description: "Contracts and legal templates.", documentCount: 17, followerCount: 9, createdAt: "2025-02-14" },
  { id: "c6", name: "Marketing", slug: "marketing", description: "Campaigns and research.", documentCount: 76, followerCount: 52, createdAt: "2025-03-01" },
];

export type AdminTag = { id: string; name: string; slug: string; documentCount: number };
export const adminTags: AdminTag[] = [
  { id: "t1", name: "Q4", slug: "q4", documentCount: 24 },
  { id: "t2", name: "roadmap", slug: "roadmap", documentCount: 18 },
  { id: "t3", name: "budget", slug: "budget", documentCount: 12 },
  { id: "t4", name: "onboarding", slug: "onboarding", documentCount: 9 },
  { id: "t5", name: "policy", slug: "policy", documentCount: 15 },
  { id: "t6", name: "spec", slug: "spec", documentCount: 22 },
  { id: "t7", name: "report", slug: "report", documentCount: 31 },
  { id: "t8", name: "draft", slug: "draft", documentCount: 44 },
  { id: "t9", name: "final", slug: "final", documentCount: 38 },
  { id: "t10", name: "archived", slug: "archived", documentCount: 6 },
];

export type ActivityAction = "upload" | "delete" | "share" | "login" | "version";
export type AdminActivity = {
  id: string;
  userId: string;
  userName: string;
  initials: string;
  action: ActivityAction;
  description: string;
  target?: { id: string; title: string };
  ip: string;
  timestamp: string;
  detail: string;
};

export const adminActivity: AdminActivity[] = [
  { id: "a1", userId: "u1", userName: "Alex Morgan", initials: "AM", action: "upload", description: "uploaded a new document", target: { id: "d1", title: "Q4 Budget Report" }, ip: "192.168.1.24", timestamp: "2026-07-05 09:12", detail: "File size 2.4 MB. Uploaded via web client (Chrome 128, macOS)." },
  { id: "a2", userId: "u2", userName: "Priya Shah", initials: "PS", action: "version", description: "added a new version to", target: { id: "d2", title: "Engineering Roadmap 2026" }, ip: "10.0.4.11", timestamp: "2026-07-05 08:45", detail: "Version 3 uploaded, replacing v2. Diff: +14 pages." },
  { id: "a3", userId: "u3", userName: "Jordan Lee", initials: "JL", action: "share", description: "created a share link for", target: { id: "d3", title: "Brand Guidelines" }, ip: "172.16.5.9", timestamp: "2026-07-04 17:22", detail: "Link expires in 7 days. Access: view-only." },
  { id: "a4", userId: "u5", userName: "Marcus Chen", initials: "MC", action: "delete", description: "deleted a document", target: { id: "d9", title: "Old Sales Deck" }, ip: "192.168.1.55", timestamp: "2026-07-04 14:03", detail: "Moved to trash. Auto-purge in 30 days." },
  { id: "a5", userId: "u2", userName: "Priya Shah", initials: "PS", action: "login", description: "signed in", ip: "10.0.4.11", timestamp: "2026-07-04 09:01", detail: "Successful sign-in via SSO." },
  { id: "a6", userId: "u7", userName: "Sam Okafor", initials: "SO", action: "upload", description: "uploaded a new document", target: { id: "d7", title: "Vendor Agreement Template" }, ip: "203.0.113.42", timestamp: "2026-07-03 16:40", detail: "File size 220 KB. Version 4." },
  { id: "a7", userId: "u4", userName: "Rina Patel", initials: "RP", action: "share", description: "shared a document with team", target: { id: "d4", title: "Employee Handbook" }, ip: "192.168.1.78", timestamp: "2026-07-03 11:20", detail: "Shared with 12 team members." },
  { id: "a8", userId: "u1", userName: "Alex Morgan", initials: "AM", action: "login", description: "signed in", ip: "192.168.1.24", timestamp: "2026-07-03 08:30", detail: "Successful sign-in via password." },
];

export const rolePermissions = [
  { key: "upload", label: "Upload documents" },
  { key: "delete_own", label: "Delete own documents" },
  { key: "delete_any", label: "Delete any document" },
  { key: "manage_users", label: "Manage users" },
  { key: "manage_categories", label: "Manage categories" },
];

export const defaultRoleMatrix: Record<string, Record<string, boolean>> = {
  Admin: { upload: true, delete_own: true, delete_any: true, manage_users: true, manage_categories: true },
  Member: { upload: true, delete_own: true, delete_any: false, manage_users: false, manage_categories: false },
};
