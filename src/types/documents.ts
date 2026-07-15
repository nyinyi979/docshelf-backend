export interface Document {
  id: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  fileUrl: string;
  fileType: "pdf" | "doc" | "xlsx" | "ppt" | "img";
  fileSize: string;
  uploadedBy: string;
  isPublic: boolean;
  createdAt: string;
  versionNumber: number;
  bookmarked?: boolean;
};

export interface AdminDocuments {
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
