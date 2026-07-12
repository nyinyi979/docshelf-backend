import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState, Fragment } from "react";
import { ChevronRight, Download } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/Select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/Table";
import { adminActivity, adminUsers } from "@/lib/admin-mocks";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/Pagination";

const actionColor: Record<
  string,
  "default" | "secondary" | "destructive" | "outline"
> = {
  upload: "default",
  version: "secondary",
  share: "outline",
  delete: "destructive",
  login: "secondary",
};

export default function ActivitesPage() {
  const [user, setUser] = useState("all");
  const [action, setAction] = useState("all");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [expanded, setExpanded] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const perPage = 15;

  const filtered = useMemo(
    () =>
      adminActivity.filter((a) => {
        if (user !== "all" && a.userId !== user) return false;
        if (action !== "all" && a.action !== action) return false;
        const ts = new Date(a.timestamp).getTime();
        if (from && ts < new Date(from).getTime()) return false;
        if (to && ts > new Date(to).getTime() + 86400000) return false;
        return true;
      }),
    [user, action, from, to],
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  useEffect(() => {
    setPage(1);
  }, [user, action, from, to]);
  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);
  const paged = filtered.slice((page - 1) * perPage, page * perPage);

  const exportCsv = () => {
    const rows = [
      ["User", "Action", "Description", "Target", "IP", "Timestamp"],
      ...filtered.map((a) => [
        a.userName,
        a.action,
        a.description,
        a.target?.title ?? "",
        a.ip,
        a.timestamp,
      ]),
    ];
    const csv = rows
      .map((r) => r.map((c) => `"${c.replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "activity-log.csv";
    a.click();
    URL.revokeObjectURL(url);
    toast.success("CSV exported");
  };

  return (
    <>
      <div className="flex flex-wrap items-center gap-2 rounded-lg border border-border bg-card p-3">
        <Select value={user} onValueChange={setUser}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="User" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All users</SelectItem>
            {adminUsers.map((u) => (
              <SelectItem key={u.id} value={u.id}>
                {u.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={action} onValueChange={setAction}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Action" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All actions</SelectItem>
            <SelectItem value="upload">Upload</SelectItem>
            <SelectItem value="delete">Delete</SelectItem>
            <SelectItem value="share">Share</SelectItem>
            <SelectItem value="login">Login</SelectItem>
            <SelectItem value="version">Version upload</SelectItem>
          </SelectContent>
        </Select>
        <Input
          type="date"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
          className="w-40"
        />
        <span className="text-xs text-muted-foreground">to</span>
        <Input
          type="date"
          value={to}
          onChange={(e) => setTo(e.target.value)}
          className="w-40"
        />
      </div>

      <div className="rounded-lg border border-border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-8"></TableHead>
              <TableHead>User</TableHead>
              <TableHead>Action</TableHead>
              <TableHead>Target</TableHead>
              <TableHead>IP</TableHead>
              <TableHead>Timestamp</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paged.map((a) => {
              const open = expanded === a.id;
              return (
                <Fragment key={a.id}>
                  <TableRow
                    className="cursor-pointer"
                    onClick={() => setExpanded(open ? null : a.id)}
                  >
                    <TableCell>
                      <ChevronRight
                        className={`h-4 w-4 text-muted-foreground transition-transform ${open ? "rotate-90" : ""}`}
                      />
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="grid h-7 w-7 place-items-center rounded-full bg-primary text-[11px] font-medium text-primary-foreground">
                          {a.initials}
                        </div>
                        <span className="text-sm font-medium">
                          {a.userName}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Badge variant={actionColor[a.action]}>
                          {a.action}
                        </Badge>
                        <span className="text-sm text-muted-foreground">
                          {a.description}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      {a.target ? (
                        <a
                          className="text-sm text-primary hover:underline"
                          href={`/documents/${a.target.id}`}
                        >
                          {a.target.title}
                        </a>
                      ) : (
                        <span className="text-xs text-muted-foreground">—</span>
                      )}
                    </TableCell>
                    <TableCell className="font-mono text-xs text-muted-foreground">
                      {a.ip}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {a.timestamp}
                    </TableCell>
                  </TableRow>
                  {open && (
                    <TableRow>
                      <TableCell colSpan={6} className="bg-surface">
                        <div className="p-3 text-sm text-muted-foreground">
                          {a.detail}
                        </div>
                      </TableCell>
                    </TableRow>
                  )}
                </Fragment>
              );
            })}
            {filtered.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="py-10 text-center text-sm text-muted-foreground"
                >
                  No activity matches your filters.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {totalPages > 1 && (
        <Pagination className="mt-5 block ml-auto">
          <PaginationContent className="w-fit ml-auto">
            <PaginationItem>
              <PaginationPrevious
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  setPage((p) => Math.max(1, p - 1));
                }}
                className={page === 1 ? "pointer-events-none opacity-40" : ""}
              />
            </PaginationItem>
            {Array.from({ length: totalPages }, (_, i) => (
              <PaginationItem key={i}>
                <PaginationLink
                  href="#"
                  isActive={i + 1 === page}
                  onClick={(e) => {
                    e.preventDefault();
                    setPage(i + 1);
                  }}
                >
                  {i + 1}
                </PaginationLink>
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationNext
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  setPage((p) => Math.min(totalPages, p + 1));
                }}
                className={
                  page === totalPages ? "pointer-events-none opacity-40" : ""
                }
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      )}
    </>
  );
}
