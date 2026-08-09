import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { LoaderCircle } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { createTag, updateTag } from "../api";
import type { Tag } from "../types";

const emptyForm = { name: "", slug: "" };
const slugify = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export function TagForm({
  open,
  tag,
  onOpenChange,
  onSaved,
}: {
  open: boolean;
  tag: Tag | null;
  onOpenChange: (open: boolean) => void;
  onSaved: () => Promise<unknown>;
}) {
  const [form, setForm] = useState(() =>
    tag ? { name: tag.name, slug: tag.slug } : emptyForm,
  );
  const save = useMutation({
    mutationFn: (values: typeof emptyForm) =>
      tag ? updateTag({ id: tag.id, ...values }) : createTag(values),
    onSuccess: async () => {
      await onSaved();
      onOpenChange(false);
      toast.success(tag ? "Tag updated" : "Tag created");
    },
    onError: (error) => toast.error(error.message),
  });
  const unchanged =
    tag !== null &&
    form.name.trim() === tag.name &&
    form.slug.trim() === tag.slug;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="flex flex-col">
        <SheetHeader>
          <SheetTitle>{tag ? "Edit tag" : "Add tag"}</SheetTitle>
          <SheetDescription>
            {tag ? "Update this tag's details." : "Create a tag for documents."}
          </SheetDescription>
        </SheetHeader>
        <div className="flex-1 space-y-4 py-4">
          <div>
            <Label>Name</Label>
            <Input
              autoFocus
              value={form.name}
              onChange={(event) =>
                setForm({
                  name: event.target.value,
                  slug: slugify(event.target.value),
                })
              }
            />
          </div>
          <div>
            <Label>Slug</Label>
            <Input
              value={form.slug}
              onChange={(event) =>
                setForm((current) => ({ ...current, slug: event.target.value }))
              }
            />
          </div>
        </div>
        <SheetFooter>
          <Button
            variant="outline"
            disabled={save.isPending}
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button
            disabled={
              !form.name.trim() ||
              !form.slug.trim() ||
              save.isPending ||
              unchanged
            }
            onClick={() =>
              save.mutate({ name: form.name.trim(), slug: form.slug.trim() })
            }
          >
            {save.isPending && <LoaderCircle className="animate-spin" />}
            {save.isPending ? "Saving…" : tag ? "Update" : "Save"}
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
