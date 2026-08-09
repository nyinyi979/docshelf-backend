import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { categoryOptionsQueryOptions } from "@/features/categories/queries";
import { bulkDeleteDocuments, deleteDocument } from "../api";
import { documentKeys, documentListQueryOptions } from "../queries";
import { DocumentFilters, type DocumentFilterState } from "./DocumentFilters";
import { DocumentsTable } from "./DocumentsTable";
import { UploadModal } from "./UploadModal";
import { runtimeSettingsQueryOptions } from "@/features/settings/queries";
import { sessionQueryOptions } from "@/features/auth/queries";

const initialFilters: DocumentFilterState = {
  query: "",
  categoryId: "all",
  fileType: "all",
  visibility: "all",
};

export default function DocumentsPage() {
  const client = useQueryClient();
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState(initialFilters);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [uploadOpen, setUploadOpen] = useState(false);
  const query = useQuery(
    documentListQueryOptions({
      page: page - 1,
      perPage: 14,
      query: filters.query || undefined,
      categoryId: filters.categoryId === "all" ? undefined : filters.categoryId,
      fileType: filters.fileType === "all" ? undefined : filters.fileType,
      visibility: filters.visibility === "all" ? undefined : filters.visibility,
    }),
  );
  const documents = query.data?.data ?? [];
  const categories = useQuery(categoryOptionsQueryOptions());
  const runtime = useQuery(runtimeSettingsQueryOptions());
  const session = useQuery(sessionQueryOptions());
  const permissions = runtime.data?.data.permissions ?? {};
  const canDelete = (document: (typeof documents)[number]) =>
    Boolean(
      permissions.delete_any ||
      (permissions.delete_own &&
        document.uploadedBy.id === session.data?.data.id),
    );
  const refresh = () =>
    client.invalidateQueries({ queryKey: documentKeys.all });
  const remove = useMutation({
    mutationFn: deleteDocument,
    onSuccess: async () => {
      await refresh();
      toast.success("Document deleted");
    },
    onError: (error) => toast.error(error.message),
  });
  const bulk = useMutation({
    mutationFn: bulkDeleteDocuments,
    onSuccess: async () => {
      await refresh();
      setSelected(new Set());
      toast.success("Documents deleted");
    },
    onError: (error) => toast.error(error.message),
  });
  const totalPages = Math.max(1, Math.ceil((query.data?.total ?? 0) / 14));

  const updateFilters = (next: DocumentFilterState) => {
    setFilters(next);
    setPage(1);
  };

  const exportCsv = () => {
    const csv = [
      [
        "Title",
        "Uploader",
        "Category",
        "Type",
        "Visibility",
        "Size",
        "Created",
      ],
      ...documents.map((document) => [
        document.title,
        document.uploadedBy.username,
        document.category.name,
        document.fileType,
        document.visibility,
        String(document.sizeBytes),
        document.createdAt,
      ]),
    ]
      .map((row) =>
        row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(","),
      )
      .join("\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    link.download = "documents.csv";
    link.click();
    URL.revokeObjectURL(link.href);
  };

  return (
    <>
      <DocumentFilters
        filters={filters}
        categories={categories.data?.data ?? []}
        onChange={updateFilters}
        onUpload={() => setUploadOpen(true)}
        onExport={exportCsv}
        loading={query.isPending}
        canUpload={Boolean(permissions.upload)}
      />
      {selected.size > 0 && (
        <div className="flex items-center justify-between rounded-md border bg-card p-3 text-sm">
          <span>{selected.size} selected</span>
          <Button
            variant="destructive"
            size="sm"
            onClick={() => bulk.mutate([...selected])}
          >
            Delete selected
          </Button>
        </div>
      )}
      <DocumentsTable
        documents={documents}
        selected={selected}
        loading={query.isPending}
        error={query.isError}
        onSelectionChange={setSelected}
        onDelete={(id) => remove.mutate(id)}
        canDelete={canDelete}
      />
      {totalPages > 1 && (
        <div className="flex justify-end gap-2">
          <Button
            variant="outline"
            disabled={query.isFetching || page === 1}
            onClick={() => setPage((current) => current - 1)}
          >
            Previous
          </Button>
          <span className="self-center text-sm">
            {page} / {totalPages}
          </span>
          <Button
            variant="outline"
            disabled={query.isFetching || page === totalPages}
            onClick={() => setPage((current) => current + 1)}
          >
            Next
          </Button>
        </div>
      )}
      <UploadModal
        open={uploadOpen}
        onOpenChange={setUploadOpen}
        onUploaded={refresh}
      />
    </>
  );
}
