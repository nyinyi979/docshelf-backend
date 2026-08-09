import { useMutation } from "@tanstack/react-query";
import { LoaderCircle, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { deleteCategory } from "../api";
import type { Category } from "../types";

export function CategoryTable({
  categories,
  loading,
  error,
  page,
  totalPages,
  onPageChange,
  onChanged,
  onEdit,
  canManage,
}: {
  categories: Category[];
  loading: boolean;
  error: boolean;
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onChanged: () => Promise<unknown>;
  onEdit: (category: Category) => void;
  canManage: boolean;
}) {
  const remove = useMutation({
    mutationFn: deleteCategory,
    onSuccess: async () => {
      await onChanged();
      toast.success("Category deleted");
    },
    onError: (requestError) => toast.error(requestError.message),
  });

  return (
    <>
      <div className="rounded-lg border border-border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Slug</TableHead>
              <TableHead className="text-right">Documents</TableHead>
              <TableHead>Created</TableHead>
              {canManage && (
                <TableHead className="text-right">Actions</TableHead>
              )}
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading && (
              <TableRow>
                <TableCell colSpan={5} className="py-10 text-center">
                  Loading categories…
                </TableCell>
              </TableRow>
            )}
            {!loading && error && (
              <TableRow>
                <TableCell
                  colSpan={5}
                  className="py-10 text-center text-destructive"
                >
                  Unable to load categories.
                </TableCell>
              </TableRow>
            )}
            {!loading &&
              !error &&
              categories.map((category) => (
                <TableRow key={category.id}>
                  <TableCell className="font-medium">{category.name}</TableCell>
                  <TableCell className="font-mono text-xs text-muted-foreground">
                    {category.slug}
                  </TableCell>
                  {canManage && (
                    <TableCell className="text-right">
                      {category.documentCount}
                    </TableCell>
                  )}
                  <TableCell>
                    {new Date(category.createdAt).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      size="icon"
                      variant="ghost"
                      disabled={remove.isPending}
                      aria-label={`Edit ${category.name}`}
                      onClick={() => onEdit(category)}
                    >
                      <Pencil />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      disabled={remove.isPending}
                      aria-label={`Delete ${category.name}`}
                      onClick={() => remove.mutate(category.id)}
                    >
                      {remove.isPending && remove.variables === category.id ? (
                        <LoaderCircle className="animate-spin text-destructive" />
                      ) : (
                        <Trash2 className="text-destructive" />
                      )}
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            {!loading && !error && !categories.length && (
              <TableRow>
                <TableCell
                  colSpan={5}
                  className="py-10 text-center text-muted-foreground"
                >
                  No categories yet.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      {totalPages > 1 && (
        <div className="flex justify-end gap-2">
          <Button
            variant="outline"
            disabled={loading || page === 1}
            onClick={() => onPageChange(page - 1)}
          >
            Previous
          </Button>
          <span className="self-center text-sm">
            {page} / {totalPages}
          </span>
          <Button
            variant="outline"
            disabled={loading || page === totalPages}
            onClick={() => onPageChange(page + 1)}
          >
            Next
          </Button>
        </div>
      )}
    </>
  );
}
