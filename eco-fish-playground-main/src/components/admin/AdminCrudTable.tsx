import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Pencil, Trash2, Plus } from "lucide-react";
import { toast } from "sonner";

export interface FieldConfig {
  key: string;
  label: string;
  type?: "text" | "textarea" | "select";
  options?: { label: string; value: string }[];
  required?: boolean;
}

interface AdminCrudTableProps<T extends { id: string }> {
  title: string;
  data: T[];
  fields: FieldConfig[];
  displayColumns: string[];
  onAdd: (item: Omit<T, "id" | "created_at" | "updated_at">) => Promise<void>;
  onUpdate: (id: string, item: Partial<T>) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  loading?: boolean;
}

export function AdminCrudTable<T extends Record<string, any> & { id: string }>({
  title, data, fields, displayColumns, onAdd, onUpdate, onDelete, loading
}: AdminCrudTableProps<T>) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editItem, setEditItem] = useState<T | null>(null);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  const openAdd = () => {
    setEditItem(null);
    const defaults: Record<string, string> = {};
    fields.forEach(f => { defaults[f.key] = ""; });
    setFormData(defaults);
    setDialogOpen(true);
  };

  const openEdit = (item: T) => {
    setEditItem(item);
    const vals: Record<string, string> = {};
    fields.forEach(f => { vals[f.key] = String(item[f.key] ?? ""); });
    setFormData(vals);
    setDialogOpen(true);
  };

  const handleSave = async () => {
    const missing = fields.filter(f => f.required && !formData[f.key]?.trim());
    if (missing.length) {
      toast.error(`Please fill: ${missing.map(f => f.label).join(", ")}`);
      return;
    }
    setSaving(true);
    try {
      if (editItem) {
        await onUpdate(editItem.id, formData as any);
        toast.success("Updated successfully");
      } else {
        await onAdd(formData as any);
        toast.success("Added successfully");
      }
      setDialogOpen(false);
    } catch (err: any) {
      toast.error(err.message || "Error saving");
    }
    setSaving(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this item?")) return;
    try {
      await onDelete(id);
      toast.success("Deleted successfully");
    } catch (err: any) {
      toast.error(err.message || "Error deleting");
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-display font-bold text-foreground">{title}</h2>
        <Button onClick={openAdd} size="sm"><Plus size={16} /> Add New</Button>
      </div>

      {loading ? (
        <p className="text-muted-foreground">Loading...</p>
      ) : (
        <div className="border rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                {displayColumns.map(col => (
                  <TableHead key={col} className="capitalize">{col.replace(/_/g, " ")}</TableHead>
                ))}
                <TableHead className="w-24">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={displayColumns.length + 1} className="text-center text-muted-foreground py-8">
                    No items yet. Click "Add New" to get started.
                  </TableCell>
                </TableRow>
              ) : (
                data.map(item => (
                  <TableRow key={item.id}>
                    {displayColumns.map(col => (
                      <TableCell key={col} className="max-w-xs truncate">
                        {col === "image_url" && item[col] ? (
                          <img src={item[col]} alt="" className="h-10 w-10 rounded object-cover" />
                        ) : (
                          <span dangerouslySetInnerHTML={{ __html: String(item[col] ?? "—").slice(0, 100) }} />
                        )}
                      </TableCell>
                    ))}
                    <TableCell>
                      <div className="flex gap-1">
                        <Button variant="ghost" size="icon" onClick={() => openEdit(item)}>
                          <Pencil size={14} />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => handleDelete(item.id)}>
                          <Trash2 size={14} className="text-destructive" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      )}

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-lg max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editItem ? "Edit" : "Add"} {title}</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            {fields.map(f => (
              <div key={f.key}>
                <label className="text-sm font-medium text-foreground mb-1 block">
                  {f.label} {f.required && <span className="text-destructive">*</span>}
                </label>
                {f.type === "textarea" ? (
                  <Textarea
                    value={formData[f.key] || ""}
                    onChange={e => setFormData(prev => ({ ...prev, [f.key]: e.target.value }))}
                    rows={4}
                  />
                ) : f.type === "select" ? (
                  <select
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    value={formData[f.key] || ""}
                    onChange={e => setFormData(prev => ({ ...prev, [f.key]: e.target.value }))}
                  >
                    <option value="">Select...</option>
                    {f.options?.map(o => (
                      <option key={o.value} value={o.value}>{o.label}</option>
                    ))}
                  </select>
                ) : (
                  <Input
                    value={formData[f.key] || ""}
                    onChange={e => setFormData(prev => ({ ...prev, [f.key]: e.target.value }))}
                  />
                )}
              </div>
            ))}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSave} disabled={saving}>
              {saving ? "Saving..." : "Save"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
