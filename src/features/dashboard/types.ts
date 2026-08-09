export interface Dashboard {
  totalDocuments: number;
  totalUsers: number;
  storageUsedBytes: number;
  storageTotalBytes: number;
  uploadsThisMonth: number;
  uploadsPerMonth: Array<{ month: string; uploads: number }>;
  recentDocuments: Array<{
    id: string;
    title: string;
    fileType: string;
    sizeBytes: number;
    status: string;
    createdAt: string;
    uploadedBy: string;
  }>;
  recentUsers: Array<{
    id: string;
    username: string;
    email: string;
    role: string;
    active: boolean;
    createdAt: string;
  }>;
}
