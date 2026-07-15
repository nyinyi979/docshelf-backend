import { Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Search as SearchIcon, FileText } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { documents } from "@/mocks/mocks";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/Pagination";

const FILTERS = ["All", "PDF", "Document", "Spreadsheet"] as const;

const RECENT_KEY = "docshelf:recent-searches";

export default function SearchPage() {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [recent, setRecent] = useState<string[]>([]);
  const [page, setPage] = useState(1);
  const perPage = 8;

  useEffect(() => {
    try {
      const raw = localStorage.getItem(RECENT_KEY);
      if (raw) setRecent(JSON.parse(raw));
    } catch {}
  }, []);

  const commit = (term: string) => {
    if (!term.trim()) return;
    setRecent((prev) => {
      const next = [term, ...prev.filter((x) => x !== term)].slice(0, 6);
      try {
        localStorage.setItem(RECENT_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const results = useMemo(() => {
    if (!q.trim()) return [];
    return documents.filter((d) => {
      if (filter === "PDF" && d.fileType !== "pdf") return false;
      if (filter === "Document" && d.fileType !== "doc") return false;
      if (filter === "Spreadsheet" && d.fileType !== "xlsx") return false;
      const hay =
        `${d.title} ${d.description} ${d.tags.join(" ")} ${d.category}`.toLowerCase();
      return hay.includes(q.toLowerCase());
    });
  }, [q, filter]);

  const totalPages = Math.max(1, Math.ceil(results.length / perPage));
  useEffect(() => {
    setPage(1);
  }, [q, filter]);
  const paged = results.slice((page - 1) * perPage, page * perPage);

  const highlight = (text: string) => {
    if (!q.trim()) return text;
    const parts = text.split(new RegExp(`(${q})`, "gi"));
    return parts.map((p, i) =>
      p.toLowerCase() === q.toLowerCase() ? (
        <mark key={i} className="rounded bg-primary/20 px-0.5 text-foreground">
          {p}
        </mark>
      ) : (
        <span key={i}>{p}</span>
      ),
    );
  };

  return (
    <>
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="relative">
          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <Input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && commit(q)}
            placeholder="Search documents, tags, categories..."
            className="h-12 pl-11 text-base"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full border px-3 py-1 text-xs transition-colors ${
                filter === f
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border hover:bg-accent"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {!q.trim() ? (
          <div>
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Recent searches
            </h3>
            {recent.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No recent searches yet.
              </p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {recent.map((r) => (
                  <button
                    key={r}
                    onClick={() => setQ(r)}
                    className="rounded-md border border-border bg-card px-3 py-1.5 text-sm hover:bg-accent"
                  >
                    {r}
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : results.length === 0 ? (
          <div className="rounded-lg border border-dashed border-border p-12 text-center">
            <SearchIcon className="mx-auto h-8 w-8 text-muted-foreground" />
            <h3 className="mt-3 font-semibold">No results</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Try different keywords or remove filters.
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {paged.map((d) => (
              <Link
                key={d.id}
                to="/documents/$id"
                params={{ id: d.id }}
                onClick={() => commit(q)}
                className="flex gap-3 rounded-lg border border-border bg-card p-4 hover:bg-accent/40"
              >
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-muted">
                  <FileText className="h-5 w-5 text-muted-foreground" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-semibold">
                    {highlight(d.title)}
                  </div>
                  <div className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                    {highlight(d.description)}
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2 text-xs text-muted-foreground">
                    <span>{d.category}</span>
                    <span>·</span>
                    <span>{d.tags.map((t) => `#${t}`).join(" ")}</span>
                    <span>·</span>
                    <span>{d.createdAt}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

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
      </div>
    </>
  );
}
