import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { LoaderCircle, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { deleteTag } from "@/features/tags/api";
import { tagKeys, tagListQueryOptions } from "@/features/tags/queries";
import type { Tag } from "@/features/tags/types";
import { TagForm } from "./TagForm";
import { runtimeSettingsQueryOptions } from "@/features/settings/queries";
export default function TagsPage() {
  const client = useQueryClient();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editingTag, setEditingTag] = useState<Tag | null>(null);
  const query = useQuery(
    tagListQueryOptions({
      page: page - 1,
      perPage: 12,
      query: search || undefined,
    }),
  );
  const runtime = useQuery(runtimeSettingsQueryOptions());
  const canManage = Boolean(runtime.data?.data.permissions.manage_categories);
  const refresh = () => client.invalidateQueries({ queryKey: tagKeys.all });
  const remove = useMutation({
    mutationFn: deleteTag,
    onSuccess: async () => {
      await refresh();
      toast.success("Tag deleted");
    },
    onError: (e) => toast.error(e.message),
  });
  const pages = Math.max(1, Math.ceil((query.data?.total ?? 0) / 12));
  return (
    <>
      <div className="flex flex-col gap-2 sm:flex-row">
        <div className="relative flex-1">
          {query.isFetching ? (
            <LoaderCircle className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin text-muted-foreground" />
          ) : (
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          )}
          <Input
            className="pl-9"
            placeholder="Search tags…"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(1);
            }}
          />
        </div>
        {canManage && (
          <Button onClick={() => setFormOpen(true)}>
            <Plus /> Add tag
          </Button>
        )}
      </div>
      <div className="rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Slug</TableHead>
              <TableHead className="text-right">Documents</TableHead>
              {canManage && (
                <TableHead className="text-right">Actions</TableHead>
              )}
            </TableRow>
          </TableHeader>
          <TableBody>
            {query.isPending && (
              <TableRow>
                <TableCell colSpan={4} className="py-10 text-center">
                  Loading tags…
                </TableCell>
              </TableRow>
            )}
            {!query.isPending && query.isError && (
              <TableRow>
                <TableCell
                  colSpan={4}
                  className="py-10 text-center text-destructive"
                >
                  Unable to load tags.
                </TableCell>
              </TableRow>
            )}
            {!query.isPending &&
              !query.isError &&
              query.data?.data.map((tag) => (
                <TableRow key={tag.id}>
                  <TableCell className="font-medium">{tag.name}</TableCell>
                  <TableCell className="font-mono text-xs">
                    {tag.slug}
                  </TableCell>
                  {canManage && (
                    <TableCell className="text-right">
                      {tag.documentCount}
                    </TableCell>
                  )}
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="icon"
                      disabled={remove.isPending}
                      aria-label={`Edit ${tag.name}`}
                      onClick={() => {
                        setEditingTag(tag);
                        setFormOpen(true);
                      }}
                    >
                      <Pencil />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      disabled={remove.isPending}
                      aria-label={`Delete ${tag.name}`}
                      onClick={() => remove.mutate(tag.id)}
                    >
                      {remove.isPending && remove.variables === tag.id ? (
                        <LoaderCircle className="animate-spin text-destructive" />
                      ) : (
                        <Trash2 className="text-destructive" />
                      )}
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            {!query.isPending && !query.isError && !query.data?.data.length && (
              <TableRow>
                <TableCell
                  colSpan={4}
                  className="py-10 text-center text-muted-foreground"
                >
                  No tags match your search.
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
      {formOpen && (
        <TagForm
          open
          tag={editingTag}
          onOpenChange={(open) => {
            setFormOpen(open);
            if (!open) setEditingTag(null);
          }}
          onSaved={refresh}
        />
      )}
    </>
  );
}
