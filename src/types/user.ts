export interface AdminUser {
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