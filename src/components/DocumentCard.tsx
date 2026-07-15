import { Link } from "@tanstack/react-router";
import {
  FileText,
  FileSpreadsheet,
  FileType,
  File,
  Bookmark,
  MoreHorizontal,
  Eye,
  Download,
  Share2,
  Trash2,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/DropdownMenu";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { Document } from "@/types/documents";

const iconFor = (type: Document["fileType"]) => {
  switch (type) {
    case "pdf":
      return FileType;
    case "xlsx":
      return FileSpreadsheet;
    case "doc":
      return FileText;
    default:
      return File;
  }
};

const colorFor = (type: Document["fileType"]) => {
  switch (type) {
    case "pdf":
      return "bg-red-50 text-red-600 dark:bg-red-950/40 dark:text-red-300";
    case "xlsx":
      return "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-300";
    case "doc":
      return "bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-300";
    default:
      return "bg-muted text-muted-foreground";
  }
};

export function DocumentCard({
  doc,
  onToggleBookmark,
  onDelete,
}: {
  doc: Document;
  onToggleBookmark?: (id: string) => void;
  onDelete?: (id: string) => void;
}) {
  const Icon = iconFor(doc.fileType);
  return (
    <div className="group relative flex flex-col rounded-lg border border-border bg-card p-4 transition-shadow hover:shadow-sm">
      <div className="flex items-start justify-between">
        <div
          className={cn(
            "grid h-10 w-10 place-items-center rounded-md",
            colorFor(doc.fileType),
          )}
        >
          <Icon className="h-5 w-5" />
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => onToggleBookmark?.(doc.id)}
            className="rounded p-1.5 text-muted-foreground hover:bg-accent"
            aria-label="Toggle bookmark"
          >
            <Bookmark
              className={cn(
                "h-4 w-4",
                doc.bookmarked && "fill-primary text-primary",
              )}
            />
          </button>
          <DropdownMenu>
            <DropdownMenuTrigger className="rounded p-1.5 text-muted-foreground hover:bg-accent">
              <MoreHorizontal className="h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem asChild>
                <Link to="/documents/$id" params={{ id: doc.id }}>
                  <Eye className="mr-2 h-4 w-4" /> View
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => toast.success("Download started")}
              >
                <Download className="mr-2 h-4 w-4" /> Download
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => {
                  navigator.clipboard?.writeText(
                    `${window.location.origin}/documents/${doc.id}`,
                  );
                  toast.success("Share link copied");
                }}
              >
                <Share2 className="mr-2 h-4 w-4" /> Share
              </DropdownMenuItem>
              <DropdownMenuItem
                className="text-destructive focus:text-destructive"
                onClick={() => onDelete?.(doc.id)}
              >
                <Trash2 className="mr-2 h-4 w-4" /> Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      <Link to="/documents/$id" params={{ id: doc.id }} className="mt-3 block">
        <h3 className="line-clamp-1 text-sm font-semibold">{doc.title}</h3>
        <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
          {doc.description}
        </p>
      </Link>
      <div className="mt-4 flex items-center justify-between gap-2">
        <Badge variant="secondary" className="font-normal">
          {doc.category}
        </Badge>
        <div className="text-xs text-muted-foreground">
          {doc.fileSize} · {doc.createdAt}
        </div>
      </div>
    </div>
  );
}

export function DocumentRow({
  doc,
  onToggleBookmark,
}: {
  doc: Document;
  onToggleBookmark?: (id: string) => void;
}) {
  const Icon = iconFor(doc.fileType);
  return (
    <Link
      to="/documents/$id"
      params={{ id: doc.id }}
      className="grid grid-cols-[auto_1fr_auto] items-center gap-4 rounded-lg border border-border bg-card px-4 py-3 hover:bg-accent/50 sm:grid-cols-[auto_2fr_1fr_1fr_1fr_auto]"
    >
      <div
        className={cn(
          "grid h-9 w-9 place-items-center rounded-md",
          colorFor(doc.fileType),
        )}
      >
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0">
        <div className="truncate text-sm font-medium">{doc.title}</div>
        <div className="truncate text-xs text-muted-foreground sm:hidden">
          {doc.category} · {doc.fileSize}
        </div>
      </div>
      <div className="hidden text-sm text-muted-foreground sm:block">
        {doc.category}
      </div>
      <div className="hidden text-sm text-muted-foreground sm:block">
        {doc.fileSize}
      </div>
      <div className="hidden text-sm text-muted-foreground sm:block">
        {doc.createdAt}
      </div>
      <button
        onClick={(e) => {
          e.preventDefault();
          onToggleBookmark?.(doc.id);
        }}
        className="rounded p-1.5 text-muted-foreground hover:bg-accent"
        aria-label="Toggle bookmark"
      >
        <Bookmark
          className={cn(
            "h-4 w-4",
            doc.bookmarked && "fill-primary text-primary",
          )}
        />
      </button>
    </Link>
  );
}
