import { useEffect, useMemo, useState } from "react";
import { Plus, Search, MoreHorizontal } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/Dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/Select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/Sheet";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/Table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/DropdownMenu";
import { adminDocs, adminUsers } from "@/mocks/admin-mocks";

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/Pagination";
import { AdminUser } from "@/types/user";

export default function UsersPage() {
  const [users, setUsers] = useState<AdminUser[]>(adminUsers);
  const [q, setQ] = useState("");
  const [role, setRole] = useState("all");
  const [joined, setJoined] = useState("all");
  const [invite, setInvite] = useState(false);
  const [inviteForm, setInviteForm] = useState({ email: "", role: "Member" });
  const [drawer, setDrawer] = useState<AdminUser | null>(null);
  const [drawerRole, setDrawerRole] = useState<"Admin" | "Member">("Member");
  const [page, setPage] = useState(1);
  const perPage = 10;

  const filtered = useMemo(
    () =>
      users.filter((u) => {
        const matchesQ =
          q === "" ||
          u.name.toLowerCase().includes(q.toLowerCase()) ||
          u.email.toLowerCase().includes(q.toLowerCase());
        const matchesRole = role === "all" || u.role === role;
        const matchesJoin =
          joined === "all" ||
          (joined === "30" &&
            Date.now() - new Date(u.joinedAt).getTime() < 30 * 86400000) ||
          (joined === "90" &&
            Date.now() - new Date(u.joinedAt).getTime() < 90 * 86400000) ||
          (joined === "365" &&
            Date.now() - new Date(u.joinedAt).getTime() < 365 * 86400000);
        return matchesQ && matchesRole && matchesJoin;
      }),
    [users, q, role, joined],
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  useEffect(() => {
    setPage(1);
  }, [q, role, joined]);
  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);
  const paged = filtered.slice((page - 1) * perPage, page * perPage);

  const openUser = (u: AdminUser) => {
    setDrawer(u);
    setDrawerRole(u.role);
  };

  const saveDrawer = () => {
    if (!drawer) return;
    setUsers((x) =>
      x.map((u) => (u.id === drawer.id ? { ...u, role: drawerRole } : u)),
    );
    toast.success("Role updated");
    setDrawer(null);
  };

  const toggleActive = (u: AdminUser) => {
    setUsers((x) =>
      x.map((y) => (y.id === u.id ? { ...y, active: !y.active } : y)),
    );
    toast.success(u.active ? "User deactivated" : "User reactivated");
  };

  const sendInvite = () => {
    if (!inviteForm.email.includes("@"))
      return toast.error("Valid email required");
    toast.success(`Invitation sent to ${inviteForm.email}`);
    setInvite(false);
    setInviteForm({ email: "", role: "Member" });
  };

  return (
    <>
      <div className="flex flex-wrap items-center gap-2 rounded-lg border border-border bg-card p-3">
        <div className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search name or email..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="pl-8"
          />
        </div>
        <Select value={role} onValueChange={setRole}>
          <SelectTrigger className="w-36">
            <SelectValue placeholder="Role" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All roles</SelectItem>
            <SelectItem value="Admin">Admin</SelectItem>
            <SelectItem value="Member">Member</SelectItem>
          </SelectContent>
        </Select>
        <Select value={joined} onValueChange={setJoined}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Joined" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Any time</SelectItem>
            <SelectItem value="30">Last 30 days</SelectItem>
            <SelectItem value="90">Last 90 days</SelectItem>
            <SelectItem value="365">Last year</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="rounded-lg border border-border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Role</TableHead>
              <TableHead className="text-right">Docs</TableHead>
              <TableHead className="text-right">Storage</TableHead>
              <TableHead>Joined</TableHead>
              <TableHead>Last active</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paged.map((u) => (
              <TableRow
                key={u.id}
                className="cursor-pointer"
                onClick={() => openUser(u)}
              >
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div className="grid h-8 w-8 place-items-center rounded-full bg-primary text-xs font-medium text-primary-foreground">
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
                  <Badge variant={u.role === "Admin" ? "default" : "secondary"}>
                    {u.role}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">{u.documentCount}</TableCell>
                <TableCell className="text-right text-muted-foreground">
                  {u.storageMb} MB
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {u.joinedAt}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {u.lastActive}
                </TableCell>
                <TableCell>
                  <Badge variant={u.active ? "outline" : "destructive"}>
                    {u.active ? "Active" : "Inactive"}
                  </Badge>
                </TableCell>
                <TableCell
                  className="text-right"
                  onClick={(e) => e.stopPropagation()}
                >
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => openUser(u)}>
                        Edit role
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => toggleActive(u)}>
                        {u.active ? "Deactivate" : "Reactivate"}
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        className="text-destructive"
                        onClick={() => {
                          setUsers((x) => x.filter((y) => y.id !== u.id));
                          toast.success("User deleted");
                        }}
                      >
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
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
      <Dialog open={invite} onOpenChange={setInvite}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Invite user</DialogTitle>
            <DialogDescription>
              Send an invitation link by email.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            <div className="space-y-1.5">
              <Label>Email</Label>
              <Input
                type="email"
                placeholder="teammate@company.com"
                value={inviteForm.email}
                onChange={(e) =>
                  setInviteForm((f) => ({ ...f, email: e.target.value }))
                }
              />
            </div>
            <div className="space-y-1.5">
              <Label>Role</Label>
              <Select
                value={inviteForm.role}
                onValueChange={(v) => setInviteForm((f) => ({ ...f, role: v }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Member">Member</SelectItem>
                  <SelectItem value="Admin">Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setInvite(false)}>
              Cancel
            </Button>
            <Button onClick={sendInvite}>Send invite</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Sheet open={!!drawer} onOpenChange={(o) => !o && setDrawer(null)}>
        <SheetContent className="w-full overflow-y-auto sm:max-w-lg">
          {drawer && (
            <>
              <SheetHeader>
                <SheetTitle>User details</SheetTitle>
              </SheetHeader>
              <div className="mt-4 flex items-center gap-3">
                <div className="grid h-14 w-14 place-items-center rounded-full bg-primary text-lg font-medium text-primary-foreground">
                  {drawer.initials}
                </div>
                <div>
                  <div className="text-base font-semibold">{drawer.name}</div>
                  <div className="text-sm text-muted-foreground">
                    {drawer.email}
                  </div>
                  <div className="mt-1 flex gap-2">
                    <Badge
                      variant={
                        drawer.role === "Admin" ? "default" : "secondary"
                      }
                    >
                      {drawer.role}
                    </Badge>
                    <Badge variant={drawer.active ? "outline" : "destructive"}>
                      {drawer.active ? "Active" : "Inactive"}
                    </Badge>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-2">
                <Stat label="Documents" value={drawer.documentCount} />
                <Stat label="Storage" value={`${drawer.storageMb} MB`} />
                <Stat label="Bookmarks" value={drawer.bookmarks} />
              </div>

              <div className="mt-6">
                <div className="mb-2 text-sm font-semibold">Recent uploads</div>
                <div className="rounded-md border border-border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Title</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead className="text-right">Size</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {adminDocs.slice(0, 4).map((d) => (
                        <TableRow key={d.id}>
                          <TableCell className="font-medium">
                            {d.title}
                          </TableCell>
                          <TableCell className="text-muted-foreground">
                            {d.category}
                          </TableCell>
                          <TableCell className="text-right text-muted-foreground">
                            {d.size}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>

              <div className="mt-6 space-y-3 border-t border-border pt-4">
                <div className="space-y-1.5">
                  <Label>Change role</Label>
                  <Select
                    value={drawerRole}
                    onValueChange={(v) =>
                      setDrawerRole(v as "Admin" | "Member")
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Member">Member</SelectItem>
                      <SelectItem value="Admin">Admin</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex gap-2">
                  <Button onClick={saveDrawer} className="flex-1">
                    Save
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => toggleActive(drawer)}
                  >
                    {drawer.active ? "Deactivate" : "Reactivate"}
                  </Button>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-md border border-border bg-surface p-3">
      <div className="text-xs text-muted-foreground">{label}</div>
      <div className="mt-1 text-lg font-semibold">{value}</div>
    </div>
  );
}
