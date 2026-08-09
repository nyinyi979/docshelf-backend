import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { updateSettings } from "@/features/settings/api";
import { settingKeys, settingsQueryOptions } from "@/features/settings/queries";
import type { Settings } from "@/features/settings/types";
const permissions = [
  { key: "upload", label: "Upload documents" },
  { key: "delete_own", label: "Delete own documents" },
  { key: "delete_any", label: "Delete any document" },
  { key: "manage_users", label: "Manage users" },
  { key: "manage_categories", label: "Manage categories" },
];
export default function SettingsPage() {
  const query = useQuery(settingsQueryOptions());
  if (query.isPending)
    return <div className="py-20 text-center">Loading settings…</div>;
  if (query.isError || !query.data)
    return (
      <div className="py-20 text-center text-destructive">
        Unable to load settings.
      </div>
    );
  return <SettingsForm key={query.data.message} initial={query.data.data} />;
}
function SettingsForm({ initial }: { initial: Settings }) {
  const client = useQueryClient();
  const [form, setForm] = useState<Settings>(initial);
  const save = useMutation({
    mutationFn: updateSettings,
    onSuccess: async () => {
      await client.invalidateQueries({ queryKey: settingKeys.all });
      toast.success("Settings saved");
    },
    onError: (e) => toast.error(e.message),
  });
  const general = (form.general ?? {}) as Record<string, unknown>;
  const storage = (form.storage ?? {}) as Record<string, unknown>;
  const email = (form.email ?? {}) as Record<string, unknown>;
  const matrix = form.permissions ?? {};
  return (
    <div className="space-y-5">
      <section className="rounded-lg border bg-card p-5">
        <h3 className="font-semibold">General</h3>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <div>
            <Label>Site name</Label>
            <Input
              value={String(general.siteName ?? "")}
              onChange={(e) =>
                setForm((current) => ({
                  ...current,
                  general: { ...current.general, siteName: e.target.value },
                }))
              }
            />
          </div>
          <div>
            <Label>Default document visibility</Label>
            <Select
              value={String(general.defaultVisibility ?? "private")}
              onValueChange={(value) =>
                setForm((current) => ({
                  ...current,
                  general: { ...current.general, defaultVisibility: value },
                }))
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="private">Private</SelectItem>
                <SelectItem value="public">Public</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Support email</Label>
            <Input
              type="email"
              value={String(general.supportEmail ?? "")}
              onChange={(e) =>
                setForm((current) => ({
                  ...current,
                  general: { ...current.general, supportEmail: e.target.value },
                }))
              }
            />
          </div>
        </div>
      </section>
      <section className="rounded-lg border bg-card p-5">
        <h3 className="font-semibold">Storage and notifications</h3>
        <div className="mt-4 grid gap-5 md:grid-cols-2">
          <div>
            <Label>Maximum file size (MB)</Label>
            <Input
              type="number"
              value={Number(storage.maxFileSizeMb ?? 25)}
              onChange={(e) =>
                setForm((current) => ({
                  ...current,
                  storage: {
                    ...current.storage,
                    maxFileSizeMb: Number(e.target.value),
                  },
                }))
              }
            />
          </div>
          <div>
            <Label>Allowed extensions</Label>
            <Input
              value={
                Array.isArray(storage.allowedExtensions)
                  ? storage.allowedExtensions.join(", ")
                  : ""
              }
              placeholder="pdf, doc, docx"
              onChange={(e) =>
                setForm((current) => ({
                  ...current,
                  storage: {
                    ...current.storage,
                    allowedExtensions: e.target.value
                      .split(",")
                      .map((item) =>
                        item.trim().replace(/^\./, "").toLowerCase(),
                      )
                      .filter(Boolean),
                  },
                }))
              }
            />
          </div>
          <label className="flex items-center gap-3">
            <Switch
              checked={Boolean(email.uploadNotifications)}
              onCheckedChange={(value) =>
                setForm((current) => ({
                  ...current,
                  email: { ...current.email, uploadNotifications: value },
                }))
              }
            />{" "}
            Notify administrators about uploads
          </label>
          <label className="flex items-center gap-3">
            <Switch
              checked={Boolean(email.weeklyDigest)}
              onCheckedChange={(value) =>
                setForm((current) => ({
                  ...current,
                  email: { ...current.email, weeklyDigest: value },
                }))
              }
            />{" "}
            Send the weekly digest
          </label>
        </div>
        <p className="mt-4 text-xs text-muted-foreground">
          Email preferences are retained for the notification service; delivery
          requires an email provider and scheduled digest worker.
        </p>
      </section>
      <section className="rounded-lg border bg-card p-5">
        <h3 className="font-semibold">Role permissions</h3>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr>
                <th className="py-2 text-left">Permission</th>
                <th>Admin</th>
                <th>Member</th>
              </tr>
            </thead>
            <tbody>
              {permissions.map((permission) => (
                <tr key={permission.key} className="border-t">
                  <td className="py-3">{permission.label}</td>
                  {["admin", "member"].map((role) => (
                    <td key={role} className="text-center">
                      <Switch
                        checked={Boolean(matrix[role]?.[permission.key])}
                        onCheckedChange={(value) =>
                          setForm((current) => ({
                            ...current,
                            permissions: {
                              ...current.permissions,
                              [role]: {
                                ...current.permissions?.[role],
                                [permission.key]: value,
                              },
                            },
                          }))
                        }
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <div className="flex justify-end">
        <Button disabled={save.isPending} onClick={() => save.mutate(form)}>
          {save.isPending ? "Saving…" : "Save settings"}
        </Button>
      </div>
    </div>
  );
}
