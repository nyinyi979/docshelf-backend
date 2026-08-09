import { useQuery } from "@tanstack/react-query";
import { FileText, HardDrive, Upload, Users } from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { dashboardQueryOptions } from "@/features/dashboard/queries";
const gb = (bytes: number) => `${(bytes / 1024 ** 3).toFixed(1)} GB`;
export default function DashboardPage() {
  const query = useQuery(dashboardQueryOptions());
  if (query.isPending)
    return <div className="py-20 text-center">Loading dashboard…</div>;
  if (query.isError || !query.data)
    return (
      <div className="py-20 text-center text-destructive">
        Unable to load dashboard.
      </div>
    );
  const data = query.data.data;
  const stats = [
    {
      label: "Documents",
      value: data.totalDocuments.toLocaleString(),
      icon: FileText,
    },
    { label: "Users", value: data.totalUsers.toLocaleString(), icon: Users },
    {
      label: "Storage used",
      value: gb(data.storageUsedBytes),
      icon: HardDrive,
    },
    {
      label: "Uploads this month",
      value: data.uploadsThisMonth.toLocaleString(),
      icon: Upload,
    },
  ];
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, value, icon: Icon }) => (
          <div key={label} className="rounded-lg border bg-card p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">{label}</span>
              <Icon className="h-5 w-5 text-primary" />
            </div>
            <div className="mt-3 text-3xl font-semibold">{value}</div>
          </div>
        ))}
      </div>
      <div className="grid gap-5 xl:grid-cols-[2fr_1fr]">
        <div className="rounded-lg border bg-card p-5">
          <h3 className="font-semibold">Uploads</h3>
          <div className="mt-5 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.uploadsPerMonth}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="uploads"
                  stroke="var(--primary)"
                  fill="var(--primary)"
                  fillOpacity={0.15}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-lg border bg-card p-5">
          <h3 className="font-semibold">Storage</h3>
          <div className="mt-6 text-3xl font-semibold">
            {gb(data.storageUsedBytes)}
          </div>
          <div className="mt-1 text-sm text-muted-foreground">
            of {gb(data.storageTotalBytes)}
          </div>
          <div className="mt-5 h-2 overflow-hidden rounded bg-muted">
            <div
              className="h-full bg-primary"
              style={{
                width: `${Math.min(100, (data.storageUsedBytes / data.storageTotalBytes) * 100)}%`,
              }}
            />
          </div>
        </div>
      </div>
      <div className="grid gap-5 xl:grid-cols-2">
        <div className="rounded-lg border bg-card">
          <div className="p-5 font-semibold">Recent documents</div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Uploader</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.recentDocuments.map((doc) => (
                <TableRow key={doc.id}>
                  <TableCell>{doc.title}</TableCell>
                  <TableCell>{doc.uploadedBy}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{doc.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <div className="rounded-lg border bg-card">
          <div className="p-5 font-semibold">Recent users</div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.recentUsers.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>
                    <div>{user.username}</div>
                    <div className="text-xs text-muted-foreground">
                      {user.email}
                    </div>
                  </TableCell>
                  <TableCell>{user.role}</TableCell>
                  <TableCell>
                    <Badge variant={user.active ? "secondary" : "outline"}>
                      {user.active ? "Active" : "Inactive"}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </>
  );
}
