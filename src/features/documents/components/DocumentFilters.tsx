import { Download, LoaderCircle, Search, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Category } from "@/features/categories/types";

export interface DocumentFilterState {
  query: string;
  categoryId: string;
  fileType: string;
  visibility: string;
}

export function DocumentFilters({
  filters,
  categories,
  onChange,
  onUpload,
  onExport,
  loading,
  canUpload,
}: {
  filters: DocumentFilterState;
  categories: Category[];
  onChange: (next: DocumentFilterState) => void;
  onUpload: () => void;
  onExport: () => void;
  loading: boolean;
  canUpload: boolean;
}) {
  const set = <K extends keyof DocumentFilterState>(
    key: K,
    value: DocumentFilterState[K],
  ) => onChange({ ...filters, [key]: value });

  return (
    <div className="flex flex-wrap gap-2">
      <div className="relative min-w-64 flex-1">
        {loading ? (
          <LoaderCircle className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin text-muted-foreground" />
        ) : (
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        )}
        <Input
          className="pl-9"
          placeholder="Search documents…"
          value={filters.query}
          disabled={loading}
          onChange={(event) => set("query", event.target.value)}
        />
      </div>
      <Select
        disabled={loading}
        value={filters.categoryId}
        onValueChange={(value) => set("categoryId", value)}
      >
        <SelectTrigger className="w-44">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All categories</SelectItem>
          {categories.map((category) => (
            <SelectItem key={category.id} value={category.id}>
              {category.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select
        disabled={loading}
        value={filters.fileType}
        onValueChange={(value) => set("fileType", value)}
      >
        <SelectTrigger className="w-36">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All types</SelectItem>
          {["pdf", "doc", "xlsx", "ppt", "img"].map((type) => (
            <SelectItem key={type} value={type}>
              {type.toUpperCase()}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select
        disabled={loading}
        value={filters.visibility}
        onValueChange={(value) => set("visibility", value)}
      >
        <SelectTrigger className="w-36">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Any visibility</SelectItem>
          <SelectItem value="public">Public</SelectItem>
          <SelectItem value="private">Private</SelectItem>
        </SelectContent>
      </Select>
      {canUpload && (
        <Button onClick={onUpload}>
          <Upload /> Upload
        </Button>
      )}
      <Button variant="outline" onClick={onExport}>
        <Download /> CSV
      </Button>
    </div>
  );
}
