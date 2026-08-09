import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { activityListQueryOptions } from "@/features/activity/queries";
export default function ActivityPage() {
  const [page, setPage] = useState(1);
  const [action, setAction] = useState("all");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const query = useQuery(
    activityListQueryOptions({
      page: page - 1,
      perPage: 15,
      action: action === "all" ? undefined : action,
      from: from || undefined,
      to: to || undefined,
    }),
  );
  const pages = Math.max(1, Math.ceil((query.data?.total ?? 0) / 15));
  return (
    <>
      <div className="flex flex-wrap gap-2">
        <Select
          value={action}
          disabled={query.isFetching}
          onValueChange={(value) => {
            setAction(value);
            setPage(1);
          }}
        >
          <SelectTrigger className="w-44">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All actions</SelectItem>
            {["upload", "version", "share", "delete", "login"].map((item) => (
              <SelectItem key={item} value={item}>
                {item}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Input
          className="w-44"
          type="date"
          value={from}
          disabled={query.isFetching}
          onChange={(e) => setFrom(e.target.value)}
        />
        <Input
          className="w-44"
          type="date"
          value={to}
          disabled={query.isFetching}
          onChange={(e) => setTo(e.target.value)}
        />
      </div>
      <div className="rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Time</TableHead>
              <TableHead>User</TableHead>
              <TableHead>Action</TableHead>
              <TableHead>Details</TableHead>
              <TableHead>IP</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {query.isPending && (
              <TableRow>
                <TableCell colSpan={5} className="py-10 text-center">
                  Loading activity…
                </TableCell>
              </TableRow>
            )}
            {!query.isPending && query.isError && (
              <TableRow>
                <TableCell
                  colSpan={5}
                  className="py-10 text-center text-destructive"
                >
                  Unable to load activity.
                </TableCell>
              </TableRow>
            )}
            {!query.isPending &&
              !query.isError &&
              query.data?.data.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>
                    {new Date(item.timestamp).toLocaleString()}
                  </TableCell>
                  <TableCell>{item.userName ?? "Deleted user"}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{item.action}</Badge>
                  </TableCell>
                  <TableCell>
                    <div>
                      {item.description}{" "}
                      {item.targetTitle && <strong>{item.targetTitle}</strong>}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {item.detail}
                    </div>
                  </TableCell>
                  <TableCell className="font-mono text-xs">
                    {item.ip ?? "—"}
                  </TableCell>
                </TableRow>
              ))}
            {!query.isPending && !query.isError && !query.data?.data.length && (
              <TableRow>
                <TableCell
                  colSpan={5}
                  className="py-10 text-center text-muted-foreground"
                >
                  No activity matches these filters.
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
          <span className="self-center text-sm">
            {page} / {pages}
          </span>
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
