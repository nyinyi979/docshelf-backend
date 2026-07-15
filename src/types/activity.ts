export type ActivityAction =
  "upload" | "delete" | "share" | "login" | "version";
export interface AdminActivity  {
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
