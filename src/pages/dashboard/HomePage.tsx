import { createFileRoute } from "@tanstack/react-router";
import { FileText, Users, HardDrive, TrendingUp } from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { Badge } from "@/components/ui/Badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/Table";
import {
  adminDocs,
  adminStats,
  adminUsers,
  uploadsPerMonth,
} from "@/mocks/admin-mocks";

export default function DashboardOverviewPage() {
  const pct = Math.round(
    (adminStats.storageUsedGb / adminStats.storageTotalGb) * 100,
  );
  const stats = [
    {
      label: "Total Documents",
      value: adminStats.totalDocuments.toLocaleString(),
      icon: FileText,
    },
    {
      label: "Total Users",
      value: adminStats.totalUsers.toLocaleString(),
      icon: Users,
    },
    {
      label: "Storage Used",
      value: `${adminStats.storageUsedGb} GB`,
      icon: HardDrive,
    },
    {
      label: "Uploads This Month",
      value: adminStats.uploadsThisMonth.toString(),
      icon: TrendingUp,
    },
  ];

  return (
    <>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-lg border border-border bg-card p-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">{s.label}</span>
              <s.icon className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="mt-2 text-2xl font-semibold tracking-tight">
              {s.value}
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-lg border border-border bg-card p-5">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-semibold">
              Uploads over last 12 months
            </h3>
            <span className="text-xs text-muted-foreground">
              Documents per month
            </span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={uploadsPerMonth}
                margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
              >
                <CartesianGrid
                  stroke="var(--color-border)"
                  strokeDasharray="3 3"
                  vertical={false}
                />
                <XAxis
                  dataKey="month"
                  tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={{
                    background: "var(--color-card)",
                    border: "1px solid var(--color-border)",
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="uploads"
                  stroke="var(--color-primary)"
                  strokeWidth={2}
                  dot={{ r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-lg border border-border bg-card p-5">
          <h3 className="text-sm font-semibold">Storage usage</h3>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-2xl font-semibold">
              {adminStats.storageUsedGb} GB
            </span>
            <span className="text-sm text-muted-foreground">
              of {adminStats.storageTotalGb} GB
            </span>
          </div>
          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-primary"
              style={{ width: `${pct}%` }}
            />
          </div>
          <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
            <span>{pct}% used</span>
            <span>
              {adminStats.storageTotalGb - adminStats.storageUsedGb} GB free
            </span>
          </div>
          <div className="mt-6 space-y-3 border-t border-border pt-4 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Avg per user</span>
              <span className="font-medium">380 MB</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Largest file</span>
              <span className="font-medium">2.4 GB</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Growth (30d)</span>
              <span className="font-medium text-primary">+12%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-lg border border-border bg-card">
          <div className="border-b border-border p-4">
            <h3 className="text-sm font-semibold">Recent uploads</h3>
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Uploaded by</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Size</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {adminDocs.slice(0, 5).map((d) => (
                <TableRow key={d.id}>
                  <TableCell className="font-medium">{d.title}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {d.uploadedBy}
                  </TableCell>
                  <TableCell>{d.category}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {d.size}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={d.status === "active" ? "secondary" : "outline"}
                    >
                      {d.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="rounded-lg border border-border bg-card">
          <div className="border-b border-border p-4">
            <h3 className="text-sm font-semibold">Recent users</h3>
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Joined</TableHead>
                <TableHead className="text-right">Docs</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {adminUsers.slice(0, 5).map((u) => (
                <TableRow key={u.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="grid h-7 w-7 place-items-center rounded-full bg-primary text-[11px] font-medium text-primary-foreground">
                        {u.initials}
                      </div>
                      <div className="min-w-0">
                        <div className="truncate text-sm font-medium">
                          {u.name}
                        </div>
                        <div className="truncate text-xs text-muted-foreground">
                          {u.email}
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={u.role === "Admin" ? "default" : "secondary"}
                    >
                      {u.role}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {u.joinedAt}
                  </TableCell>
                  <TableCell className="text-right font-medium">
                    {u.documentCount}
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
