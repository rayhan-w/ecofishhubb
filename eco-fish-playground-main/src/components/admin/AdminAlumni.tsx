import { useQuery, useQueryClient } from "@tanstack/react-query";
import { alumniAPI } from "@/lib/api";
import { AdminCrudTable, FieldConfig } from "./AdminCrudTable";

const fields: FieldConfig[] = [
  { key: "name", label: "Name", required: true },
  { key: "role", label: "Role / Thesis Info", required: true },
  { key: "description", label: "Description", type: "textarea" },
  { key: "imageUrl", label: "Image URL" },
  { key: "category", label: "Category", type: "select", required: true, options: [
    { label: "PhD", value: "phd" },
    { label: "MS", value: "ms" },
  ]},
  { key: "sortOrder", label: "Sort Order" },
];

const AdminAlumni = () => {
  const qc = useQueryClient();
  const { data = [], isLoading } = useQuery({
    queryKey: ["admin-alumni"],
    queryFn: alumniAPI.getAll,
  });

  const add = async (item: any) => {
    await alumniAPI.create({
      name: item.name,
      role: item.role,
      description: item.description || null,
      imageUrl: item.imageUrl || null,
      category: item.category,
      sortOrder: parseInt(item.sortOrder) || 0,
    });
    qc.invalidateQueries({ queryKey: ["admin-alumni"] });
  };

  const update = async (id: string, item: any) => {
    await alumniAPI.update(id, {
      name: item.name,
      role: item.role,
      description: item.description || null,
      imageUrl: item.imageUrl || null,
      category: item.category,
      sortOrder: parseInt(item.sortOrder) || 0,
    });
    qc.invalidateQueries({ queryKey: ["admin-alumni"] });
  };

  const del = async (id: string) => {
    await alumniAPI.delete(id);
    qc.invalidateQueries({ queryKey: ["admin-alumni"] });
  };

  return (
    <AdminCrudTable
      title="Alumni"
      data={data}
      fields={fields}
      displayColumns={["imageUrl", "name", "category", "role"]}
      onAdd={add}
      onUpdate={update}
      onDelete={del}
      loading={isLoading}
    />
  );
};

export default AdminAlumni;
