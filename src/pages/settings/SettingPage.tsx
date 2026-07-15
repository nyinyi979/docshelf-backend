import { useState } from "react";
import { Upload } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/Tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/Table";
import { defaultRoleMatrix, rolePermissions } from "@/mocks/admin-mocks";

export default function AdminSettingsPage() {
  const [matrix, setMatrix] = useState(defaultRoleMatrix);

  return (
    <>
      <Tabs defaultValue="general">
        <TabsList>
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="storage">Storage</TabsTrigger>
          <TabsTrigger value="email">Email</TabsTrigger>
          <TabsTrigger value="roles">Roles</TabsTrigger>
        </TabsList>

        <TabsContent value="general">
          <Card>
            <div className="space-y-4">
              <Field label="App name">
                <Input defaultValue="DocShelf" />
              </Field>
              <Field label="App logo">
                <div className="flex items-center gap-3">
                  <div className="grid h-14 w-14 place-items-center rounded-md border border-dashed border-border bg-surface text-muted-foreground">
                    <Upload className="h-5 w-5" />
                  </div>
                  <Button variant="outline" size="sm">
                    Upload logo
                  </Button>
                </div>
              </Field>
              <Field label="Default storage limit per user (MB)">
                <Input type="number" defaultValue={2048} className="max-w-xs" />
              </Field>
              <div>
                <Button onClick={() => toast.success("Settings saved")}>
                  Save changes
                </Button>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="storage">
          <Card>
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="S3 bucket">
                <Input defaultValue="docshelf-prod" />
              </Field>
              <Field label="Region">
                <Input defaultValue="us-east-1" />
              </Field>
              <Field label="Access key">
                <Input type="password" defaultValue="AKIAIOSFODNN7EXAMPLE" />
              </Field>
              <Field label="Secret key">
                <Input type="password" defaultValue="wJalrXUtnFEMI/K7MDENG" />
              </Field>
            </div>
            <div className="mt-6 rounded-md border border-border bg-surface p-4">
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="font-medium">Storage usage</span>
                <span className="text-muted-foreground">128 GB of 500 GB</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-primary"
                  style={{ width: "26%" }}
                />
              </div>
              <div className="mt-2 flex justify-between text-xs text-muted-foreground">
                <span>26% used</span>
                <span>372 GB available</span>
              </div>
            </div>
            <div className="mt-4">
              <Button onClick={() => toast.success("Storage settings saved")}>
                Save
              </Button>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="email">
          <Card>
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="SMTP / Mailgun API key">
                <Input type="password" defaultValue="key-••••••••••••" />
              </Field>
              <Field label="Sender name">
                <Input defaultValue="DocShelf" />
              </Field>
              <Field label="Sender email">
                <Input type="email" defaultValue="no-reply@docshelf.app" />
              </Field>
            </div>
            <div className="mt-4 flex gap-2">
              <Button onClick={() => toast.success("Email settings saved")}>
                Save
              </Button>
              <Button
                variant="outline"
                onClick={() =>
                  Math.random() > 0.2
                    ? toast.success("Test email sent")
                    : toast.error("Failed to send test email")
                }
              >
                Send test email
              </Button>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="roles">
          <Card>
            <div className="overflow-hidden rounded-md border border-border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Permission</TableHead>
                    <TableHead className="text-center">Admin</TableHead>
                    <TableHead className="text-center">Member</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rolePermissions.map((p) => (
                    <TableRow key={p.key}>
                      <TableCell className="font-medium">{p.label}</TableCell>
                      {(["Admin", "Member"] as const).map((r) => (
                        <TableCell key={r} className="text-center">
                          <Checkbox
                            checked={matrix[r][p.key]}
                            onCheckedChange={(v) =>
                              setMatrix((m) => ({
                                ...m,
                                [r]: { ...m[r], [p.key]: !!v },
                              }))
                            }
                          />
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            <div className="mt-4">
              <Button onClick={() => toast.success("Permissions saved")}>
                Save permissions
              </Button>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-4 rounded-lg border border-border bg-card p-5">
      {children}
    </div>
  );
}
function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <Label>{label}</Label>
      {children}
    </div>
  );
}
