import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { LoaderCircle, Search, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { deleteUser, updateUser } from "@/features/users/api";
import { userKeys, userListQueryOptions } from "@/features/users/queries";
export default function UsersPage() {
  const client = useQueryClient();
  const [page, setPage] = useState(1);
  const [q, setQ] = useState("");
  const [role, setRole] = useState("all");
  const query = useQuery(
    userListQueryOptions({
      page: page - 1,
      perPage: 10,
      query: q || undefined,
      role: role === "all" ? undefined : role,
    }),
  );
  const refresh = () => client.invalidateQueries({ queryKey: userKeys.all });
  const update = useMutation({
    mutationFn: updateUser,
    onSuccess: refresh,
    onError: (e) => toast.error(e.message),
  });
  const remove = useMutation({
    mutationFn: deleteUser,
    onSuccess: async () => {
      await refresh();
      toast.success("User deleted");
    },
    onError: (e) => toast.error(e.message),
  });
  const pages = Math.max(1, Math.ceil((query.data?.total ?? 0) / 10));
  return (
    <>
      <div className="flex gap-2">
        <div className="relative flex-1">
          {query.isFetching ? (
            <LoaderCircle className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin" />
          ) : (
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2" />
          )}
          <Input
            className="pl-9"
            placeholder="Search users…"
            value={q}
            disabled={query.isFetching}
            onChange={(e) => {
              setQ(e.target.value);
              setPage(1);
            }}
          />
        </div>
        <Select
          value={role}
          disabled={query.isFetching}
          onValueChange={(value) => {
            setRole(value);
            setPage(1);
          }}
        >
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All roles</SelectItem>
            <SelectItem value="admin">Admin</SelectItem>
            <SelectItem value="member">Member</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>User</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Documents</TableHead>
              <TableHead>Storage</TableHead>
              <TableHead>Active</TableHead>
              <TableHead>Joined</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {query.isPending && (
              <TableRow>
                <TableCell colSpan={7} className="py-10 text-center">
                  Loading users…
                </TableCell>
              </TableRow>
            )}
            {!query.isPending && query.isError && (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="py-10 text-center text-destructive"
                >
                  Unable to load users.
                </TableCell>
              </TableRow>
            )}
            {!query.isPending &&
              !query.isError &&
              query.data?.data.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>
                    <div className="font-medium">{user.username}</div>
                    <div className="text-xs text-muted-foreground">
                      {user.email}
                    </div>
                    {user.email.toLowerCase() === "admin@docshelf.app" && (
                      <Badge variant="secondary" className="mt-1">
                        Protected account
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell>
                    <Select
                      value={user.role}
                      disabled={
                        user.email.toLowerCase() === "admin@docshelf.app" ||
                        update.isPending
                      }
                      onValueChange={(value) =>
                        update.mutate({
                          id: user.id,
                          role: value as "admin" | "member",
                        })
                      }
                    >
                      <SelectTrigger className="w-28">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="admin">Admin</SelectItem>
                        <SelectItem value="member">Member</SelectItem>
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell>{user.documentCount}</TableCell>
                  <TableCell>
                    {(user.storageBytes / 1024 ** 2).toFixed(1)} MB
                  </TableCell>
                  <TableCell>
                    <Switch
                      checked={user.active}
                      disabled={
                        user.email.toLowerCase() === "admin@docshelf.app" ||
                        update.isPending
                      }
                      onCheckedChange={(active) =>
                        update.mutate({ id: user.id, active })
                      }
                    />
                  </TableCell>
                  <TableCell>
                    {new Date(user.createdAt).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="icon"
                      disabled={
                        user.email.toLowerCase() === "admin@docshelf.app" ||
                        remove.isPending
                      }
                      aria-label={`Delete ${user.username}`}
                      title={
                        user.email.toLowerCase() === "admin@docshelf.app"
                          ? "The built-in administrator cannot be changed"
                          : undefined
                      }
                      onClick={() => remove.mutate(user.id)}
                    >
                      <Trash2 className="text-destructive" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            {!query.isPending && !query.isError && !query.data?.data.length && (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="py-10 text-center text-muted-foreground"
                >
                  No users match these filters.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      {pages > 1 && (
        <div className="flex justify-end gap-2">
          <Button
            variant="outline"
            disabled={query.isFetching || page === 1}
            onClick={() => setPage((p) => p - 1)}
          >
            Previous
          </Button>
          <Badge variant="secondary">
            {page} / {pages}
          </Badge>
          <Button
            variant="outline"
            disabled={query.isFetching || page === pages}
            onClick={() => setPage((p) => p + 1)}
          >
            Next
          </Button>
        </div>
      )}
    </>
  );
}
