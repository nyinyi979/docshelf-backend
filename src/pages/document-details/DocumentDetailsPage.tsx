import {
  createFileRoute,
  Link,
  notFound,
  useParams,
} from "@tanstack/react-router";
import { useState } from "react";
import {
  Bookmark,
  Download,
  Share2,
  UploadCloud,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Switch } from "@/components/ui/Switch";
import { DocumentCard } from "@/components/DocumentCard";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/Dialog";
import { Textarea } from "@/components/ui/Textarea";
import { documents, versionHistory } from "@/mocks/mocks";
import { toast } from "sonner";

export default function DocumentDetail() {
  const params = useParams({ from: "/user/documents/$id" });
  const doc = documents.find((d) => d.id === params.id);
  if (!doc) throw notFound();
  const [bookmarked, setBookmarked] = useState(!!doc.bookmarked);
  const [isPublic, setIsPublic] = useState(doc.isPublic);
  const [versionModalOpen, setVersionModalOpen] = useState(false);
  const [page, setPage] = useState(1);
  const totalPages = 8;

  const related = documents
    .filter((d) => d.category === doc.category && d.id !== doc.id)
    .slice(0, 3);

  const share = () => {
    navigator.clipboard?.writeText(
      `${window.location.origin}/documents/${doc.id}`,
    );
    toast.success("Share link copied to clipboard");
  };

  return (
    <>
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          {/* Left */}
          <div className="min-w-0 space-y-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary">{doc.category}</Badge>
                {doc.tags.map((t: string) => (
                  <Badge key={t} variant="outline" className="font-normal">
                    #{t}
                  </Badge>
                ))}
                <Badge className="ml-auto">v{doc.versionNumber}</Badge>
              </div>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight">
                {doc.title}
              </h2>
              <div className="mt-1 text-sm text-muted-foreground">
                Uploaded by {doc.uploadedBy} · {doc.createdAt} · {doc.fileSize}
              </div>
            </div>

            <div className="overflow-hidden rounded-lg border border-border bg-muted">
              <div className="flex items-center justify-between border-b border-border bg-card px-3 py-2 text-sm">
                <span className="text-muted-foreground">Preview</span>
                <div className="flex items-center gap-2">
                  <button
                    className="rounded p-1 hover:bg-accent"
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    aria-label="Previous page"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <span className="text-xs">
                    {page} / {totalPages}
                  </span>
                  <button
                    className="rounded p-1 hover:bg-accent"
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    aria-label="Next page"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <div className="grid aspect-[4/5] w-full place-items-center bg-white text-muted-foreground">
                <div className="max-w-sm p-8 text-center text-sm">
                  <div className="mb-4 text-6xl font-thin text-border">
                    {doc.fileType.toUpperCase()}
                  </div>
                  Preview page {page}
                </div>
              </div>
            </div>

            <section>
              <h3 className="mb-3 text-sm font-semibold">Version history</h3>
              <div className="overflow-hidden rounded-lg border border-border">
                <table className="w-full text-sm">
                  <thead className="bg-muted text-xs text-muted-foreground">
                    <tr>
                      <th className="p-3 text-left font-medium">Version</th>
                      <th className="p-3 text-left font-medium">Uploaded by</th>
                      <th className="p-3 text-left font-medium">Date</th>
                      <th className="p-3 text-left font-medium">Size</th>
                      <th className="p-3 text-right font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {versionHistory.map((v, i) => (
                      <tr
                        key={v.version}
                        className={i > 0 ? "border-t border-border" : ""}
                      >
                        <td className="p-3 font-medium">v{v.version}</td>
                        <td className="p-3 text-muted-foreground">
                          {v.uploadedBy}
                        </td>
                        <td className="p-3 text-muted-foreground">{v.date}</td>
                        <td className="p-3 text-muted-foreground">{v.size}</td>
                        <td className="p-3 text-right">
                          <div className="inline-flex gap-2">
                            <Button variant="outline" size="sm">
                              View
                            </Button>
                            <Button variant="outline" size="sm">
                              Download
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>

          {/* Right sticky */}
          <aside className="space-y-4 lg:sticky lg:top-20 lg:self-start">
            <div className="space-y-2 rounded-lg border border-border bg-card p-4">
              <Button
                className="w-full gap-2"
                onClick={() => toast.success("Download started")}
              >
                <Download className="h-4 w-4" /> Download
              </Button>
              <Button
                variant="outline"
                className="w-full gap-2"
                onClick={share}
              >
                <Share2 className="h-4 w-4" /> Share
              </Button>
              <Button
                variant="outline"
                className="w-full gap-2"
                onClick={() => setBookmarked((b) => !b)}
              >
                <Bookmark
                  className={`h-4 w-4 ${bookmarked ? "fill-primary text-primary" : ""}`}
                />
                {bookmarked ? "Bookmarked" : "Bookmark"}
              </Button>
              <Button
                variant="outline"
                className="w-full gap-2"
                onClick={() => setVersionModalOpen(true)}
              >
                <UploadCloud className="h-4 w-4" /> Upload new version
              </Button>
            </div>

            <div className="rounded-lg border border-border bg-card p-4 text-sm">
              <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Details
              </h4>
              <dl className="mt-3 space-y-2">
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Category</dt>
                  <dd>{doc.category}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Tags</dt>
                  <dd className="text-right">{doc.tags.join(", ")}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-muted-foreground">Visibility</dt>
                  <dd className="flex items-center gap-2">
                    <Switch checked={isPublic} onCheckedChange={setIsPublic} />
                    <span className="text-xs">
                      {isPublic ? "Public" : "Private"}
                    </span>
                  </dd>
                </div>
              </dl>
              <p className="mt-3 border-t border-border pt-3 text-muted-foreground">
                {doc.description}
              </p>
            </div>

            {related.length > 0 && (
              <div className="rounded-lg border border-border bg-card p-4">
                <h4 className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Related
                </h4>
                <div className="space-y-3">
                  {related.map((r) => (
                    <Link
                      key={r.id}
                      to="/documents/$id"
                      params={{ id: r.id }}
                      className="block rounded-md border border-border p-3 hover:bg-accent/50"
                    >
                      <div className="line-clamp-1 text-sm font-medium">
                        {r.title}
                      </div>
                      <div className="mt-1 text-xs text-muted-foreground">
                        {r.fileSize} · {r.createdAt}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>

        <section>
          <h3 className="mb-3 text-sm font-semibold">Activity</h3>
          <div className="rounded-lg border border-border bg-card">
            {[
              { txt: "You bookmarked this document", time: "1h ago" },
              {
                txt: `${doc.uploadedBy} added version ${doc.versionNumber}`,
                time: "2d ago",
              },
              { txt: "Shared via public link", time: "4d ago" },
              {
                txt: `${doc.uploadedBy} uploaded this document`,
                time: "1w ago",
              },
            ].map((a, i) => (
              <div
                key={i}
                className={`flex items-center justify-between p-4 text-sm ${i > 0 ? "border-t border-border" : ""}`}
              >
                <span>{a.txt}</span>
                <span className="text-xs text-muted-foreground">{a.time}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <Dialog open={versionModalOpen} onOpenChange={setVersionModalOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Upload new version</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="rounded-lg border-2 border-dashed border-border p-6 text-center">
              <UploadCloud className="mx-auto h-8 w-8 text-muted-foreground" />
              <p className="mt-2 text-sm">Drop the new file here or</p>
              <label className="text-sm text-primary hover:underline cursor-pointer">
                browse
                <input type="file" className="hidden" />
              </label>
            </div>
            <Textarea rows={3} placeholder="Version notes..." />
            <div className="flex justify-end gap-2">
              <Button
                variant="outline"
                onClick={() => setVersionModalOpen(false)}
              >
                Cancel
              </Button>
              <Button
                onClick={() => {
                  setVersionModalOpen(false);
                  toast.success("New version uploaded");
                }}
              >
                Upload
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
