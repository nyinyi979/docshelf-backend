import { Link } from "@tanstack/react-router";
import { Eye, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { ApiDocument } from "../types";

const formatSize = (bytes: number) =>
  bytes < 1024 ** 2
    ? `${Math.round(bytes / 1024)} KB`
    : `${(bytes / 1024 ** 2).toFixed(1)} MB`;

export function DocumentsTable({
  documents,
  selected,
  loading,
  error,
  onSelectionChange,
  onDelete,
  canDelete,
}: {
  documents: ApiDocument[];
  selected: Set<string>;
  loading: boolean;
  error: boolean;
  onSelectionChange: (selected: Set<string>) => void;
  onDelete: (id: string) => void;
  canDelete: (document: ApiDocument) => boolean;
}) {
  const deletable = documents.filter(canDelete);
  const allSelected =
    deletable.length > 0 && deletable.every((item) => selected.has(item.id));

  return (
    <div className="rounded-lg border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>
              {documents.some(canDelete) && (
                <Checkbox
                  checked={allSelected}
                  onCheckedChange={() =>
                    onSelectionChange(
                      allSelected
                        ? new Set()
                        : new Set(
                            documents.filter(canDelete).map((item) => item.id),
                          ),
                    )
                  }
                />
              )}
            </TableHead>
            <TableHead>Document</TableHead>
            <TableHead>Uploader</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Visibility</TableHead>
            <TableHead>Versions</TableHead>
            <TableHead>Created</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {loading && (
            <TableRow>
              <TableCell colSpan={8} className="py-12 text-center">
                Loading documents…
              </TableCell>
            </TableRow>
          )}
          {!loading && error && (
            <TableRow>
              <TableCell
                colSpan={8}
                className="py-12 text-center text-destructive"
              >
                Unable to load documents.
              </TableCell>
            </TableRow>
          )}
          {!loading &&
            !error &&
            documents.map((document) => (
              <TableRow key={document.id}>
                <TableCell>
                  {canDelete(document) && (
                    <Checkbox
                      checked={selected.has(document.id)}
                      onCheckedChange={() => {
                        const next = new Set(selected);
                        if (next.has(document.id)) next.delete(document.id);
                        else next.add(document.id);
                        onSelectionChange(next);
                      }}
                    />
                  )}
                </TableCell>
                <TableCell>
                  <div className="font-medium">{document.title}</div>
                  <div className="text-xs text-muted-foreground">
                    {document.fileType.toUpperCase()} ·{" "}
                    {formatSize(document.sizeBytes)}
                  </div>
                </TableCell>
                <TableCell>{document.uploadedBy.username}</TableCell>
                <TableCell>{document.category.name}</TableCell>
                <TableCell>
                  <Badge variant="secondary">{document.visibility}</Badge>
                </TableCell>
                <TableCell>{document.versionCount}</TableCell>
                <TableCell>
                  {new Date(document.createdAt).toLocaleDateString()}
                </TableCell>
                <TableCell className="text-right">
                  <Button asChild variant="ghost" size="icon">
                    <Link to="/documents/$id" params={{ id: document.id }}>
                      <Eye />
                    </Link>
                  </Button>
                  {canDelete(document) && (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onDelete(document.id)}
                    >
                      <Trash2 className="text-destructive" />
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            ))}
          {!loading && !error && !documents.length && (
            <TableRow>
              <TableCell
                colSpan={8}
                className="py-12 text-center text-muted-foreground"
              >
                No documents match your filters.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
