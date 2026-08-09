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
import { Textarea } from "@/components/ui/textarea";
import { createCategory, updateCategory } from "../api";
import type { Category } from "../types";

const emptyForm = { name: "", slug: "", description: "" };

const slugify = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export function CategoryForm({
  open,
  category,
  onOpenChange,
  onCreated,
}: {
  open: boolean;
  category: Category | null;
  onOpenChange: (open: boolean) => void;
  onCreated: () => Promise<unknown>;
}) {
  const [form, setForm] = useState(() =>
    category
      ? {
          name: category.name,
          slug: category.slug,
          description: category.description,
        }
      : emptyForm,
  );
  const save = useMutation({
    mutationFn: (values: typeof emptyForm) =>
      category
        ? updateCategory({ id: category.id, ...values })
        : createCategory(values),
    onSuccess: async () => {
      await onCreated();
      setForm(emptyForm);
      onOpenChange(false);
      toast.success(category ? "Category updated" : "Category created");
    },
    onError: (error) => toast.error(error.message),
  });

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="flex flex-col">
        <SheetHeader>
          <SheetTitle>{category ? "Edit category" : "Add category"}</SheetTitle>
          <SheetDescription>
            {category
              ? "Update this category's details."
              : "Create a category to group documents."}
          </SheetDescription>
        </SheetHeader>
        <div className="flex-1 space-y-4 py-4">
          <div>
            <Label>Name</Label>
            <Input
              value={form.name}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  name: event.target.value,
                  slug: slugify(event.target.value),
                }))
              }
            />
          </div>
          <div>
            <Label>Slug</Label>
            <Input
              value={form.slug}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  slug: event.target.value,
                }))
              }
            />
          </div>
          <div>
            <Label>Description</Label>
            <Textarea
              value={form.description}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  description: event.target.value,
                }))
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
              (category !== null &&
                form.name.trim() === category.name &&
                form.slug.trim() === category.slug &&
                form.description.trim() === category.description.trim())
            }
            onClick={() =>
              save.mutate({
                name: form.name.trim(),
                slug: form.slug.trim(),
                description: form.description.trim(),
              })
            }
          >
            {save.isPending && <LoaderCircle className="animate-spin" />}
            {save.isPending ? "Saving…" : category ? "Update" : "Save"}
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
