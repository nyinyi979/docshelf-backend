import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { FileText, LoaderCircle, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { documentListQueryOptions } from "@/features/documents/queries";
export default function SearchPage() {
  const [value, setValue] = useState("");
  const query = useQuery({
    ...documentListQueryOptions({ page: 0, perPage: 50, query: value }),
    enabled: value.trim().length > 0,
  });
  return (
    <div className="space-y-5">
      <div className="relative">
        {query.isFetching ? (
          <LoaderCircle className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 animate-spin text-muted-foreground" />
        ) : (
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
        )}
        <Input
          className="h-12 pl-11"
          autoFocus
          placeholder="Search documents, descriptions, tags, and categories…"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
      </div>
      {value && (
        <div className="text-sm text-muted-foreground">
          {query.isFetching
            ? "Searching…"
            : query.isError
              ? "Search failed"
              : `${query.data?.total ?? 0} results`}
        </div>
      )}
      <div className="grid gap-3 md:grid-cols-2">
        {!query.isPending &&
          !query.isError &&
          query.data?.data.map((doc) => (
            <Link
              key={doc.id}
              to="/documents/$id"
              params={{ id: doc.id }}
              className="flex gap-3 rounded-lg border bg-card p-4 hover:bg-accent/50"
            >
              <div className="grid h-10 w-10 place-items-center rounded-md bg-primary/10 text-primary">
                <FileText />
              </div>
              <div className="min-w-0">
                <div className="font-medium">{doc.title}</div>
                <div className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                  {doc.description || "No description"}
                </div>
                <div className="mt-2 flex gap-2">
                  <Badge variant="secondary">{doc.category.name}</Badge>
                  <Badge variant="outline">{doc.fileType.toUpperCase()}</Badge>
                </div>
              </div>
            </Link>
          ))}
      </div>
      {value && !query.isPending && query.isError && (
        <div className="py-16 text-center text-destructive">
          Unable to search documents. Please try again.
        </div>
      )}
      {value &&
        !query.isPending &&
        !query.isError &&
        !query.data?.data.length && (
          <div className="py-16 text-center text-muted-foreground">
            No documents found.
          </div>
        )}
    </div>
  );
}
