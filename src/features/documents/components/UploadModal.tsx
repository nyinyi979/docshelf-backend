import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { UploadCloud } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { categoryOptionsQueryOptions } from "@/features/categories/queries";
import { tagOptionsQueryOptions } from "@/features/tags/queries";
import {
  createDocument,
  makeFilePermanent,
  uploadTemporaryFile,
} from "@/features/documents/api";
import { runtimeSettingsQueryOptions } from "@/features/settings/queries";
const fileType = (file: File) => {
  const extension = file.name.split(".").pop()?.toLowerCase();
  if (extension === "pdf") return "pdf";
  if (["doc", "docx"].includes(extension ?? "")) return "doc";
  if (["xls", "xlsx"].includes(extension ?? "")) return "xlsx";
  if (["ppt", "pptx"].includes(extension ?? "")) return "ppt";
  return "img";
};
export function UploadModal({
  open,
  onOpenChange,
  onUploaded,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUploaded?: () => void;
}) {
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [tagIds, setTagIds] = useState<string[]>([]);
  const [isPublic, setIsPublic] = useState<boolean | null>(null);
  const categories = useQuery({
    ...categoryOptionsQueryOptions(),
    enabled: open,
  });
  const tags = useQuery({ ...tagOptionsQueryOptions(), enabled: open });
  const runtime = useQuery({ ...runtimeSettingsQueryOptions(), enabled: open });
  const settings = runtime.data?.data;
  const allowedExtensions = settings?.storage.allowedExtensions ?? [];
  const accept = allowedExtensions
    .map((extension) => `.${extension.replace(/^\./, "")}`)
    .join(",");
  const effectiveIsPublic =
    isPublic ?? settings?.general.defaultVisibility === "public";
  const upload = useMutation({
    mutationFn: async () => {
      if (!file) throw new Error("Choose a file");
      const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
      if (
        !allowedExtensions
          .map((item) => item.replace(/^\./, "").toLowerCase())
          .includes(extension)
      ) {
        throw new Error(
          `Files with the .${extension || "unknown"} extension are not allowed.`,
        );
      }
      if (file.size > (settings?.storage.maxFileSizeMb ?? 25) * 1024 * 1024) {
        throw new Error(
          `Files must be ${settings?.storage.maxFileSizeMb ?? 25} MB or smaller.`,
        );
      }
      const temporary = await uploadTemporaryFile(file);
      const permanent = await makeFilePermanent(temporary.data.url);
      return createDocument({
        title,
        description,
        categoryId,
        tagIds,
        fileUrl: permanent.data.url,
        fileKey: permanent.data.url,
        fileName: file.name,
        mimeType: file.type || "application/octet-stream",
        fileType: fileType(file),
        sizeBytes: file.size,
        visibility: effectiveIsPublic ? "public" : "private",
      });
    },
    onSuccess: () => {
      toast.success("Document uploaded");
      onUploaded?.();
      onOpenChange(false);
      setFile(null);
      setTitle("");
      setDescription("");
      setCategoryId("");
      setTagIds([]);
      setIsPublic(null);
    },
    onError: (error) => toast.error(error.message),
  });
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Upload document</DialogTitle>
          <DialogDescription>
            {allowedExtensions.map((item) => item.toUpperCase()).join(", ") ||
              "Configured file types"}{" "}
            up to {settings?.storage.maxFileSizeMb ?? 25} MB.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <label className="block cursor-pointer rounded-lg border-2 border-dashed p-6 text-center">
            <UploadCloud className="mx-auto h-8 w-8 text-muted-foreground" />
            <span className="mt-2 block text-sm">
              {file?.name ?? "Choose a file"}
            </span>
            <input
              type="file"
              className="hidden"
              accept={accept}
              onChange={(e) => {
                const next = e.target.files?.[0];
                if (next) {
                  setFile(next);
                  if (!title) setTitle(next.name.replace(/\.[^.]+$/, ""));
                }
              }}
            />
          </label>
          <div>
            <Label>Title</Label>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div>
            <Label>Description</Label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label>Category</Label>
              <Select value={categoryId} onValueChange={setCategoryId}>
                <SelectTrigger>
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  {categories.data?.data.map((item) => (
                    <SelectItem key={item.id} value={item.id}>
                      {item.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Visibility</Label>
              <div className="flex h-9 items-center gap-3 rounded-md border px-3">
                <Switch
                  checked={effectiveIsPublic}
                  onCheckedChange={setIsPublic}
                />
                <span className="text-sm">
                  {effectiveIsPublic ? "Public" : "Private"}
                </span>
              </div>
            </div>
          </div>
          <div>
            <Label>Tags</Label>
            <div className="mt-2 flex flex-wrap gap-2">
              {tags.data?.data.map((tag) => (
                <Button
                  key={tag.id}
                  type="button"
                  size="sm"
                  variant={tagIds.includes(tag.id) ? "default" : "outline"}
                  onClick={() =>
                    setTagIds((current) =>
                      current.includes(tag.id)
                        ? current.filter((id) => id !== tag.id)
                        : [...current, tag.id],
                    )
                  }
                >
                  {tag.name}
                </Button>
              ))}
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button
              disabled={!file || !title || !categoryId || upload.isPending}
              onClick={() => upload.mutate()}
            >
              {upload.isPending ? "Uploading…" : "Upload"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
