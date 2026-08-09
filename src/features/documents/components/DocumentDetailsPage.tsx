import { useMutation, useQuery } from "@tanstack/react-query";
import { Link, useParams } from "@tanstack/react-router";
import { ArrowLeft, Download, FileText } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getDocumentAccessUrl } from "@/features/documents/api";
import { documentDetailQueryOptions } from "@/features/documents/queries";
import { ApiError } from "@/lib/api/client";
const size = (bytes: number) =>
  bytes < 1024 ** 2
    ? `${Math.round(bytes / 1024)} KB`
    : `${(bytes / 1024 ** 2).toFixed(1)} MB`;
export default function DocumentDetailsPage() {
  const { id } = useParams({ from: "/user/documents/$id" });
  const query = useQuery(documentDetailQueryOptions(id));
  const download = useMutation({
    mutationFn: () => getDocumentAccessUrl(id),
    onSuccess: ({ data }) =>
      window.open(data.url, "_blank", "noopener,noreferrer"),
  });
  if (query.isPending)
    return <div className="py-20 text-center">Loading document…</div>;
  if (query.isError) {
    if (query.error instanceof ApiError && query.error.status === 404) {
      return (
        <div className="py-20 text-center text-muted-foreground">
          Document not found.
        </div>
      );
    }
    return (
      <div className="py-20 text-center text-destructive">
        Unable to load this document.
      </div>
    );
  }
  if (!query.data)
    return (
      <div className="py-20 text-center text-destructive">
        Invalid document response.
      </div>
    );
  const doc = query.data.data;
  return (
    <div className="space-y-4">
      <Button asChild variant="ghost" className="-ml-3">
        <Link to="/documents">
          <ArrowLeft /> Back to documents
        </Link>
      </Button>
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <section className="rounded-lg border bg-card p-6">
          <div className="flex items-start gap-4">
            <div className="grid h-14 w-14 place-items-center rounded-lg bg-primary/10 text-primary">
              <FileText />
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="text-2xl font-semibold">{doc.title}</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {doc.description || "No description"}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Badge>{doc.fileType.toUpperCase()}</Badge>
                <Badge variant="secondary">{doc.visibility}</Badge>
                <Badge variant="secondary">{doc.status}</Badge>
                {doc.tags.map((tag) => (
                  <Badge key={tag.id} variant="outline">
                    {tag.name}
                  </Badge>
                ))}
              </div>
            </div>
            <Button
              disabled={download.isPending}
              onClick={() => download.mutate()}
            >
              <Download /> {download.isPending ? "Preparing…" : "Download"}
            </Button>
          </div>
          <div className="mt-10">
            <h3 className="font-semibold">Version history</h3>
            <div className="mt-3 divide-y rounded-md border">
              {doc.versions.map((version, index) => (
                <div key={index} className="flex justify-between p-3 text-sm">
                  <span>Version {doc.versionCount - index}</span>
                  <span className="text-muted-foreground">Stored securely</span>
                </div>
              ))}
            </div>
          </div>
        </section>
        <aside className="space-y-4 rounded-lg border bg-card p-5">
          <h3 className="font-semibold">Details</h3>
          <dl className="space-y-3 text-sm">
            <div>
              <dt className="text-muted-foreground">Category</dt>
              <dd>{doc.category.name}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Uploaded by</dt>
              <dd>{doc.uploadedBy.username}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">File size</dt>
              <dd>{size(doc.sizeBytes)}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Created</dt>
              <dd>{new Date(doc.createdAt).toLocaleString()}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Versions</dt>
              <dd>{doc.versionCount}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  );
}
