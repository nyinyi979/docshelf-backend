export interface Notification {
  id: string;
  type: "upload" | "view" | "category";
  message: string;
  time: string;
  read: boolean;
  href: string;
};