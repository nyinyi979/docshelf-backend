import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { LoaderCircle, Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  categoryKeys,
  categoryListQueryOptions,
} from "@/features/categories/queries";
import { CategoryForm } from "./CategoryForm";
import { CategoryTable } from "./CategoryTable";
import type { Category } from "../types";
import { runtimeSettingsQueryOptions } from "@/features/settings/queries";

export default function CategoriesPage() {
  const client = useQueryClient();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const query = useQuery(
    categoryListQueryOptions({
      page: page - 1,
      perPage: 10,
      query: search || undefined,
    }),
  );
  const runtime = useQuery(runtimeSettingsQueryOptions());
  const canManage = Boolean(runtime.data?.data.permissions.manage_categories);
  const refresh = () =>
    client.invalidateQueries({ queryKey: categoryKeys.all });
  const totalPages = Math.max(1, Math.ceil((query.data?.total ?? 0) / 10));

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
            placeholder="Search categories…"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(1);
            }}
          />
        </div>
        {canManage && (
          <Button onClick={() => setFormOpen(true)}>
            <Plus /> Add category
          </Button>
        )}
      </div>
      <CategoryTable
        categories={query.data?.data ?? []}
        loading={query.isPending}
        error={query.isError}
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
        onChanged={refresh}
        canManage={canManage}
        onEdit={(category) => {
          setEditingCategory(category);
          setFormOpen(true);
        }}
      />
      {formOpen && (
        <CategoryForm
          open
          category={editingCategory}
          onOpenChange={(open) => {
            setFormOpen(open);
            if (!open) setEditingCategory(null);
          }}
          onCreated={refresh}
        />
      )}
    </>
  );
}
